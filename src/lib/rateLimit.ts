/**
 * Rate Limiting Module using Sliding Window Counter Algorithm.
 * Enforces standardized HTTP 429 responses with Retry-After and X-RateLimit-* headers.
 */

export interface RateLimiterOptions {
  windowMs: number; // Duration of rolling window in milliseconds (e.g. 60_000 for 1 minute)
  maxRequests: number; // Maximum allowed requests per window (e.g. 30)
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetTimeMs: number;
  retryAfterSeconds: number;
}

export interface RateLimitResponse {
  status: 200 | 429;
  headers: {
    'Retry-After'?: string;
    'X-RateLimit-Limit': string;
    'X-RateLimit-Remaining': string;
    'X-RateLimit-Reset': string;
  };
  error?: string;
}

export class SlidingWindowRateLimiter {
  private windowMs: number;
  private maxRequests: number;
  private storage: Map<string, number[]>;

  constructor(options: RateLimiterOptions) {
    this.windowMs = options.windowMs;
    this.maxRequests = options.maxRequests;
    this.storage = new Map();
  }

  /**
   * Checks whether an action for key is permitted under the rate limit.
   * If permitted, logs the current timestamp into the sliding window.
   */
  public check(key: string, now: number = Date.now()): RateLimitResult {
    const windowStart = now - this.windowMs;
    let timestamps = this.storage.get(key) || [];

    // Filter out expired timestamps outside the rolling window
    timestamps = timestamps.filter(ts => ts > windowStart);

    if (timestamps.length >= this.maxRequests) {
      const oldestInWindow = timestamps[0];
      const resetTimeMs = oldestInWindow + this.windowMs;
      const retryAfterSeconds = Math.max(1, Math.ceil((resetTimeMs - now) / 1000));

      this.storage.set(key, timestamps);

      return {
        allowed: false,
        limit: this.maxRequests,
        remaining: 0,
        resetTimeMs,
        retryAfterSeconds
      };
    }

    // Record this request
    timestamps.push(now);
    this.storage.set(key, timestamps);

    const resetTimeMs = now + this.windowMs;
    return {
      allowed: true,
      limit: this.maxRequests,
      remaining: this.maxRequests - timestamps.length,
      resetTimeMs,
      retryAfterSeconds: 0
    };
  }

  /**
   * Consumes a request token and returns standardized HTTP status and headers.
   */
  public consume(key: string, now: number = Date.now()): RateLimitResponse {
    const result = this.check(key, now);

    if (!result.allowed) {
      return {
        status: 429,
        headers: {
          'Retry-After': String(result.retryAfterSeconds),
          'X-RateLimit-Limit': String(result.limit),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(Math.ceil(result.resetTimeMs / 1000))
        },
        error: 'Too Many Requests'
      };
    }

    return {
      status: 200,
      headers: {
        'X-RateLimit-Limit': String(result.limit),
        'X-RateLimit-Remaining': String(result.remaining),
        'X-RateLimit-Reset': String(Math.ceil(result.resetTimeMs / 1000))
      }
    };
  }

  /**
   * Resets limit records for a given key or clears all records.
   */
  public reset(key?: string): void {
    if (key) {
      this.storage.delete(key);
    } else {
      this.storage.clear();
    }
  }
}

// Global default search limiter: 30 queries per minute per client
export const searchRateLimiter = new SlidingWindowRateLimiter({
  windowMs: 60_000,
  maxRequests: 30
});

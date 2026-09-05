import { searchRateLimiter, SlidingWindowRateLimiter } from './rateLimit';

export interface QueryNormalizationResult {
  valid: boolean;
  query: string;
  error?: string;
}

/**
 * Normalizes and validates a search query:
 * - Trims leading and trailing whitespaces
 * - Rejects empty queries
 * - Enforces maximum length (default 100 characters)
 *
 * @param rawQuery The raw user query
 * @param maxLength Maximum allowed characters (default: 100)
 */
export function normalizeSearchQuery(rawQuery: string, maxLength: number = 100): QueryNormalizationResult {
  if (typeof rawQuery !== 'string') {
    return { valid: false, query: '', error: 'Query must be a string' };
  }

  const trimmed = rawQuery.trim();

  if (trimmed.length === 0) {
    return { valid: false, query: '', error: 'Query cannot be empty' };
  }

  if (trimmed.length > maxLength) {
    return {
      valid: false,
      query: trimmed,
      error: `Search query exceeds maximum length of ${maxLength} characters`
    };
  }

  return { valid: true, query: trimmed };
}

export interface SearchExecutionResult<T> {
  status: 200 | 400 | 429;
  data?: T[];
  error?: string;
  headers?: Record<string, string>;
}

/**
 * Executes a search query through rate limiting and query validation.
 */
export async function handleSearchRequest<T>(
  rawQuery: string,
  clientId: string,
  searchFn: (query: string, signal?: AbortSignal) => Promise<T[]>,
  options: {
    limiter?: SlidingWindowRateLimiter;
    signal?: AbortSignal;
    maxLength?: number;
  } = {}
): Promise<SearchExecutionResult<T>> {
  // 1. Normalization & validation
  const norm = normalizeSearchQuery(rawQuery, options.maxLength || 100);
  if (!norm.valid) {
    return {
      status: 400,
      error: norm.error || 'Invalid search query'
    };
  }

  // 2. Rate limiting check (e.g. 30 requests / minute)
  const limiter = options.limiter || searchRateLimiter;
  const rateLimitRes = limiter.consume(clientId);

  if (rateLimitRes.status === 429) {
    return {
      status: 429,
      error: rateLimitRes.error || 'Too Many Requests',
      headers: rateLimitRes.headers
    };
  }

  // 3. Execution with AbortSignal support
  try {
    const data = await searchFn(norm.query, options.signal);
    return {
      status: 200,
      data,
      headers: rateLimitRes.headers
    };
  } catch (err: unknown) {
    const error = err as Error;
    if (error.name === 'AbortError' || options.signal?.aborted) {
      throw error;
    }
    return {
      status: 400,
      error: error.message || 'Search execution failed',
      headers: rateLimitRes.headers
    };
  }
}

export type DebouncedSearchFn<T> = (
  query: string,
  clientId?: string
) => Promise<SearchExecutionResult<T>>;

/**
 * Creates a debounced search function equipped with AbortController for cancelling in-flight requests.
 */
export function createDebouncedSearch<T>(
  searchFn: (query: string, signal: AbortSignal) => Promise<T[]>,
  delayMs: number = 300,
  options: { limiter?: SlidingWindowRateLimiter; maxLength?: number } = {}
): {
  search: DebouncedSearchFn<T>;
  cancel: () => void;
} {
  let timerId: ReturnType<typeof setTimeout> | null = null;
  let currentController: AbortController | null = null;

  const cancel = () => {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
    if (currentController !== null) {
      currentController.abort();
      currentController = null;
    }
  };

  const search: DebouncedSearchFn<T> = (query: string, clientId: string = 'default-client') => {
    // Cancel previous pending timer and abort in-flight HTTP/search requests
    cancel();

    return new Promise<SearchExecutionResult<T>>((resolve, reject) => {
      const norm = normalizeSearchQuery(query, options.maxLength || 100);
      if (!norm.valid) {
        return resolve({ status: 400, error: norm.error });
      }

      const controller = new AbortController();
      currentController = controller;

      timerId = setTimeout(async () => {
        timerId = null;
        if (controller.signal.aborted) {
          return;
        }

        try {
          const result = await handleSearchRequest<T>(
            norm.query,
            clientId,
            searchFn,
            {
              limiter: options.limiter,
              signal: controller.signal,
              maxLength: options.maxLength
            }
          );
          resolve(result);
        } catch (err: unknown) {
          const error = err as Error;
          if (error.name === 'AbortError' || controller.signal.aborted) {
            return;
          }
          reject(error);
        } finally {
          if (currentController === controller) {
            currentController = null;
          }
        }
      }, delayMs);
    });
  };

  return { search, cancel };
}

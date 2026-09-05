/**
 * Media and Image URL Security Utility.
 * Implements strict Anti-SSRF validation, DNS resolution checks, and header verification
 * in compliance with RFC 1918, RFC 3927, and RFC 4291.
 */

export const ALLOWED_PROTOCOLS = new Set(['http:', 'https:']);

export const DEFAULT_ALLOWED_CONTENT_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif'
];

export const DEFAULT_MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

/**
 * Checks whether an IPv4 address belongs to a private, loopback, or reserved range.
 *
 * Covered ranges:
 * - 0.0.0.0/8 (Current network)
 * - 10.0.0.0/8 (RFC 1918 Private)
 * - 100.64.0.0/10 (RFC 6598 Shared CGNAT)
 * - 127.0.0.0/8 (RFC 1122 Loopback)
 * - 169.254.0.0/16 (RFC 3927 Link-Local & Cloud Metadata AWS/GCP/Azure)
 * - 172.16.0.0/12 (RFC 1918 Private)
 * - 192.0.0.0/24 (IETF Protocol Assignments)
 * - 192.0.2.0/24 (RFC 5737 TEST-NET-1)
 * - 192.168.0.0/16 (RFC 1918 Private)
 * - 198.18.0.0/15 (RFC 2544 Benchmark testing)
 * - 198.51.100.0/24 (RFC 5737 TEST-NET-2)
 * - 203.0.113.0/24 (RFC 5737 TEST-NET-3)
 * - 224.0.0.0/4 (RFC 5771 Multicast)
 * - 240.0.0.0/4 (RFC 1112 Reserved / Future use)
 * - 255.255.255.255 (Broadcast)
 */
export function isPrivateIPv4(ip: string): boolean {
  const parts = ip.split('.').map(n => Number(n));
  if (parts.length !== 4 || parts.some(n => isNaN(n) || n < 0 || n > 255)) {
    return false;
  }
  const [a, b, c] = parts;

  // 0.0.0.0/8
  if (a === 0) return true;

  // 10.0.0.0/8
  if (a === 10) return true;

  // 100.64.0.0/10
  if (a === 100 && b >= 64 && b <= 127) return true;

  // 127.0.0.0/8
  if (a === 127) return true;

  // 169.254.0.0/16 (Includes 169.254.169.254 cloud metadata)
  if (a === 169 && b === 254) return true;

  // 172.16.0.0/12
  if (a === 172 && b >= 16 && b <= 31) return true;

  // 192.0.0.0/24
  if (a === 192 && b === 0 && c === 0) return true;

  // 192.0.2.0/24
  if (a === 192 && b === 0 && c === 2) return true;

  // 192.168.0.0/16
  if (a === 192 && b === 168) return true;

  // 198.18.0.0/15
  if (a === 198 && (b === 18 || b === 19)) return true;

  // 198.51.100.0/24
  if (a === 198 && b === 51 && c === 100) return true;

  // 203.0.113.0/24
  if (a === 203 && b === 0 && c === 113) return true;

  // 224.0.0.0/4 & 240.0.0.0/4
  if (a >= 224) return true;

  return false;
}

/**
 * Checks whether an IPv6 address belongs to a private, loopback, or reserved range.
 *
 * Covered ranges:
 * - ::1 (RFC 4291 Loopback)
 * - :: (Unspecified)
 * - fc00::/7 (RFC 4193 Unique Local / Private ULA)
 * - fe80::/10 (RFC 4291 Link-Local Unicast)
 * - ::ffff:0:0/96 (IPv4-mapped IPv6)
 */
export function isPrivateIPv6(ip: string): boolean {
  const clean = ip.replace(/^\[|\]$/g, '').toLowerCase().trim();

  // Loopback
  if (clean === '::1' || clean === '0:0:0:0:0:0:0:1') return true;

  // Unspecified
  if (clean === '::' || clean === '0:0:0:0:0:0:0:0') return true;

  // IPv4-mapped IPv6 (::ffff:127.0.0.1, etc.)
  if (clean.startsWith('::ffff:')) {
    const v4 = clean.slice(7);
    if (v4.includes('.')) {
      return isPrivateIPv4(v4);
    }
  }

  // IPv4-compatible IPv6 (::127.0.0.1)
  if (clean.startsWith('::') && clean.includes('.')) {
    const v4 = clean.slice(2);
    return isPrivateIPv4(v4);
  }

  // Unique Local Address (fc00::/7 - starts with fc or fd)
  if (clean.startsWith('fc') || clean.startsWith('fd')) return true;

  // Link-Local Unicast (fe80::/10 - starts with fe8, fe9, fea, feb)
  if (/^fe[89ab]/i.test(clean)) return true;

  return false;
}

/**
 * Checks whether an IP (v4 or v6) is private or reserved.
 */
export function isPrivateOrReservedIp(ip: string): boolean {
  return isPrivateIPv4(ip) || isPrivateIPv6(ip);
}

/**
 * Resolves a hostname to all its IP addresses using system DNS lookup.
 */
async function resolveHostIps(hostname: string): Promise<string[]> {
  const cleanHost = hostname.replace(/^\[|\]$/g, '');

  if (isPrivateIPv4(cleanHost) || isPrivateIPv6(cleanHost)) {
    return [cleanHost];
  }

  if (cleanHost === 'localhost' || cleanHost.endsWith('.localhost') || cleanHost.endsWith('.local') || cleanHost.endsWith('.internal')) {
    return ['127.0.0.1'];
  }

  try {
    const dns = await import('node:dns/promises');
    const records = await dns.lookup(cleanHost, { all: true });
    if (!records || records.length === 0) {
      return [];
    }
    return records.map(r => r.address);
  } catch {
    return [];
  }
}

export type DnsResolver = (hostname: string) => Promise<string[]>;

export interface IsSafeImageUrlOptions {
  dnsResolver?: DnsResolver;
}

/**
 * Validates whether an image URL is safe against Server-Side Request Forgery (SSRF).
 *
 * Rules:
 * 1. Protocol must strictly be 'http:' or 'https:'.
 * 2. URL must not include embedded user credentials (user:pass@host).
 * 3. Hostname and any resolved DNS IP addresses must not belong to private,
 *    loopback, link-local, or cloud metadata ranges.
 *
 * @param rawUrl Raw URL to evaluate
 * @param options Optional configuration including custom DNS resolver for dependency injection
 * @returns Promise<boolean> true if safe, false otherwise
 */
export async function isSafeImageUrl(
  rawUrl: string,
  options?: IsSafeImageUrlOptions
): Promise<boolean> {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return false;
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return false;
  }

  // 1. Enforce strict protocol whitelist (only http: and https:)
  if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
    return false;
  }

  // 2. Reject URLs containing embedded credentials (e.g. user:pass@host)
  if (parsed.username || parsed.password) {
    return false;
  }

  const hostname = parsed.hostname.toLowerCase().trim();
  if (!hostname) {
    return false;
  }

  // 3. Quick-reject known local/private domain names
  if (
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    hostname.endsWith('.onion')
  ) {
    return false;
  }

  // 4. Resolve DNS and inspect all target IP addresses
  const resolver = options?.dnsResolver || resolveHostIps;
  const resolvedIps = await resolver(hostname);
  if (resolvedIps.length === 0) {
    // Unresolvable host or invalid IP
    return false;
  }

  for (const ip of resolvedIps) {
    if (isPrivateOrReservedIp(ip)) {
      return false;
    }
  }

  return true;
}

export interface ImageHeaderValidationResult {
  valid: boolean;
  error?: string;
  contentType?: string;
  contentLength?: number;
}

/**
 * Validates image response headers (Content-Type and Content-Length) before consuming the payload.
 *
 * @param response Fetch Response object
 * @param maxSizeBytes Maximum permitted file size in bytes (default: 10MB)
 * @param allowedTypes Permitted MIME types (default: jpeg, png, webp, gif, avif)
 */
export function validateImageHeaders(
  response: Response,
  maxSizeBytes: number = DEFAULT_MAX_SIZE_BYTES,
  allowedTypes: string[] = DEFAULT_ALLOWED_CONTENT_TYPES
): ImageHeaderValidationResult {
  if (!response.ok) {
    return { valid: false, error: `HTTP error status ${response.status} (${response.statusText})` };
  }

  const rawContentType = response.headers.get('content-type') || '';
  const contentType = rawContentType.split(';')[0].trim().toLowerCase();

  // Reject SVG explicitly to prevent stored XSS via SVG script/onload tags
  if (contentType === 'image/svg+xml') {
    return { valid: false, error: 'SVG format is forbidden due to inline script execution risks.' };
  }

  if (!allowedTypes.includes(contentType)) {
    return { valid: false, error: `Disallowed content type: ${contentType || 'unspecified'}` };
  }

  const lengthHeader = response.headers.get('content-length');
  let contentLength: number | undefined;
  if (lengthHeader) {
    const parsed = parseInt(lengthHeader, 10);
    if (!isNaN(parsed)) {
      contentLength = parsed;
      if (parsed > maxSizeBytes) {
        return { valid: false, error: `Content-Length ${parsed} bytes exceeds limit of ${maxSizeBytes} bytes.` };
      }
    }
  }

  return { valid: true, contentType, contentLength };
}

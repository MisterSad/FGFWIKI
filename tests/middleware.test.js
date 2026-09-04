import { describe, it, expect } from 'vitest';
import middleware, { config } from '../middleware.js';

/**
 * The edge middleware is a deny-by-default router: anything its matcher selects
 * and that is not a known SPA route gets a hard 404. That is the intended
 * behaviour for unknown URLs, but it also means a new directory under public/
 * silently becomes unreachable until it is added to the matcher — which is
 * exactly how the extension download 404'd in production.
 */
const matcher = new RegExp(`^${config.matcher[0]}$`);

/** Whether a path is routed through the middleware at all. */
const runsMiddleware = (pathname) => matcher.test(pathname);

const request = (pathname) => ({ url: `https://fgfwiki.com${pathname}` });

describe('edge middleware', () => {
    describe('static files bypass the middleware', () => {
        it.each([
            '/assets/index-abc123.js',
            '/images/hero.webp',
            '/locales/fr/translation.json',
            // Regression: this returned a 404 page in production, so the gift-code
            // extension download served a 13-byte text file named like a .zip.
            '/downloads/fgf-wiki-chrome.zip',
            '/downloads/fgf-wiki-firefox.zip',
            '/robots.txt',
            '/sitemap.xml',
            '/manifest.webmanifest',
            '/sw.js',
        ])('%s is served directly', (pathname) => {
            expect(runsMiddleware(pathname)).toBe(false);
        });
    });

    describe('application routes', () => {
        it.each([
            '/',
            '/home',
            '/gift-codes',
            '/privacy',
            '/fr/guides',
            '/en/news/beacon-fest-guide',
            '/ja/evolutions',
        ])('%s continues to the SPA', (pathname) => {
            expect(middleware(request(pathname))).toBeUndefined();
        });

        it.each([
            '/nope',
            '/en/nope',
            '/gift-codes-typo',
            '/xx/guides',
        ])('%s gets a real 404', (pathname) => {
            expect(middleware(request(pathname))?.status).toBe(404);
        });
    });
});

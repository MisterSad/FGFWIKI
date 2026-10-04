import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getSeoRoutes, STATIC_ROUTES, LANGUAGES } from '../scripts/lib/seoRoutes.js';
import { buildSitemapXml } from '../scripts/generate-sitemap.js';
import { buildLlmsTxt, buildLlmsFullTxt } from '../scripts/generate-llms.js';
import { renderSeoPage, escapeHtml } from '../scripts/generate-seo-html.js';
import { loadLocale, makeT } from '../scripts/lib/translations.js';
import {
    buildCanonicalUrl,
    buildHreflangLinks,
    computePageMeta,
    SUPPORTED_LANGS,
} from '../src/lib/seoMeta.js';
import { tips, eventsData } from '../src/data/gameData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

// SEO/GEO files are generated at build time from a single source of truth,
// so every test below exercises the pure generators in memory (no reliance
// on build artifacts existing on disk).

describe('SEO & GEO Verification Suite (2026 World-Class Standards)', () => {
    it('should have all 23 languages with 100% complete key parity across all sections', () => {
        const localesDir = path.join(ROOT, 'public/locales');
        const langs = fs.readdirSync(localesDir).filter(f => fs.statSync(path.join(localesDir, f)).isDirectory());

        function getFlatKeys(obj, prefix = "") {
            let keys = {};
            for (const [k, v] of Object.entries(obj)) {
                const fullKey = prefix ? `${prefix}.${k}` : k;
                if (typeof v === "object" && v !== null && !Array.isArray(v)) {
                    Object.assign(keys, getFlatKeys(v, fullKey));
                } else {
                    keys[fullKey] = v;
                }
            }
            return keys;
        }

        const enData = JSON.parse(fs.readFileSync(path.join(localesDir, 'en/translation.json'), 'utf8'));
        const enKeys = Object.keys(getFlatKeys(enData));

        expect(langs.length).toBeGreaterThanOrEqual(23);
        expect(enKeys.length).toBeGreaterThanOrEqual(1770);

        langs.forEach(lang => {
            const file = path.join(localesDir, lang, 'translation.json');
            expect(fs.existsSync(file)).toBe(true);
            const data = JSON.parse(fs.readFileSync(file, 'utf8'));
            const langKeys = getFlatKeys(data);
            const missing = enKeys.filter(k => !(k in langKeys));
            expect(missing).toEqual([]);
        });
    });

    it('should have all 23 languages with 100% complete guild_tool translations', () => {
        const localesDir = path.join(ROOT, 'public/locales');
        const langs = fs.readdirSync(localesDir);
        const enData = JSON.parse(fs.readFileSync(path.join(localesDir, 'en/translation.json'), 'utf8'));
        const requiredKeys = Object.keys(enData.guild_tool || {});

        expect(langs.length).toBeGreaterThanOrEqual(23);
        expect(requiredKeys.length).toBe(157);

        langs.forEach(lang => {
            const file = path.join(localesDir, lang, 'translation.json');
            if (fs.existsSync(file)) {
                const data = JSON.parse(fs.readFileSync(file, 'utf8'));
                expect(data.guild_tool).toBeDefined();
                const missing = requiredKeys.filter(k => !data.guild_tool[k]);
                expect(missing).toEqual([]);
                const orphans = Object.keys(data.guild_tool).filter(k => !requiredKeys.includes(k));
                expect(orphans).toEqual([]);
            }
        });
    });

    it('should have a 2026 AI-friendly robots.txt allowing all major AI search agents', () => {
        const robots = fs.readFileSync(path.join(ROOT, 'public/robots.txt'), 'utf8');
        expect(robots).toContain('User-agent: GPTBot');
        expect(robots).toContain('User-agent: ClaudeBot');
        expect(robots).toContain('User-agent: PerplexityBot');
        expect(robots).toContain('User-agent: Google-Extended');
        expect(robots).toContain('User-agent: Applebot');
        expect(robots).toContain('Allow: /llms.txt');
        expect(robots).toContain('Allow: /llms-full.txt');
        expect(robots).toContain('Sitemap: https://fgfwiki.com/sitemap.xml');
    });

    it('should generate valid llms.txt and llms-full.txt from the live data source', () => {
        const routes = getSeoRoutes('2026-08-24');
        const enT = makeT(loadLocale('en'));

        const llms = buildLlmsTxt(routes, enT);
        const llmsFull = buildLlmsFullTxt(routes, enT);

        expect(llms).toContain('# Foundation: Galactic Frontier Wiki');
        expect(llms).toContain('llms-full.txt');
        expect(llms).toContain('https://fgfwiki.com');

        expect(llmsFull).toContain('Hero Tier List');
        expect(llmsFull).toContain('Flagship Archetypes');
        expect(llmsFull).toContain('Optimal Ground Team');
        expect(llmsFull).toContain('19 AI Scanners');
        expect(llmsFull.length).toBeGreaterThan(3000);

        // GEO deep index: every guide, news article and event is referenced
        routes.filter(r => r.kind === 'guide').forEach(r => {
            expect(llms).toContain(`/en${r.path}`);
            expect(llmsFull).toContain(`/en${r.path}`);
        });
        routes.filter(r => r.kind === 'news').forEach(r => {
            expect(llms).toContain(`/en${r.path}`);
        });
        routes.filter(r => r.kind === 'event').forEach(r => {
            expect(llms).toContain(`/en${r.path}`);
        });
    });

    it('should have index.html with all 23 language hreflang links and rich JSON-LD graph', () => {
        const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

        const langs = [
            'en', 'fr', 'de', 'es', 'it', 'pl', 'pt', 'ru', 'uk', 'ja', 'ko', 'zh-Hans',
            'zh-Hant', 'nl', 'id', 'tr', 'vi', 'th', 'ms', 'ar', 'fi', 'sv', 'nb', 'x-default'
        ];

        langs.forEach(lang => {
            expect(html).toContain(`hreflang="${lang}"`);
        });

        expect(html).toContain('/llms.txt');
        expect(html).toContain('/llms-full.txt');
        expect(html).toContain('@type": "WebSite"');
        expect(html).toContain('@type": "Organization"');
        expect(html).toContain('@type": "VideoGame"');
        expect(html).toContain('<noscript>');
    });

    it('should generate a comprehensive sitemap with every route in all 23 languages', () => {
        const routes = getSeoRoutes('2026-08-24');
        const sitemap = buildSitemapXml(routes);

        expect(sitemap).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
        expect(sitemap).toContain('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"');
        expect(sitemap).toContain('<lastmod>');
        expect(sitemap).toContain('<image:image>');

        const urlCount = (sitemap.match(/<url>/g) || []).length;
        expect(urlCount).toBeGreaterThanOrEqual(1000);
        expect(urlCount).toBe(routes.length * LANGUAGES.length);

        // Every sitemap URL belongs to one of the 23 language prefixes
        const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
        locs.forEach(loc => {
            const after = loc.replace('https://fgfwiki.com/', '');
            const prefix = after.split('/')[0];
            expect(LANGUAGES).toContain(prefix);
        });
    });

    it('should enumerate every guide, news and event exactly once (single source of truth)', () => {
        const routes = getSeoRoutes('2026-08-24');
        const paths = routes.map(r => r.path);
        expect(new Set(paths).size).toBe(paths.length);

        const detailedTips = tips.filter(t => t.hasDetails);
        detailedTips.forEach(tip => {
            const expected = tip.category === 'news' ? `/news/${tip.id}` : `/guides/${tip.id}`;
            expect(paths).toContain(expected);
        });
        eventsData.filter(e => e.id).forEach(event => {
            expect(paths).toContain(`/events/${event.id}`);
        });
        STATIC_ROUTES.forEach(route => {
            expect(paths).toContain(route.path);
        });
    });

    it('should compute self-referencing canonicals and complete hreflang clusters', () => {
        expect(buildCanonicalUrl('/guides/beginner-guide', 'fr'))
            .toBe('https://fgfwiki.com/fr/guides/beginner-guide');

        const links = buildHreflangLinks('/news/test-article');
        expect(links.length).toBe(SUPPORTED_LANGS.length + 1); // 23 + x-default
        expect(links.find(l => l.hreflang === 'x-default').href)
            .toBe('https://fgfwiki.com/en/news/test-article');
        expect(links.find(l => l.hreflang === 'zh-Hans').href)
            .toBe('https://fgfwiki.com/zh/news/test-article');

        // Home route: every language gets its own distinct URL (no /en fallback bug).
        // 23 unique URLs: x-default intentionally mirrors the /en/ version.
        const homeLinks = buildHreflangLinks('/home');
        const hrefs = new Set(homeLinks.map(l => l.href));
        expect(hrefs.size).toBe(SUPPORTED_LANGS.length);
        expect(homeLinks.find(l => l.hreflang === 'fr').href)
            .toBe('https://fgfwiki.com/fr/home');
    });

    it('should pre-render complete first-pass HTML for crawlers (lang, canonical, hreflang, JSON-LD, static content)', () => {
        const template = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
        const routes = getSeoRoutes('2026-08-24');
        const frT = makeT(loadLocale('fr'));
        const homeRoute = routes.find(r => r.path === '/home');

        const html = renderSeoPage({ template, lang: 'fr', route: homeRoute, t: frT });

        expect(html).toContain('<html lang="fr"');
        expect(html).toContain('<link rel="canonical" href="https://fgfwiki.com/fr/home" />');
        // Exactly one hreflang cluster (23 languages + x-default), no leftovers
        expect((html.match(/rel="alternate" hreflang=/g) || []).length).toBe(24);
        expect(html).toContain('hreflang="zh-Hans" href="https://fgfwiki.com/zh/home"');
        expect(html).toContain('hreflang="x-default" href="https://fgfwiki.com/en/home"');
        expect(html).toContain('<meta property="og:url" content="https://fgfwiki.com/fr/home" />');
        expect(html).toContain('"@type": "BreadcrumbList"');
        expect(html).toContain('<noscript>');
        // No leftover homepage-only canonical from the SPA shell
        expect(html).not.toContain('<link rel="canonical" href="https://fgfwiki.com/en/" />');

        // Arabic pages are RTL
        const arT = makeT(loadLocale('ar'));
        const arHtml = renderSeoPage({ template, lang: 'ar', route: homeRoute, t: arT });
        expect(arHtml).toContain('<html lang="ar" dir="rtl">');

        // Guide pages carry their full translated content for non-JS crawlers
        const guideRoute = routes.find(r => r.kind === 'guide');
        if (guideRoute) {
            const enT = makeT(loadLocale('en'));
            const guideHtml = renderSeoPage({ template, lang: 'en', route: guideRoute, t: enT });
            const meta = computePageMeta({ pathname: guideRoute.path, langCode: 'en', t: enT, tip: guideRoute.tip });
            expect(guideHtml).toContain(`<title>${escapeHtml(meta.fullTitle)}</title>`);
            expect(guideHtml).toContain('"@type": "TechArticle"');
            expect(guideHtml).toContain(`<link rel="canonical" href="https://fgfwiki.com/en${guideRoute.path}" />`);
        }
    });

    it('should generate directory index.html and .html for every route to prevent Vercel 404s on refresh', () => {
        const distDir = path.join(ROOT, 'dist');
        if (fs.existsSync(distDir)) {
            // Check that root language index.html exists
            expect(fs.existsSync(path.join(distDir, 'en', 'index.html'))).toBe(true);
            expect(fs.existsSync(path.join(distDir, 'fr', 'index.html'))).toBe(true);

            // Check that parent section directory index.html exists
            expect(fs.existsSync(path.join(distDir, 'en', 'guides', 'index.html'))).toBe(true);
            expect(fs.existsSync(path.join(distDir, 'en', 'events', 'index.html'))).toBe(true);
            expect(fs.existsSync(path.join(distDir, 'en', 'news', 'index.html'))).toBe(true);

            // Check that specific guides have directory index.html
            expect(fs.existsSync(path.join(distDir, 'en', 'guides', 'fusion-seed-guide', 'index.html'))).toBe(true);
            expect(fs.existsSync(path.join(distDir, 'en', 'guides', 'fleet-power', 'index.html'))).toBe(true);

            // Check that root-level clean files exist for non-prefixed URLs
            expect(fs.existsSync(path.join(distDir, 'guides.html'))).toBe(true);
            expect(fs.existsSync(path.join(distDir, 'guides', 'index.html'))).toBe(true);
            expect(fs.existsSync(path.join(distDir, 'champions.html'))).toBe(true);
            expect(fs.existsSync(path.join(distDir, 'champions', 'index.html'))).toBe(true);
            expect(fs.existsSync(path.join(distDir, 'guides', 'fusion-seed-guide.html'))).toBe(true);
            expect(fs.existsSync(path.join(distDir, 'guides', 'fusion-seed-guide', 'index.html'))).toBe(true);
        }
    });
});

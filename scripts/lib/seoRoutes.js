import { tips, eventsData } from '../../src/data/gameData.js';

// ============================================================
// Single source of truth for every public URL of the wiki.
// Consumed by generate-sitemap.js, generate-seo-html.js and
// generate-llms.js so the sitemap, the pre-rendered SEO pages
// and the LLM knowledge files can NEVER drift apart.
// ============================================================

export const LANGUAGES = [
    'en', 'fr', 'ko', 'de', 'ja', 'zh', 'pl', 'it', 'uk', 'es', 'pt', 'fi', 'sv', 'nb',
    'zh-tw', 'nl', 'id', 'tr', 'vi', 'ru', 'th', 'ms', 'ar'
];

export const HREFLANG = {
    en: 'en',
    fr: 'fr',
    de: 'de',
    es: 'es',
    fi: 'fi',
    it: 'it',
    nb: 'nb',
    pl: 'pl',
    pt: 'pt',
    sv: 'sv',
    uk: 'uk',
    ja: 'ja',
    ko: 'ko',
    zh: 'zh-Hans',
    'zh-tw': 'zh-Hant',
    nl: 'nl',
    id: 'id',
    tr: 'tr',
    vi: 'vi',
    ru: 'ru',
    th: 'th',
    ms: 'ms',
    ar: 'ar',
};

export const DEFAULT_LANG = 'en';

export const STATIC_ROUTES = [
    { path: '/home', changefreq: 'weekly', priority: '1.0', images: ['/og-image.png'] },
    { path: '/news', changefreq: 'weekly', priority: '0.9', images: ['/og-image.png'] },
    { path: '/guides', changefreq: 'weekly', priority: '0.9', images: ['/images/2.webp', '/images/3.webp'] },
    { path: '/champions', changefreq: 'weekly', priority: '0.9', images: ['/images/Doug Rockwell.webp', '/images/Kama Moai.webp'] },
    { path: '/flagships', changefreq: 'weekly', priority: '0.9', images: ['/images/4.webp'] },
    { path: '/events', changefreq: 'weekly', priority: '1.0', images: ['/images/5.webp'] },
    { path: '/tools', changefreq: 'monthly', priority: '0.8', images: ['/og-image.png'] },
    { path: '/gift-codes', changefreq: 'daily', priority: '0.9', images: ['/og-image.png'] },
    { path: '/creators', changefreq: 'weekly', priority: '0.8', images: ['/og-image.png'] },
    { path: '/creators/mirandus-plays', changefreq: 'weekly', priority: '0.8', images: ['/og-image.png'] },
    { path: '/guild-tool', changefreq: 'monthly', priority: '0.9', images: ['/og-image.png'] },
    { path: '/evolutions', changefreq: 'daily', priority: '0.9', images: ['/og-image.png'] },
    { path: '/terms', changefreq: 'monthly', priority: '0.5', images: ['/og-image.png'] },
    { path: '/privacy', changefreq: 'monthly', priority: '0.4', images: ['/og-image.png'] },
];

/**
 * Enumerate every indexable route of the site.
 *
 * @param {string} [currentDate] YYYY-MM-DD, defaults to today.
 * @returns {Array<{path: string, changefreq: string, priority: string, lastmod: string, images: string[], kind: string, tip?: object, event?: object}>}
 */
export function getSeoRoutes(currentDate) {
    const date = currentDate || new Date().toISOString().split('T')[0];
    const routes = [];

    STATIC_ROUTES.forEach(route => {
        routes.push({
            path: route.path,
            changefreq: route.changefreq,
            priority: route.priority,
            lastmod: date,
            images: route.images || [],
            kind: 'static',
        });
    });

    tips.forEach(tip => {
        if (!tip.hasDetails) return;
        const tipImages = [];
        if (tip.sections) {
            tip.sections.forEach(s => {
                if (s.image) tipImages.push(s.image);
            });
        }
        const pubDate = tip.publishDate ? tip.publishDate.split('T')[0] : date;
        routes.push({
            path: tip.category === 'news' ? `/news/${tip.id}` : `/guides/${tip.id}`,
            changefreq: 'monthly',
            priority: '0.8',
            lastmod: pubDate,
            images: tipImages,
            kind: tip.category === 'news' ? 'news' : 'guide',
            tip,
        });
    });

    eventsData.forEach(event => {
        if (!event.id) return;
        routes.push({
            path: `/events/${event.id}`,
            changefreq: 'weekly',
            priority: '0.8',
            lastmod: date,
            images: event.image ? [event.image] : [],
            kind: 'event',
            event,
        });
    });

    return routes;
}

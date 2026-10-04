import { heroData, shipDecks } from '../data/gameData.js';
import { DISCORD_INVITE_URL } from './constants.js';

// ============================================================
// Shared SEO brain — single source of truth for metadata.
// Used by BOTH the client hook (src/hooks/useSEO.js) and the
// build-time static generators (scripts/generate-seo-html.js),
// guaranteeing zero divergence between the HTML served to
// crawlers on first pass and the app rendered for users.
// Pure logic only: no DOM, no Node-specific APIs.
// ============================================================

export const SITE_URL = 'https://fgfwiki.com';
export const SITE_NAME = 'Foundation: Galactic Frontier Wiki';
export const AUTHOR_NAME = 'HawkTuah #1061';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
export const DEFAULT_LANG = 'en';

export const SUPPORTED_LANGS = [
    'en', 'fr', 'ko', 'de', 'ja', 'zh', 'pl', 'it', 'uk', 'es', 'pt', 'fi', 'sv', 'nb',
    'zh-tw', 'nl', 'id', 'tr', 'vi', 'ru', 'th', 'ms', 'ar'
];

export const ROUTE_KEYS = {
    '/': 'home',
    '/home': 'home',
    '/news': 'news',
    '/guides': 'guides',
    '/champions': 'champions',
    '/flagships': 'flagships',
    '/events': 'events',
    '/tools': 'tools',
    '/gift-codes': 'gift_codes',
    '/creators': 'creators',
    '/guild-tool': 'guild_tool',
    '/evolutions': 'game_evolutions',
    '/game-evolutions': 'game_evolutions',
    '/flagship-decks': 'flagships',
    '/ground-teams': 'champions',
    '/terms': 'terms',
    '/terms-and-conditions': 'terms',
    '/privacy': 'privacy',
    '*': 'not_found',
};

export const OG_LOCALES = {
    en: 'en_US',
    fr: 'fr_FR',
    de: 'de_DE',
    es: 'es_ES',
    fi: 'fi_FI',
    it: 'it_IT',
    nb: 'nb_NO',
    pl: 'pl_PL',
    pt: 'pt_PT',
    sv: 'sv_SE',
    uk: 'uk_UA',
    ja: 'ja_JP',
    ko: 'ko_KR',
    zh: 'zh_CN',
    'zh-tw': 'zh_TW',
    nl: 'nl_NL',
    id: 'id_ID',
    tr: 'tr_TR',
    vi: 'vi_VN',
    ru: 'ru_RU',
    th: 'th_TH',
    ms: 'ms_MY',
    ar: 'ar_AR',
};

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

/**
 * Normalize any i18next language code to one of the 23 URL language codes.
 */
export function resolveLangCode(language) {
    const currentLang = (language || DEFAULT_LANG).toLowerCase();
    if (SUPPORTED_LANGS.includes(currentLang)) return currentLang;
    const base = currentLang.split('-')[0];
    return SUPPORTED_LANGS.includes(base) ? base : DEFAULT_LANG;
}

/**
 * Self-referencing canonical URL for a route pathname in a given language.
 * The SPA route path is kept without trailing slash (e.g. /en/guides/x).
 */
export function buildCanonicalUrl(pathname, langCode) {
    const path = pathname === '/' ? '' : pathname;
    return `${SITE_URL}/${langCode}${path}`;
}

/**
 * Full hreflang cluster (23 languages + x-default) for a route.
 * URLs are constructed by path (never string-replaced), so the home
 * route gets a correct, distinct URL per language.
 */
/**
 * A news or guide entry from `gameData.js`, as resolved for a dynamic route.
 * `title` and `content` hold i18n keys, not literal text.
 *
 * @typedef {object} SeoTip
 * @property {string} title
 * @property {string} content
 * @property {Array<{image?: string}>} [sections] Used to pick an OpenGraph image.
 */

/**
 * An event entry from `gameData.js`, as resolved for a dynamic route.
 *
 * @typedef {object} SeoEvent
 * @property {string} title
 * @property {string} description
 * @property {string} [image] Absolute-from-root path, used as the OpenGraph image.
 */

export function buildHreflangLinks(pathname) {
    const path = pathname === '/' ? '' : pathname;
    const links = SUPPORTED_LANGS.map((code) => ({
        hreflang: HREFLANG[code] || code,
        href: `${SITE_URL}/${code}${path}`,
    }));
    links.push({
        hreflang: 'x-default',
        href: `${SITE_URL}/${DEFAULT_LANG}${path}`,
    });
    return links;
}

/**
 * Compute the full page metadata for a route.
 *
 * @param {object} params
 * @param {string} params.pathname SPA route path (e.g. '/guides/beginner-guide')
 * @param {string} params.langCode One of the 23 URL language codes
 * @param {(key: string, options?: {defaultValue?: string}) => string} params.t Translation function
 * @param {SeoTip|null} [params.tip] Resolved news/guide entry from gameData (if dynamic route)
 * @param {SeoEvent|null} [params.event] Resolved event entry from gameData (if dynamic route)
 */
export function computePageMeta({ pathname, langCode, t, tip = null, event = null }) {
    const canonicalUrl = buildCanonicalUrl(pathname, langCode);

    let pageTitle;
    let description;
    let ogImage = DEFAULT_OG_IMAGE;
    const breadcrumbs = [
        { name: t('navigation.home', { defaultValue: 'Home' }), url: `${SITE_URL}/${langCode}/home` }
    ];

    const newsMatch = pathname.match(/^\/news\/([^/]+)$/);
    const guideMatch = pathname.match(/^\/guides\/([^/]+)$/);
    const eventMatch = pathname.match(/^\/events\/([^/]+)$/);
    const creatorMatch = pathname.match(/^\/creators\/([^/]+)$/);

    if (newsMatch) {
        breadcrumbs.push({ name: t('navigation.news', { defaultValue: 'News' }), url: `${SITE_URL}/${langCode}/news` });
        if (tip) {
            pageTitle = t(tip.title, { defaultValue: 'News Article' });
            description = t(tip.content, { defaultValue: 'Latest news update for Foundation: Galactic Frontier.' });
            breadcrumbs.push({ name: pageTitle, url: canonicalUrl });
            if (tip.sections) {
                const imgSec = tip.sections.find(s => s.image);
                if (imgSec) ogImage = `${SITE_URL}${imgSec.image}`;
            }
        } else {
            pageTitle = t('seo.news.title', { defaultValue: 'News' });
            description = t('seo.news.description', { defaultValue: 'All the latest news, updates and migration details for Foundation: Galactic Frontier.' });
        }
    } else if (guideMatch) {
        breadcrumbs.push({ name: t('navigation.guides', { defaultValue: 'Guides' }), url: `${SITE_URL}/${langCode}/guides` });
        if (tip) {
            pageTitle = t(tip.title, { defaultValue: 'Strategy Guide' });
            description = t(tip.content, { defaultValue: 'In-depth strategy guide for Foundation: Galactic Frontier.' });
            breadcrumbs.push({ name: pageTitle, url: canonicalUrl });
            if (tip.sections) {
                const imgSec = tip.sections.find(s => s.image);
                if (imgSec) ogImage = `${SITE_URL}${imgSec.image}`;
            }
        } else {
            pageTitle = t('seo.guides.title', { defaultValue: 'Strategy Guides, Technologies & Game Codex' });
            description = t('seo.guides.description', { defaultValue: 'Comprehensive strategy guides, 42 technology trees (Personal & Alliance), 45 Game Codex mechanics chapters, fleet power optimization, and combat tactics for Foundation: Galactic Frontier.' });
        }
    } else if (eventMatch) {
        breadcrumbs.push({ name: t('navigation.events', { defaultValue: 'Events' }), url: `${SITE_URL}/${langCode}/events` });
        if (event) {
            pageTitle = t(event.title, { defaultValue: 'Event Walkthrough' });
            description = t(event.description, { defaultValue: 'Event guide and walkthrough for Foundation: Galactic Frontier.' });
            breadcrumbs.push({ name: pageTitle, url: canonicalUrl });
            if (event.image) ogImage = `${SITE_URL}${event.image}`;
        } else {
            pageTitle = t('seo.events.title', { defaultValue: 'Events' });
            description = t('seo.events.description', { defaultValue: 'Strategy guides and mechanics for all Foundation: Galactic Frontier events.' });
        }
    } else if (pathname === '/champions' || pathname === '/ground-teams') {
        pageTitle = t('seo.champions.title', { defaultValue: 'Hero Tier List, 51 Crew Profiles & Ground Teams' });
        description = t('seo.champions.description', { defaultValue: 'Ranked tier list of all heroes, complete 51-member crew directory (Pioneers & Heroics), talent overclocks, energy synergies, and ground team builds for Foundation: Galactic Frontier.' });
        breadcrumbs.push({ name: t('navigation.champions', { defaultValue: 'Heroes & Crew' }), url: canonicalUrl });
    } else if (pathname === '/flagships' || pathname === '/flagship-decks') {
        pageTitle = t('seo.flagships.title', { defaultValue: 'Flagships, 21 Combat Craft (T1-T7) & Meta Decks' });
        description = t('seo.flagships.description', { defaultValue: 'Complete flagship guide, 21 escort combat craft (T1 to T7), weapons arsenal, modular system upgrades, and meta decks (Kinetic, Beam, Ion) for Foundation: Galactic Frontier.' });
        breadcrumbs.push({ name: t('navigation.flagships', { defaultValue: 'Flagships & Hangar' }), url: canonicalUrl });
    } else if (pathname.startsWith('/evolutions')) {
        pageTitle = t('seo.game_evolutions.title', { defaultValue: 'Game Evolutions & Roadmap' });
        description = t('seo.game_evolutions.description', { defaultValue: 'Community feature proposals, roadmap tracking, and demand scoring for Foundation: Galactic Frontier.' });
        breadcrumbs.push({ name: t('navigation.game_evolutions', { defaultValue: 'Game Evolutions' }), url: canonicalUrl });
    } else if (pathname === '/tools') {
        pageTitle = t('seo.tools.title', { defaultValue: 'Fleet Builder, Calculators & Tools' });
        description = t('seo.tools.description', { defaultValue: 'Interactive Fleet Builder & synergy optimizer, Build Time calculator, Computing Nexus estimator, Champion upgrade calculator, Combat Craft builder, and GvG combat simulation tools.' });
        breadcrumbs.push({ name: t('navigation.builder', { defaultValue: 'Fleet Builder & Tools' }), url: canonicalUrl });
    } else if (pathname === '/gift-codes') {
        pageTitle = t('seo.gift_codes.title', { defaultValue: 'Active Gift Codes' });
        description = t('seo.gift_codes.description', { defaultValue: 'Latest active and working promo codes for diamonds, speedups and hero shards in Foundation: Galactic Frontier.' });
        breadcrumbs.push({ name: t('navigation.gift_codes', { defaultValue: 'Gift Codes' }), url: canonicalUrl });
    } else if (pathname === '/guild-tool') {
        pageTitle = t('guild_tool.seo_title', { defaultValue: 'FGF Guild Management: Free Guild Tool for Foundation: Galactic Frontier' });
        description = t('guild_tool.seo_description', { defaultValue: 'Free guild management for Foundation: Galactic Frontier. 19 AI scanners, SvS, GvG and Shadowfront tracking, 24/7 coverage and a Discord bot. Create your guild in minutes.' });
        breadcrumbs.push({ name: t('navigation.guild_tool', { defaultValue: 'Guild ERP Tool' }), url: canonicalUrl });
    } else if (pathname === '/creators' || creatorMatch) {
        pageTitle = t('seo.creators.title', { defaultValue: 'Creators Corner' });
        description = t('seo.creators.description', { defaultValue: 'Official creator partnerships, YouTube guides and video strategies by Mirandus Plays for Foundation: Galactic Frontier.' });
        breadcrumbs.push({ name: t('navigation.creators', { defaultValue: 'Creators Corner' }), url: canonicalUrl });
    } else if (pathname === '/terms' || pathname === '/terms-and-conditions') {
        pageTitle = t('terms_page.title', { defaultValue: 'Terms and Conditions' });
        description = t('seo.terms_desc', { defaultValue: 'Official Terms and Conditions of FGF WIKI: disclaimer of endorsement, fair use, intellectual property, and acceptable use policies.' });
        breadcrumbs.push({ name: t('navigation.terms', { defaultValue: 'Terms & Conditions' }), url: canonicalUrl });
    } else if (pathname === '/privacy') {
        pageTitle = t('privacy_page.title', { defaultValue: 'Privacy Policy' });
        description = t('seo.privacy_desc', { defaultValue: 'How FGF WIKI handles your data: what is collected, who processes it, how long it is kept, and how to exercise your GDPR rights.' });
        breadcrumbs.push({ name: t('navigation.privacy', { defaultValue: 'Privacy' }), url: canonicalUrl });
    } else {
        const baseRouteKey = ROUTE_KEYS[pathname] || 'home';
        pageTitle = t(`seo.${baseRouteKey}.title`, { defaultValue: SITE_NAME });
        description = t(`seo.${baseRouteKey}.description`, {
            defaultValue: 'The definitive reference wiki for Foundation: Galactic Frontier. Strategy guides, hero tier lists, flagship decks, ground teams, event walkthroughs and tools.',
        });
    }

    const isHome = pathname === '/' || pathname === '/home';
    const fullTitle = isHome
        ? `${SITE_NAME} | ${t('seo.home.title', { defaultValue: 'Strategy Guides, Tier Lists & Tools' })}`
        : `${pageTitle} | ${SITE_NAME}`;

    const ogType = (guideMatch || newsMatch) ? 'article' : 'website';

    return { pageTitle, fullTitle, description, ogImage, breadcrumbs, canonicalUrl, isHome, ogType };
}

/**
 * Build the Schema.org JSON-LD @graph for a route (GEO / rich results).
 * Mirrors the entities injected client-side, so first-pass crawlers and
 * rendered sessions expose identical structured data.
 */
export function buildPageJsonLd({ pathname, langCode, t, tip = null, event = null, meta }) {
    const { canonicalUrl, fullTitle, description, ogImage, breadcrumbs } = meta;
    const graphEntities = [];

    graphEntities.push({
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        "itemListElement": breadcrumbs.map((crumb, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "name": crumb.name,
            "item": crumb.url
        }))
    });

    const newsMatch = pathname.match(/^\/news\/([^/]+)$/);
    const guideMatch = pathname.match(/^\/guides\/([^/]+)$/);
    const eventMatch = pathname.match(/^\/events\/([^/]+)$/);

    if ((guideMatch || newsMatch) && tip) {
        graphEntities.push({
            "@type": "TechArticle",
            "@id": `${canonicalUrl}#article`,
            "isPartOf": { "@id": `${SITE_URL}/#website` },
            "headline": meta.pageTitle,
            "description": description,
            "image": ogImage,
            "url": canonicalUrl,
            "inLanguage": langCode,
            "datePublished": tip.publishDate || '2026-05-10T12:00:00Z',
            "dateModified": '2026-08-20T00:00:00Z',
            "author": {
                "@type": "Person",
                "name": AUTHOR_NAME
            },
            "publisher": {
                "@type": "Organization",
                "name": SITE_NAME,
                "url": SITE_URL,
                "logo": {
                    "@type": "ImageObject",
                    "url": `${SITE_URL}/favicon.png`
                }
            },
            "speakable": {
                "@type": "SpeakableSpecification",
                "cssSelector": ["h1", ".guide-content", "article"]
            }
        });
    } else if (eventMatch && event) {
        graphEntities.push({
            "@type": "Event",
            "@id": `${canonicalUrl}#event`,
            "name": meta.pageTitle,
            "description": description,
            "image": ogImage,
            "url": canonicalUrl,
            "inLanguage": langCode,
            "eventStatus": "https://schema.org/EventScheduled",
            "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
            "location": {
                "@type": "VirtualLocation",
                "url": canonicalUrl
            },
            "organizer": {
                "@type": "Organization",
                "name": SITE_NAME,
                "url": SITE_URL
            }
        });
    } else if (pathname === '/champions' || pathname === '/ground-teams') {
        graphEntities.push({
            "@type": "ItemList",
            "@id": `${canonicalUrl}#itemlist`,
            "name": "Foundation: Galactic Frontier Hero Tier List",
            "description": "Ranked evaluation of heroes and ground squads across Kinetic, Beam, and Ion energy damage archetypes.",
            "numberOfItems": heroData?.length || 20,
            "itemListElement": (heroData || []).slice(0, 15).map((hero, idx) => ({
                "@type": "ListItem",
                "position": idx + 1,
                "name": t(hero.name, { defaultValue: hero.name }),
                "description": `${hero.tier} Tier ${hero.role} - ${hero.energyType} Damage`
            }))
        });
        graphEntities.push({
            "@type": "FAQPage",
            "@id": `${canonicalUrl}#faq`,
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "Who is the best hero in Foundation: Galactic Frontier?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Top S+ tier heroes include Doug Rockwell (Kinetic Vanguard), Kama Moai (Ion Control), Jodie Beart (Beam Support), Klara (Kinetic Primary DPS), and Evan Rogers (Beam Sniper DPS)."
                    }
                },
                {
                    "@type": "Question",
                    "name": "How does energy damage synergy work in ground teams?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Deploying 3 or more heroes of the same energy archetype (Kinetic, Beam, or Ion) grants a +15% resonance bonus to fleet and squad attack power."
                    }
                }
            ]
        });
    } else if (pathname === '/flagships' || pathname === '/flagship-decks') {
        graphEntities.push({
            "@type": "ItemList",
            "@id": `${canonicalUrl}#itemlist`,
            "name": "Foundation: Galactic Frontier Flagship Meta Decks",
            "description": "Top tier flagship fleet combinations for Kinetic, Beam, and Ion warfare.",
            "numberOfItems": shipDecks?.length || 3,
            "itemListElement": (shipDecks || []).map((deck, idx) => ({
                "@type": "ListItem",
                "position": idx + 1,
                "name": t(deck.title, { defaultValue: deck.title }),
                "description": t(deck.description, { defaultValue: deck.description })
            }))
        });
        graphEntities.push({
            "@type": "FAQPage",
            "@id": `${canonicalUrl}#faq`,
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "What is the best flagship deck in FGF?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "The Kinetic Armor-Crusher Deck (Ironclad Dreadnought + Doug Rockwell & Klara) and Beam Solar-Melt Deck (Sol Invictus + Eva von Trier & Evan Rogers) dominate the competitive meta."
                    }
                }
            ]
        });
    } else if (pathname.startsWith('/evolutions')) {
        graphEntities.push({
            "@type": "CollectionPage",
            "@id": `${canonicalUrl}#collection`,
            "name": "Foundation: Galactic Frontier Game Evolutions & Community Roadmap",
            "description": "Community-driven feature proposals, player voting, and developer roadmap tracking.",
            "url": canonicalUrl,
            "isPartOf": { "@id": `${SITE_URL}/#website` }
        });
    } else if (pathname === '/tools') {
        graphEntities.push({
            "@type": "WebApplication",
            "@id": `${canonicalUrl}#app`,
            "name": "Foundation: Galactic Frontier Interactive Calculators & Speedup Tools",
            "applicationCategory": "GameUtility",
            "operatingSystem": "All",
            "url": canonicalUrl,
            "inLanguage": langCode,
            "featureList": "Speedup Calculator, Nexus Resource Estimator, Champion Upgrade Planner, Combat Craft Mod Calculator",
            "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
            }
        });
    } else if (pathname === '/guild-tool') {
        graphEntities.push({
            "@type": "SoftwareApplication",
            "@id": `${canonicalUrl}#app`,
            "name": "Foundation: Galactic Frontier Guild Management ERP",
            "applicationCategory": "GameManagementUtility",
            "operatingSystem": "Web, iOS, Android, PC",
            "url": "https://guildmanagement.vercel.app/",
            "inLanguage": langCode,
            "featureList": "19 AI Scanners, Military Matrix, 24/7 Coverage, SvS & GvG Tracking, Shadowfront Squads, Discord Bot, Player Portal",
            "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "EUR",
                "description": "100% Free, every feature, for every guild"
            }
        });
        graphEntities.push({
            "@type": "FAQPage",
            "@id": `${canonicalUrl}#faq`,
            "mainEntity": [1, 2, 3, 4, 5, 6, 7, 8].map(num => ({
                "@type": "Question",
                "name": t(`guild_tool.q${num}`),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": t(`guild_tool.a${num}`)
                }
            }))
        });
    } else if (pathname === '/gift-codes') {
        graphEntities.push({
            "@type": "FAQPage",
            "@id": `${canonicalUrl}#faq`,
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "How to redeem gift codes in Foundation: Galactic Frontier?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "1. Launch Foundation: Galactic Frontier. 2. Tap your Avatar at the top-left. 3. Navigate to Settings > Redeem Code. 4. Enter your code and claim your rewards in your in-game mailbox."
                    }
                }
            ]
        });
    } else if (pathname === '/creators') {
        graphEntities.push({
            "@type": "ProfilePage",
            "@id": `${canonicalUrl}#profile`,
            "mainEntity": {
                "@type": "Person",
                "name": "Mirandus Plays",
                "alternateName": "Mirandus",
                "jobTitle": "Content Creator & Strategy Analyst",
                "sameAs": [
                    "https://www.youtube.com/@mirandusplaysmobile",
                    DISCORD_INVITE_URL
                ]
            }
        });
    } else {
        graphEntities.push({
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            "url": canonicalUrl,
            "name": fullTitle,
            "description": description,
            "inLanguage": langCode,
            "isPartOf": { "@id": `${SITE_URL}/#website` }
        });
    }

    return graphEntities;
}

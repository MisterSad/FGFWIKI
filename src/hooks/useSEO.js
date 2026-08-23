import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { tips, eventsData } from '../data/gameData';
import {
    SITE_NAME,
    AUTHOR_NAME,
    OG_LOCALES,
    resolveLangCode,
    buildHreflangLinks,
    computePageMeta,
    buildPageJsonLd,
} from '../lib/seoMeta.js';

// Runtime SEO synchronization for client-side navigation.
// All metadata computation lives in src/lib/seoMeta.js — the exact same
// module used by the build-time static page generator, so crawlers and
// users always see identical signals.

function setMetaByName(name, content) {
    if (!content) return;
    let el = document.head.querySelector(`meta[name="${name}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', name);
        document.head.appendChild(el);
    }
    el.setAttribute('content', content);
}

function setMetaByProperty(property, content) {
    if (!content) return;
    let el = document.head.querySelector(`meta[property="${property}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', property);
        document.head.appendChild(el);
    }
    el.setAttribute('content', content);
}

function setLinkByRel(rel, href) {
    if (!href) return;
    let el = document.head.querySelector(`link[rel="${rel}"]:not([hreflang])`);
    if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        document.head.appendChild(el);
    }
    el.setAttribute('href', href);
}

function setJsonLd(data) {
    let el = document.head.querySelector('script[data-seo-jsonld]');
    if (!el) {
        el = document.createElement('script');
        el.setAttribute('type', 'application/ld+json');
        el.setAttribute('data-seo-jsonld', 'true');
        document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(data);
}

function syncHreflangs(links) {
    document.head
        .querySelectorAll('link[rel="alternate"][data-managed-hreflang]')
        .forEach((el) => el.remove());
    links.forEach(({ hreflang, href }) => {
        const el = document.createElement('link');
        el.setAttribute('rel', 'alternate');
        el.setAttribute('hreflang', hreflang);
        el.setAttribute('href', href);
        el.setAttribute('data-managed-hreflang', 'true');
        document.head.appendChild(el);
    });
}

function removeOgAlternateLocales() {
    // Homepage-level alternates only belong on the home route; deep pages
    // expose their language cluster through hreflang links.
    document.head
        .querySelectorAll('meta[property="og:locale:alternate"]')
        .forEach((el) => el.remove());
}

export default function useSEO() {
    const { t, i18n } = useTranslation();
    const location = useLocation();
    const langCode = resolveLangCode(i18n.language);

    useEffect(() => {
        const pathname = location.pathname;

        // Resolve dynamic content entries (news / guides / events)
        let tip = null;
        let event = null;
        const newsMatch = pathname.match(/^\/news\/([^/]+)$/);
        const guideMatch = pathname.match(/^\/guides\/([^/]+)$/);
        const eventMatch = pathname.match(/^\/events\/([^/]+)$/);
        if (newsMatch || guideMatch) {
            const id = (newsMatch || guideMatch)[1];
            tip = tips.find(entry => String(entry.id) === id) || null;
        }
        if (eventMatch) {
            event = eventsData.find(entry => entry.id === eventMatch[1]) || null;
        }

        const meta = computePageMeta({ pathname, langCode, t, tip, event });
        const graph = buildPageJsonLd({ pathname, langCode, t, tip, event, meta });

        document.title = meta.fullTitle;
        document.documentElement.lang = langCode;
        document.documentElement.dir = langCode === 'ar' ? 'rtl' : 'ltr';

        // Meta tags
        setMetaByName('description', meta.description);
        const keywords = `${meta.pageTitle}, Foundation Galactic Frontier, FGF, FGF Wiki, guide, tier list, FunPlus, sci-fi strategy`;
        setMetaByName('keywords', keywords);
        setMetaByName('applicable-device', 'pc,mobile');
        setMetaByName('renderer', 'webkit');
        setMetaByName('author', AUTHOR_NAME);

        // Open Graph
        setMetaByProperty('og:title', meta.fullTitle);
        setMetaByProperty('og:description', meta.description);
        setMetaByProperty('og:url', meta.canonicalUrl);
        setMetaByProperty('og:locale', OG_LOCALES[langCode] || OG_LOCALES.en);
        setMetaByProperty('og:image', meta.ogImage);
        setMetaByProperty('og:image:width', '1200');
        setMetaByProperty('og:image:height', '630');
        setMetaByProperty('og:image:alt', meta.fullTitle);
        setMetaByProperty('og:site_name', SITE_NAME);
        setMetaByProperty('og:type', meta.ogType);
        removeOgAlternateLocales();

        // Twitter Cards
        setMetaByName('twitter:card', 'summary_large_image');
        setMetaByName('twitter:site', '@FGFWiki');
        setMetaByName('twitter:creator', '@HawkTuah');
        setMetaByName('twitter:title', meta.fullTitle);
        setMetaByName('twitter:description', meta.description);
        setMetaByName('twitter:image', meta.ogImage);
        setMetaByName('twitter:image:alt', meta.fullTitle);

        // Canonical & Multilingual Hreflang
        setLinkByRel('canonical', meta.canonicalUrl);
        syncHreflangs(buildHreflangLinks(pathname));

        // Multi-Entity JSON-LD Schema.org Graph (GEO)
        setJsonLd({
            "@context": "https://schema.org",
            "@graph": graph
        });
    }, [t, langCode, location.pathname]);
}

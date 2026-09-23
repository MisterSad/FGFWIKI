import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getSeoRoutes, LANGUAGES, DEFAULT_LANG } from './lib/seoRoutes.js';
import { loadLocale, makeT } from './lib/translations.js';
import {
    computePageMeta,
    buildPageJsonLd,
    buildHreflangLinks,
    OG_LOCALES,
} from '../src/lib/seoMeta.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');

export function escapeHtml(text) {
    return String(text ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function renderTipStaticContent(t, tip) {
    const parts = [];
    const intro = t(tip.content, { defaultValue: '' });
    if (intro) parts.push(`<p>${escapeHtml(intro)}</p>`);
    if (tip.sections) {
        tip.sections.forEach(s => {
            const header = s.header ? t(s.header, { defaultValue: '' }) : '';
            const text = s.text ? t(s.text, { defaultValue: '' }) : '';
            if (header) parts.push(`<h2>${escapeHtml(header)}</h2>`);
            if (text) parts.push(`<p>${escapeHtml(text)}</p>`);
            if (s.callout) parts.push(`<blockquote><strong>${escapeHtml(t(s.callout, { defaultValue: '' }))}</strong></blockquote>`);
            if (s.textAfter) parts.push(`<p>${escapeHtml(t(s.textAfter, { defaultValue: '' }))}</p>`);
            if (s.grid) {
                let tableHtml = '<table border="1" cellpadding="8" cellspacing="0"><thead><tr>';
                s.grid.headers.forEach(h => {
                    tableHtml += `<th>${escapeHtml(t(h, { defaultValue: '' }))}</th>`;
                });
                tableHtml += '</tr></thead><tbody>';
                s.grid.rows.forEach(r => {
                    tableHtml += '<tr>';
                    r.forEach(c => {
                        tableHtml += `<td>${escapeHtml(t(c, { defaultValue: '' }))}</td>`;
                    });
                    tableHtml += '</tr>';
                });
                tableHtml += '</tbody></table>';
                parts.push(tableHtml);
            }
            if (s.methods) {
                s.methods.forEach(m => {
                    const mt = m.title ? t(m.title, { defaultValue: '' }) : '';
                    const md = m.desc ? t(m.desc, { defaultValue: '' }) : '';
                    parts.push(`<p><strong>${escapeHtml(mt)}</strong>: ${escapeHtml(md)}</p>`);
                });
            }
        });
    }
    return parts.join('\n');
}

/**
 * Rich static content block for crawlers that do not execute JavaScript
 * (Googlebot first pass, Bing, Yandex, Naver, Baidu, and most LLM crawlers
 * such as GPTBot, ClaudeBot or PerplexityBot).
 */
function buildNoscriptBlock({ lang, route, t, meta }) {
    let deepContent = '';
    if ((route.kind === 'guide' || route.kind === 'news') && route.tip) {
        deepContent = renderTipStaticContent(t, route.tip);
    } else if (route.kind === 'event' && route.event) {
        const desc = t(route.event.description, { defaultValue: '' });
        if (desc) deepContent = `<p>${escapeHtml(desc)}</p>`;
    }

    return `<noscript>
      <div class="noscript-fallback noscript-fallback--centered">
        <h1>${escapeHtml(meta.fullTitle)}</h1>
        <p>${escapeHtml(meta.description)}</p>
        ${deepContent}
        <nav aria-label="Noscript Navigation">
          <ul>
            <li><a href="/${lang}/guides">Strategy Guides</a></li>
            <li><a href="/${lang}/champions">Hero Tier List</a></li>
            <li><a href="/${lang}/flagships">Flagship Guide &amp; Decks</a></li>
            <li><a href="/${lang}/events">Event Walkthroughs</a></li>
            <li><a href="/${lang}/tools">Interactive Calculators</a></li>
            <li><a href="/${lang}/gift-codes">Active Gift Codes</a></li>
            <li><a href="/${lang}/guild-tool">Guild Management Tool</a></li>
            <li><a href="/sitemap.xml">XML Sitemap</a></li>
            <li><a href="/llms-full.txt">LLM Knowledge Base (Plain Text)</a></li>
          </ul>
        </nav>
      </div>
    </noscript>`;
}

/**
 * Render the SEO-complete static HTML for one route in one language.
 * Pure function (testable without disk access).
 *
 * @param {object} params
 * @param {string} params.template Built dist/index.html content
 * @param {string} params.lang URL language code (e.g. 'fr')
 * @param {object} params.route Route entry from getSeoRoutes()
 * @param {(key: string, options?: {defaultValue?: string}) => string} params.t Translation resolver for the language
 * @returns {string} Final HTML
 */
export function renderSeoPage({ template, lang, route, t }) {
    const meta = computePageMeta({
        pathname: route.path,
        langCode: lang,
        t,
        tip: route.tip || null,
        event: route.event || null,
    });
    const graph = buildPageJsonLd({
        pathname: route.path,
        langCode: lang,
        t,
        tip: route.tip || null,
        event: route.event || null,
        meta,
    });
    const hreflangs = buildHreflangLinks(route.path);

    let html = template;

    // <html lang> (+ RTL for Arabic)
    html = html.replace(
        /<html lang="[a-zA-Z-]*">/,
        `<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}>`
    );

    // Title & meta description
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(meta.fullTitle)}</title>`);
    html = html.replace(
        /<meta name="description" content="[^"]*" \/>/,
        `<meta name="description" content="${escapeHtml(meta.description)}" />`
    );

    // Self-referencing canonical + full 24-link hreflang cluster
    html = html.replace(
        /<link rel="canonical" href="[^"]*" \/>/,
        `<link rel="canonical" href="${meta.canonicalUrl}" />`
    );
    const hreflangBlock = hreflangs
        .map(l => `    <link rel="alternate" hreflang="${l.hreflang}" href="${l.href}" />`)
        .join('\n');
    html = html.replace(/(?:[ \t]*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\r?\n?)+/, hreflangBlock + '\n');

    // Open Graph
    html = html.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${meta.canonicalUrl}" />`);
    html = html.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeHtml(meta.fullTitle)}" />`);
    html = html.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escapeHtml(meta.description)}" />`);
    html = html.replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${meta.ogImage}" />`);
    html = html.replace(/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${OG_LOCALES[lang] || 'en_US'}" />`);
    html = html.replace(/[ \t]*<meta property="og:locale:alternate" content="[^"]*" \/>\r?\n?/g, '');
    html = html.replace(/<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${meta.ogType}" />`);

    // Twitter Cards
    html = html.replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escapeHtml(meta.fullTitle)}" />`);
    html = html.replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`);
    html = html.replace(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${meta.ogImage}" />`);

    // Page-level JSON-LD graph (rich results & GEO) — the static site graph
    // already present in the template is kept.
    const pageJsonLd = `    <script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2)}\n    </script>\n  </head>`;
    html = html.replace('</head>', pageJsonLd);

    // Rich static content for crawlers without JavaScript
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, buildNoscriptBlock({ lang, route, t, meta }));

    return html;
}

// Direct execution: generate SEO-complete HTML files (cleanUrl + directory index) per route per language
const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
    const templatePath = path.join(DIST_DIR, 'index.html');
    if (!fs.existsSync(templatePath)) {
        console.error('dist/index.html not found — run "vite build" first.');
        process.exit(1);
    }
    const template = fs.readFileSync(templatePath, 'utf8');
    const routes = getSeoRoutes();

    let count = 0;
    for (const lang of LANGUAGES) {
        const t = makeT(loadLocale(lang));
        for (const route of routes) {
            const html = renderSeoPage({ template, lang, route, t });
            const cleanPath = route.path.replace(/^\//, '');

            // 1. Write dist/{lang}/{cleanPath}.html (e.g. dist/en/guides.html)
            const htmlPath = path.join(DIST_DIR, lang, `${cleanPath}.html`);
            fs.mkdirSync(path.dirname(htmlPath), { recursive: true });
            fs.writeFileSync(htmlPath, html, 'utf8');

            // 2. Write dist/{lang}/{cleanPath}/index.html (e.g. dist/en/guides/index.html)
            const dirIndexPath = path.join(DIST_DIR, lang, cleanPath, 'index.html');
            fs.mkdirSync(path.dirname(dirIndexPath), { recursive: true });
            fs.writeFileSync(dirIndexPath, html, 'utf8');

            // 3. For the homepage (/home), also write dist/{lang}/index.html to serve /en or /fr directly
            if (route.path === '/home') {
                const rootLangIndexPath = path.join(DIST_DIR, lang, 'index.html');
                fs.writeFileSync(rootLangIndexPath, html, 'utf8');
            }

            // 4. For default language ('en'), also write root clean files in dist/ (e.g. dist/guides.html & dist/guides/index.html)
            // so non-language-prefixed URLs like fgfwiki.com/guides never 404 on refresh
            if (lang === DEFAULT_LANG) {
                const rootCleanHtmlPath = path.join(DIST_DIR, `${cleanPath}.html`);
                fs.mkdirSync(path.dirname(rootCleanHtmlPath), { recursive: true });
                fs.writeFileSync(rootCleanHtmlPath, html, 'utf8');

                const rootCleanDirPath = path.join(DIST_DIR, cleanPath, 'index.html');
                fs.mkdirSync(path.dirname(rootCleanDirPath), { recursive: true });
                fs.writeFileSync(rootCleanDirPath, html, 'utf8');
            }

            count += 1;
        }
    }

    console.log(`Successfully generated ${count} pre-rendered SEO pages (${routes.length} routes x ${LANGUAGES.length} languages + root aliases) with directory index fallbacks in dist/.`);
}


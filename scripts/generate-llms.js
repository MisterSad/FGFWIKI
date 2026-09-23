import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getSeoRoutes } from './lib/seoRoutes.js';
import { loadLocale, makeT } from './lib/translations.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = 'https://fgfwiki.com';

function readCore(file) {
    return fs.readFileSync(path.join(__dirname, 'lib', file), 'utf8').trimEnd();
}

function cleanText(text) {
    return String(text || '').replace(/\s+/g, ' ').trim();
}

/**
 * Render the full English content of one guide/news entry (for llms-full.txt).
 */
function renderTipContent(t, tip) {
    const lines = [];
    lines.push(cleanText(t(tip.content, { defaultValue: '' })));
    if (tip.sections) {
        tip.sections.forEach(s => {
            if (s.header) lines.push(`- **${cleanText(t(s.header, { defaultValue: '' }))}**: ${cleanText(t(s.text, { defaultValue: '' }))}`);
            else if (s.text) lines.push(cleanText(t(s.text, { defaultValue: '' })));
            if (s.callout) lines.push(`  > ${cleanText(t(s.callout, { defaultValue: '' }))}`);
            if (s.textAfter) lines.push(cleanText(t(s.textAfter, { defaultValue: '' })));
            if (s.grid) {
                const headerStr = s.grid.headers.map(h => cleanText(t(h, { defaultValue: '' }))).join(' | ');
                lines.push(`| ${headerStr} |`);
                s.grid.rows.forEach(r => {
                    const rowStr = r.map(c => cleanText(t(c, { defaultValue: '' }))).join(' | ');
                    lines.push(`| ${rowStr} |`);
                });
            }
            if (s.methods) {
                s.methods.forEach(m => {
                    lines.push(`  - ${cleanText(t(m.title, { defaultValue: '' }))}: ${cleanText(t(m.desc, { defaultValue: '' }))}`);
                });
            }
        });
    }
    return lines.filter(Boolean).join('\n');
}

/**
 * Build llms.txt — top-level index with deep links to every page.
 * Pure function (testable without disk access).
 */
export function buildLlmsTxt(routes, enT) {
    const guides = routes.filter(r => r.kind === 'guide');
    const news = routes.filter(r => r.kind === 'news');
    const events = routes.filter(r => r.kind === 'event');

    let md = readCore('llms-index-core.md');
    md += '\n\n## Deep Knowledge Index (auto-generated at every build)\n';

    md += '\n### Strategy Guides (full walkthroughs)\n';
    guides.forEach(r => {
        md += `- [${cleanText(enT(r.tip.title, { defaultValue: r.tip.id }))}](${SITE_URL}/en${r.path})\n`;
    });

    md += '\n### News & Official Announcements\n';
    news.forEach(r => {
        md += `- [${cleanText(enT(r.tip.title, { defaultValue: r.tip.id }))}](${SITE_URL}/en${r.path})\n`;
    });

    md += '\n### Event Walkthroughs\n';
    events.forEach(r => {
        md += `- [${cleanText(enT(r.event.title, { defaultValue: r.event.id }))}](${SITE_URL}/en${r.path})\n`;
    });

    md += '\n';
    return md;
}

/**
 * Build llms-full.txt — curated encyclopedia core + full deep content of
 * every guide, news article and event (auto-generated at every build).
 * Pure function (testable without disk access).
 */
export function buildLlmsFullTxt(routes, enT) {
    const guides = routes.filter(r => r.kind === 'guide');
    const news = routes.filter(r => r.kind === 'news');
    const events = routes.filter(r => r.kind === 'event');

    let md = readCore('llms-core.md');

    md += '\n\n---\n\n## 13. Deep Knowledge Index — Full Article Content (auto-generated)\n';
    md += '> Every entry below is regenerated from the wiki data source at each build, so LLM answers always reflect the latest published content. Language versions are available by replacing `/en/` with any of the 23 language prefixes.\n';

    md += '\n### 13.1 Strategy Guides\n';
    guides.forEach(r => {
        md += `\n#### ${cleanText(enT(r.tip.title, { defaultValue: r.tip.id }))}\n`;
        md += `Source: ${SITE_URL}/en${r.path}\n`;
        md += renderTipContent(enT, r.tip) + '\n';
    });

    md += '\n### 9.2 News & Announcements\n';
    news.forEach(r => {
        md += `\n#### ${cleanText(enT(r.tip.title, { defaultValue: r.tip.id }))}\n`;
        md += `Source: ${SITE_URL}/en${r.path}\n`;
        md += renderTipContent(enT, r.tip) + '\n';
    });

    md += '\n### 9.3 Event Walkthroughs\n';
    events.forEach(r => {
        md += `\n#### ${cleanText(enT(r.event.title, { defaultValue: r.event.id }))}\n`;
        md += `Source: ${SITE_URL}/en${r.path}\n`;
        md += cleanText(enT(r.event.description, { defaultValue: '' })) + '\n';
    });

    md += '\n';
    return md;
}

// Direct execution: regenerate public/llms.txt and public/llms-full.txt
const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
    const routes = getSeoRoutes();
    const enT = makeT(loadLocale('en'));

    const llmsTxt = buildLlmsTxt(routes, enT);
    const llmsFullTxt = buildLlmsFullTxt(routes, enT);

    fs.writeFileSync(path.resolve(__dirname, '../public/llms.txt'), llmsTxt, 'utf8');
    fs.writeFileSync(path.resolve(__dirname, '../public/llms-full.txt'), llmsFullTxt, 'utf8');

    const deepCount = routes.filter(r => r.kind !== 'static').length;
    console.log(`Successfully generated llms.txt (${llmsTxt.length} chars) and llms-full.txt (${llmsFullTxt.length} chars) with ${deepCount} deep entries.`);
}

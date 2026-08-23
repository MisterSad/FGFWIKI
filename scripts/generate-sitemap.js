import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getSeoRoutes, LANGUAGES, HREFLANG, DEFAULT_LANG } from './lib/seoRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = 'https://fgfwiki.com';

function getAlternateLinks(loc) {
  let xml = '';
  LANGUAGES.forEach(lang => {
    const code = HREFLANG[lang] || lang;
    xml += `    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE_URL}/${lang}${loc}" />\n`;
  });
  xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/${DEFAULT_LANG}${loc}" />`;
  return xml;
}

/**
 * Build the full sitemap XML (pure function — testable without disk access).
 *
 * @param {Array} routeEntries Entries from getSeoRoutes()
 * @returns {string} sitemap XML
 */
export function buildSitemapXml(routeEntries) {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset\n';
  xml += '    xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n';
  xml += '    xmlns:xhtml="http://www.w3.org/1999/xhtml"\n';
  xml += '    xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n\n';

  routeEntries.forEach(route => {
    LANGUAGES.forEach(lang => {
      const loc = `${SITE_URL}/${lang}${route.path}`;
      xml += '  <url>\n';
      xml += `    <loc>${loc}</loc>\n`;
      xml += `    <lastmod>${route.lastmod}</lastmod>\n`;
      xml += `${getAlternateLinks(route.path)}\n`;
      xml += `    <changefreq>${route.changefreq}</changefreq>\n`;
      xml += `    <priority>${route.priority}</priority>\n`;

      if (route.images && route.images.length > 0) {
        route.images.forEach(img => {
          const fullImg = img.startsWith('http') ? img : `${SITE_URL}${img}`;
          xml += `    <image:image>\n`;
          xml += `      <image:loc>${fullImg}</image:loc>\n`;
          xml += `      <image:title>Foundation: Galactic Frontier - ${route.path.replace('/', '')}</image:title>\n`;
          xml += `    </image:image>\n`;
        });
      }

      xml += '  </url>\n';
    });
  });

  xml += '</urlset>\n';
  return xml;
}

// Direct execution: generate public/sitemap.xml
const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  const routes = getSeoRoutes();
  const xml = buildSitemapXml(routes);
  const outputPath = path.resolve(__dirname, '../public/sitemap.xml');
  fs.writeFileSync(outputPath, xml, 'utf8');
  console.log(`Successfully generated sitemap.xml with ${routes.length * LANGUAGES.length} URLs at ${outputPath}`);
}

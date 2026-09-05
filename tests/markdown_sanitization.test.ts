// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { renderMarkdownToHtml, sanitizeHtml } from '../src/lib/markdown';

describe('Markdown Sanitization & XSS Defense Suite', () => {
  describe('1. Interdiction des balises à risque d\'exécution de code', () => {
    it('doit neutraliser totalement les balises <script>', () => {
      const payload = '<script>alert("xss")</script>Texte légitime';
      const output = renderMarkdownToHtml(payload);
      expect(output).not.toContain('<script>');
      expect(output).not.toContain('alert("xss")');
      expect(output).toContain('Texte légitime');
    });

    it('doit supprimer les balises <iframe>', () => {
      const payload = '<iframe src="https://evil.com/exploit.html"></iframe>Contenu';
      const output = renderMarkdownToHtml(payload);
      expect(output).not.toContain('<iframe');
      expect(output).not.toContain('https://evil.com');
      expect(output).toContain('Contenu');
    });

    it('doit supprimer les balises <object> et <embed>', () => {
      const payload = '<object data="evil.swf"></object><embed src="evil.swf">Flash';
      const output = renderMarkdownToHtml(payload);
      expect(output).not.toContain('<object');
      expect(output).not.toContain('<embed');
      expect(output).toContain('Flash');
    });

    it('doit supprimer les balises <style> directes', () => {
      const payload = '<style>body { display: none; }</style><p>Wiki</p>';
      const output = renderMarkdownToHtml(payload);
      expect(output).not.toContain('<style');
      expect(output).not.toContain('display: none');
      expect(output).toContain('Wiki');
    });

    it('doit supprimer les balises <svg> et <math>', () => {
      const payload = '<svg onload="alert(1)"><circle cx="10" cy="10" r="5"/></svg>';
      const output = renderMarkdownToHtml(payload);
      expect(output).not.toContain('<svg');
      expect(output).not.toContain('onload');
    });
  });

  describe('2. Neutralisation des attributs d\'événements inline (DOM Event Handlers)', () => {
    it('doit supprimer onerror sur les images ou balises injectées', () => {
      const payload = '<img src="invalid-image" onerror="alert(document.cookie)" />';
      const output = renderMarkdownToHtml(payload);
      expect(output).not.toContain('onerror');
      expect(output).not.toContain('document.cookie');
    });

    it('doit supprimer onclick, onload, onmouseover sur les balises autorisées', () => {
      const payload = '<p onclick="evil()" onmouseover="steal()">Paragraphe <b onload="boom()">gras</b></p>';
      const output = renderMarkdownToHtml(payload);
      expect(output).not.toContain('onclick');
      expect(output).not.toContain('onmouseover');
      expect(output).not.toContain('onload');
      expect(output).toContain('Paragraphe');
      expect(output).toContain('<b>gras</b>');
    });

    it('doit refuser les attributs style en ligne', () => {
      const payload = '<p style="color: red; background: url(javascript:alert(1))">Test</p>';
      const output = renderMarkdownToHtml(payload);
      expect(output).not.toContain('style=');
      expect(output).not.toContain('javascript:');
    });
  });

  describe('3. Rejet des protocoles d\'URL suspects et protection des liens', () => {
    it('doit neutraliser les liens markdown utilisant javascript:', () => {
      const payload = '[Cliquez ici](javascript:alert("pwned"))';
      const output = renderMarkdownToHtml(payload);
      expect(output).not.toContain('href="javascript:');
      expect(output).not.toContain('alert("pwned")');
      expect(output).toContain('Cliquez ici');
    });

    it('doit neutraliser les liens HTML directs utilisant javascript:', () => {
      const payload = '<a href="javascript:alert(1)">Lien corrompu</a>';
      const output = renderMarkdownToHtml(payload);
      expect(output).not.toContain('href="javascript:');
      expect(output).toContain('Lien corrompu');
    });

    it('doit neutraliser les protocoles data: URI', () => {
      const payload = '[Payload](data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==)';
      const output = renderMarkdownToHtml(payload);
      expect(output).not.toContain('href="data:');
      expect(output).toContain('Payload');
    });

    it('doit neutraliser les protocoles vbscript:', () => {
      const payload = '[VB](vbscript:msgbox("XSS"))';
      const output = renderMarkdownToHtml(payload);
      expect(output).not.toContain('href="vbscript:');
      expect(output).toContain('VB');
    });

    it('doit déjouer l\'obfuscation de protocole (espaces ou caractères de contrôle)', () => {
      const payload = '<a href="jav&#x09;ascript:alert(1)">Obfuscation</a>';
      const output = sanitizeHtml(payload);
      expect(output).not.toContain('javascript:');
      expect(output).not.toContain('href');
    });
  });

  describe('4. Support et sécurisation des liens légitimes', () => {
    it('doit préserver les liens https externes et forcer rel="noopener noreferrer"', () => {
      const payload = '[Guide officiel](https://fgfwiki.com/guides/daily)';
      const output = renderMarkdownToHtml(payload);
      expect(output).toContain('href="https://fgfwiki.com/guides/daily"');
      expect(output).toContain('target="_blank"');
      expect(output).toContain('rel="noopener noreferrer"');
      expect(output).toContain('Guide officiel');
    });

    it('doit préserver les liens http légitimes avec target="_blank" et rel="noopener noreferrer"', () => {
      const payload = '[Archive](http://example.com/doc)';
      const output = renderMarkdownToHtml(payload);
      expect(output).toContain('href="http://example.com/doc"');
      expect(output).toContain('rel="noopener noreferrer"');
    });

    it('doit préserver les liens mailto:', () => {
      const payload = '[Contactez-nous](mailto:support@fgfwiki.com)';
      const output = renderMarkdownToHtml(payload);
      expect(output).toContain('href="mailto:support@fgfwiki.com"');
    });

    it('doit convertir automatiquement les URLs nues en liens sécurisés', () => {
      const payload = 'Consultez https://foundation.game pour plus d\'infos.';
      const output = renderMarkdownToHtml(payload);
      expect(output).toContain('<a href="https://foundation.game" target="_blank" rel="noopener noreferrer">https://foundation.game</a>');
    });
  });

  describe('5. Rendu et préservation du Markdown valide', () => {
    it('doit convertir les titres Markdown de # à ###', () => {
      const markdown = '# Titre 1\n\n## Titre 2\n\n### Titre 3';
      const output = renderMarkdownToHtml(markdown);
      expect(output).toContain('<h1>Titre 1</h1>');
      expect(output).toContain('<h2>Titre 2</h2>');
      expect(output).toContain('<h3>Titre 3</h3>');
    });

    it('doit convertir le gras, l\'italique et le texte barré', () => {
      const markdown = '**Important** et *recommandé* ainsi que ~~obsolète~~';
      const output = renderMarkdownToHtml(markdown);
      expect(output).toContain('<strong>Important</strong>');
      expect(output).toContain('<em>recommandé</em>');
      expect(output).toContain('<del>obsolète</del>');
    });

    it('doit convertir les listes à puces et ordonnées', () => {
      const markdown = '- Vaisseau T1\n- Vaisseau T2\n- Vaisseau T3';
      const output = renderMarkdownToHtml(markdown);
      expect(output).toContain('<ul><li>Vaisseau T1</li><li>Vaisseau T2</li><li>Vaisseau T3</li></ul>');
    });

    it('doit formater les citations (blockquotes)', () => {
      const markdown = '> Hari Seldon : La violence est le dernier refuge de l\'incompétence.';
      const output = renderMarkdownToHtml(markdown);
      expect(output).toContain('<blockquote><p>Hari Seldon : La violence est le dernier refuge de l\'incompétence.</p></blockquote>');
    });

    it('doit échapper le contenu des blocs de code pour éviter l\'injection tout en affichant le code', () => {
      const markdown = '```js\n<script>console.log("safe");</script>\n```';
      const output = renderMarkdownToHtml(markdown);
      expect(output).toContain('<pre><code>&lt;script&gt;console.log("safe");&lt;/script&gt;</code></pre>');
      expect(output).not.toContain('<script>');
    });

    it('doit gérer le code en ligne avec échappement', () => {
      const markdown = 'Utilisez la commande `npm test` pour valider.';
      const output = renderMarkdownToHtml(markdown);
      expect(output).toContain('<code>npm test</code>');
    });
  });
});

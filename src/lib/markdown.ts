import DOMPurify from 'dompurify';

export const ALLOWED_TAGS = [
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'p', 'b', 'strong', 'i', 'em', 'del', 's',
  'code', 'pre', 'blockquote',
  'ul', 'ol', 'li', 'hr', 'br',
  'a', 'span'
];

export const ALLOWED_ATTR = ['href', 'title', 'target', 'rel', 'class', 'id'];

export const FORBIDDEN_TAGS = [
  'script', 'iframe', 'object', 'embed', 'style',
  'form', 'input', 'button', 'svg', 'math'
];

export const FORBIDDEN_ATTR = [
  'onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur',
  'style', 'src'
];

const SAFE_PROTOCOLS = /^(https?:|mailto:|\/|#)/i;
const SUSPICIOUS_PROTOCOLS = /^(javascript:|data:|vbscript:)/i;

let isHookRegistered = false;

function ensureSanitizeHooks(): void {
  if (isHookRegistered) return;

  DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    if (node.tagName === 'A') {
      const href = node.getAttribute('href');
      if (href) {
        // Strip invisible characters, whitespaces and control codes
        const cleanHref = href.replace(/[\u0000-\u001F\u007F-\u009F\s]+/g, '').toLowerCase();

        if (SUSPICIOUS_PROTOCOLS.test(cleanHref) || !SAFE_PROTOCOLS.test(cleanHref)) {
          node.removeAttribute('href');
        } else if (/^https?:\/\//i.test(href.trim())) {
          node.setAttribute('target', '_blank');
          node.setAttribute('rel', 'noopener noreferrer');
        }
      }
    }
  });

  isHookRegistered = true;
}

/**
 * Sanitize an HTML string according to strict wiki safety rules.
 * Neutralizes scripts, iframes, event handlers, and suspicious URL protocols.
 *
 * @param rawHtml Raw HTML string
 * @returns Sanitized, safe HTML string
 */
export function sanitizeHtml(rawHtml: string): string {
  if (!rawHtml || typeof rawHtml !== 'string') {
    return '';
  }

  ensureSanitizeHooks();

  return DOMPurify.sanitize(rawHtml, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    FORBID_TAGS: FORBIDDEN_TAGS,
    FORBID_ATTR: FORBIDDEN_ATTR,
    ALLOW_DATA_ATTR: false,
    USE_PROFILES: { html: true }
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export interface MarkdownRenderOptions {
  withHeadingIds?: boolean;
}

/**
 * Converts a Markdown string into sanitized HTML.
 * Supports headings, bold, italic, strikethrough, lists, blockquotes,
 * code blocks, inline code, links and autolinks.
 *
 * @param markdown Raw markdown content
 * @param options Optional rendering configuration
 * @returns Sanitized HTML string safe for injection
 */
export function renderMarkdownToHtml(
  markdown: string,
  options?: MarkdownRenderOptions
): string {
  if (!markdown || typeof markdown !== 'string') {
    return '';
  }

  const codeBlocks: string[] = [];
  const inlineCodes: string[] = [];

  // 1. Extract and stash fenced code blocks
  let text = markdown.replace(/```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g, (_, _lang, code) => {
    const idx = codeBlocks.length;
    const escaped = escapeHtml(code.replace(/^\n+|\n+$/g, ''));
    codeBlocks.push(`<pre><code>${escaped}</code></pre>`);
    return `@@@CODEBLOCK${idx}@@@`;
  });

  // 2. Extract and stash inline code
  text = text.replace(/`([^`\n]+)`/g, (_, code) => {
    const idx = inlineCodes.length;
    inlineCodes.push(`<code>${escapeHtml(code)}</code>`);
    return `@@@INLINECODE${idx}@@@`;
  });

  // Normalize line endings
  text = text.replace(/\r\n/g, '\n');

  // Split into block elements by double line breaks
  const blocks = text.split(/\n\s*\n/);
  const parsedBlocks: string[] = [];

  for (const block of blocks) {
    const trimmedBlock = block.trim();
    if (!trimmedBlock) continue;

    // Check for code block placeholder
    if (/^@@@CODEBLOCK\d+@@@$/.test(trimmedBlock)) {
      parsedBlocks.push(trimmedBlock);
      continue;
    }

    // Headings: # H1 to ###### H6
    const headingMatch = trimmedBlock.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = headingMatch[2];
      const content = parseInline(headingText);
      if (options?.withHeadingIds) {
        const id = headingText
          .toLowerCase()
          .replace(/[^\p{L}\p{N}\s-]/gu, '')
          .trim()
          .replace(/\s+/g, '-');
        parsedBlocks.push(id ? `<h${level} id="${id}">${content}</h${level}>` : `<h${level}>${content}</h${level}>`);
      } else {
        parsedBlocks.push(`<h${level}>${content}</h${level}>`);
      }
      continue;
    }

    // Horizontal Rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmedBlock)) {
      parsedBlocks.push('<hr />');
      continue;
    }

    // Blockquote
    if (trimmedBlock.startsWith('>')) {
      const quoteLines = trimmedBlock
        .split('\n')
        .map(line => line.replace(/^>\s?/, ''))
        .join('\n');
      parsedBlocks.push(`<blockquote><p>${parseInline(quoteLines).replace(/\n/g, '<br />')}</p></blockquote>`);
      continue;
    }

    // Unordered List
    if (/^[-*]\s+/.test(trimmedBlock)) {
      const items = trimmedBlock
        .split('\n')
        .filter(line => /^[-*]\s+/.test(line))
        .map(line => `<li>${parseInline(line.replace(/^[-*]\s+/, ''))}</li>`)
        .join('');
      parsedBlocks.push(`<ul>${items}</ul>`);
      continue;
    }

    // Ordered List
    if (/^\d+\.\s+/.test(trimmedBlock)) {
      const items = trimmedBlock
        .split('\n')
        .filter(line => /^\d+\.\s+/.test(line))
        .map(line => `<li>${parseInline(line.replace(/^\d+\.\s+/, ''))}</li>`)
        .join('');
      parsedBlocks.push(`<ol>${items}</ol>`);
      continue;
    }

    // Regular paragraph
    parsedBlocks.push(`<p>${parseInline(trimmedBlock).replace(/\n/g, '<br />')}</p>`);
  }

  let finalHtml = parsedBlocks.join('\n');

  // Restore inline codes
  finalHtml = finalHtml.replace(/@@@INLINECODE(\d+)@@@/g, (_, idx) => {
    return inlineCodes[Number(idx)] || '';
  });

  // Restore code blocks
  finalHtml = finalHtml.replace(/@@@CODEBLOCK(\d+)@@@/g, (_, idx) => {
    return codeBlocks[Number(idx)] || '';
  });

  // Run through DOMPurify with strict rules and URL verification
  return sanitizeHtml(finalHtml);
}

/**
 * Parses inline formatting: bold, italic, strikethrough, markdown links, autolinks.
 */
function parseInline(str: string): string {
  let res = str;

  // Markdown links: [text](url)
  res = res.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label, url) => {
    return `<a href="${url.trim()}">${label}</a>`;
  });

  // Auto-link bare URLs (https?://...) not already preceded by href=" or >
  res = res.replace(/(^|[\s(])(https?:\/\/[^\s)<>]+)/g, '$1<a href="$2">$2</a>');

  // Bold: **text** or __text__
  res = res.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  res = res.replace(/__([^_]+)__/g, '<strong>$1</strong>');

  // Italic: *text* or _text_
  res = res.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  res = res.replace(/_([^_]+)_/g, '<em>$1</em>');

  // Strikethrough: ~~text~~
  res = res.replace(/~~([^~]+)~~/g, '<del>$1</del>');

  return res;
}

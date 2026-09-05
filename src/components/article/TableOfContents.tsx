import React, { useEffect, useState, useMemo } from 'react';
import { List, ChevronRight } from 'lucide-react';

export interface HeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface TableOfContentsProps {
  content?: string;
  headings?: HeadingItem[];
  activeId?: string;
  onHeadingClick?: (id: string) => void;
  className?: string;
}

/**
 * Normalizes heading text into a kebab-case anchor ID.
 */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

/**
 * Pure extraction function that parses H2 and H3 headings from markdown content.
 */
export function extractHeadings(markdown: string): HeadingItem[] {
  if (!markdown || typeof markdown !== 'string') return [];

  const lines = markdown.split(/\r?\n/);
  const headings: HeadingItem[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    const h2Match = trimmed.match(/^##\s+(.+)$/);
    if (h2Match) {
      const rawText = h2Match[1].replace(/[*_`]/g, '').trim();
      const id = slugifyHeading(rawText);
      if (id) headings.push({ id, text: rawText, level: 2 });
      continue;
    }

    const h3Match = trimmed.match(/^###\s+(.+)$/);
    if (h3Match) {
      const rawText = h3Match[1].replace(/[*_`]/g, '').trim();
      const id = slugifyHeading(rawText);
      if (id) headings.push({ id, text: rawText, level: 3 });
      continue;
    }
  }

  return headings;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  content,
  headings: explicitHeadings,
  activeId: controlledActiveId,
  onHeadingClick,
  className = '',
}) => {
  const items = useMemo(() => {
    if (explicitHeadings && explicitHeadings.length > 0) {
      return explicitHeadings;
    }
    return content ? extractHeadings(content) : [];
  }, [content, explicitHeadings]);

  const [currentActiveId, setCurrentActiveId] = useState<string>(
    controlledActiveId || (items[0]?.id ?? '')
  );

  useEffect(() => {
    if (controlledActiveId !== undefined) {
      setCurrentActiveId(controlledActiveId);
    }
  }, [controlledActiveId]);

  // Scrollspy: Observe heading elements in viewport
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible && visible.target.id) {
          setCurrentActiveId(visible.target.id);
        }
      },
      {
        rootMargin: '0px 0px -60% 0px',
        threshold: 0.1,
      }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) {
    return null;
  }

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setCurrentActiveId(id);

    if (onHeadingClick) {
      onHeadingClick(id);
    } else if (typeof document !== 'undefined') {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', `#${id}`);
      }
    }
  };

  return (
    <nav
      className={`table-of-contents ${className}`.trim()}
      aria-label="Table of contents"
      style={{
        background: 'rgba(5, 8, 17, 0.65)',
        border: '1px solid var(--border, rgba(255, 255, 255, 0.12))',
        borderRadius: '4px',
        padding: '1.25rem',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.85rem',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          color: 'var(--gold, #d4af37)',
          fontFamily: 'var(--font-hero, sans-serif)',
          marginBottom: '1rem',
          paddingBottom: '0.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <List size={16} />
        <span>Contents</span>
      </div>

      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {items.map((item) => {
          const isActive = currentActiveId === item.id;
          return (
            <li
              key={item.id}
              style={{
                marginBottom: '0.4rem',
                paddingLeft: item.level === 3 ? '1.25rem' : '0',
              }}
            >
              <a
                href={`#${item.id}`}
                data-testid={`toc-link-${item.id}`}
                data-active={isActive ? 'true' : 'false'}
                onClick={(e) => handleClick(e, item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: item.level === 3 ? '0.85rem' : '0.9rem',
                  color: isActive ? 'var(--gold-bright, #fef08a)' : 'var(--text-dim, #94a3b8)',
                  fontWeight: isActive ? 600 : 400,
                  textDecoration: 'none',
                  transition: 'color 0.15s ease',
                  lineHeight: 1.4,
                }}
              >
                {isActive && <ChevronRight size={12} style={{ color: 'var(--gold, #d4af37)', flexShrink: 0 }} />}
                <span>{item.text}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default TableOfContents;

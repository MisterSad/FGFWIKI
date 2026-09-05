import React from 'react';
import { renderMarkdownToHtml } from '../lib/markdown';

export interface MarkdownRendererProps {
  content: string;
  className?: string;
  style?: React.CSSProperties;
  as?: React.ElementType;
}

/**
 * Secure Markdown renderer component for wiki content, guides, and comments.
 * All markup is strictly sanitized using DOMPurify before DOM insertion.
 */
export default function MarkdownRenderer({
  content,
  className = '',
  style,
  as: Component = 'div'
}: MarkdownRendererProps) {
  if (!content || typeof content !== 'string') {
    return null;
  }

  const sanitizedHtml = renderMarkdownToHtml(content);

  return (
    <Component
      className={`markdown-content ${className}`.trim()}
      style={style}
      dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    />
  );
}

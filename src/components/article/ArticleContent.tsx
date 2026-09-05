import React, { useMemo } from 'react';
import { renderMarkdownToHtml } from '../../lib/markdown';

export interface ArticleContentProps {
  content: string;
  className?: string;
  withHeadingIds?: boolean;
}

export const ArticleContent: React.FC<ArticleContentProps> = ({
  content,
  className = '',
  withHeadingIds = true,
}) => {
  const sanitizedHtml = useMemo(() => {
    return renderMarkdownToHtml(content, { withHeadingIds });
  }, [content, withHeadingIds]);

  return (
    <article
      className={`article-content ${className}`.trim()}
      data-testid="article-content"
      style={{
        color: 'var(--text-main, #e2e8f0)',
        fontSize: '1.05rem',
        lineHeight: 1.75,
        wordBreak: 'break-word',
      }}
    >
      <div
        className="article-body"
        data-testid="article-sanitized-body"
        dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
      />
    </article>
  );
};

export default ArticleContent;

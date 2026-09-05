import React, { useState, useCallback } from 'react';
import type { Article, ArticleRevision } from '../types/article';
import { ArticleHeader } from './article/ArticleHeader';
import { TableOfContents } from './article/TableOfContents';
import { ArticleContent } from './article/ArticleContent';
import { ArticleRevisionsModal } from './article/ArticleRevisionsModal';

export interface ArticleViewerProps {
  article: Article;
  onBack?: () => void;
  onRevisionChange?: (revision: ArticleRevision) => void;
  className?: string;
}

/**
 * Lightweight Article Viewer container orchestrating header,
 * table of contents, sanitized markdown content, and revisions modal.
 */
export const ArticleViewer: React.FC<ArticleViewerProps> = ({
  article,
  onBack,
  onRevisionChange,
  className = '',
}) => {
  const [isRevisionsOpen, setIsRevisionsOpen] = useState(false);
  const [activeRevision, setActiveRevision] = useState<ArticleRevision | null>(null);

  const revisions = article.revisions || [];
  const currentContent = activeRevision?.content ?? article.content;

  const handleOpenRevisions = useCallback(() => {
    setIsRevisionsOpen(true);
  }, []);

  const handleCloseRevisions = useCallback(() => {
    setIsRevisionsOpen(false);
  }, []);

  const handleSelectRevision = useCallback(
    (revision: ArticleRevision) => {
      setActiveRevision(revision);
      setIsRevisionsOpen(false);
      onRevisionChange?.(revision);
    },
    [onRevisionChange]
  );

  return (
    <div
      className={`article-viewer-container container fade-in ${className}`.trim()}
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem 1rem 4rem',
      }}
    >
      <div
        className="glass-panel"
        style={{
          padding: 'clamp(1.5rem, 4vw, 3rem)',
          border: '1px solid var(--gold, #d4af37)',
          boxShadow: '0 0 50px rgba(0, 0, 0, 0.35)',
          borderRadius: '6px',
        }}
      >
        <ArticleHeader
          frontmatter={article}
          onBack={onBack}
          onShowRevisions={revisions.length > 0 ? handleOpenRevisions : undefined}
          revisionCount={revisions.length}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) 280px',
            gap: '2.5rem',
            alignItems: 'start',
          }}
          className="article-layout-grid"
        >
          <main style={{ minWidth: 0 }}>
            <ArticleContent content={currentContent} />
          </main>

          <aside
            style={{
              position: 'sticky',
              top: '2rem',
              maxHeight: 'calc(100vh - 4rem)',
              overflowY: 'auto',
            }}
            className="article-toc-sidebar"
          >
            <TableOfContents content={currentContent} />
          </aside>
        </div>
      </div>

      <ArticleRevisionsModal
        isOpen={isRevisionsOpen}
        onClose={handleCloseRevisions}
        revisions={revisions}
        currentRevisionNumber={activeRevision?.revisionNumber}
        onSelectRevision={handleSelectRevision}
      />
    </div>
  );
};

export default ArticleViewer;

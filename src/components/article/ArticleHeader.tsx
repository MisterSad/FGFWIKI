import React from 'react';
import { Calendar, Clock, User, Tag, ArrowLeft, History, FileText } from 'lucide-react';
import type { ArticleFrontmatter } from '../../types/article';

export interface ArticleHeaderProps {
  frontmatter: ArticleFrontmatter;
  onBack?: () => void;
  onShowRevisions?: () => void;
  revisionCount?: number;
  className?: string;
}

const formatDate = (isoString: string): string => {
  try {
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return isoString;
  }
};

export const ArticleHeader: React.FC<ArticleHeaderProps> = ({
  frontmatter,
  onBack,
  onShowRevisions,
  revisionCount,
  className = '',
}) => {
  const isDraft = Boolean(frontmatter.draft);

  return (
    <header
      className={`article-header ${className}`.trim()}
      style={{
        borderBottom: '1px solid var(--border, rgba(255, 255, 255, 0.1))',
        paddingBottom: '2rem',
        marginBottom: '2rem',
      }}
      aria-label="Article header"
    >
      {/* Back button & Action bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="label-text"
            aria-label="Retour"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'transparent',
              border: '1px solid var(--gold, #d4af37)',
              color: 'var(--gold-bright, #f3e5ab)',
              padding: '0.5rem 1rem',
              cursor: 'pointer',
              fontSize: '0.875rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
            }}
          >
            <ArrowLeft size={16} /> Back
          </button>
        ) : <span />}

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {/* Status Badge */}
          <span
            data-testid="status-badge"
            className="label-text"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '4px 10px',
              borderRadius: '3px',
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              background: isDraft ? 'rgba(234, 179, 8, 0.15)' : 'rgba(34, 197, 94, 0.15)',
              color: isDraft ? '#facc15' : '#4ade80',
              border: `1px solid ${isDraft ? '#eab308' : '#22c55e'}`,
            }}
          >
            <FileText size={12} />
            {isDraft ? 'Draft' : 'Published'}
          </span>

          {/* Revisions Button */}
          {onShowRevisions && (
            <button
              type="button"
              onClick={onShowRevisions}
              data-testid="revisions-button"
              className="label-text"
              aria-label="Voir l'historique des révisions"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border, rgba(255, 255, 255, 0.2))',
                color: 'var(--text-dim, #94a3b8)',
                padding: '4px 10px',
                borderRadius: '3px',
                cursor: 'pointer',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
              }}
            >
              <History size={14} />
              Revisions {typeof revisionCount === 'number' ? `(${revisionCount})` : ''}
            </button>
          )}
        </div>
      </div>

      {/* Category Badge */}
      <div style={{ marginBottom: '0.75rem' }}>
        <span
          data-testid="category-badge"
          className="label-text"
          style={{
            background: 'var(--bg-void, #050811)',
            color: 'var(--accent-teal, #2dd4bf)',
            border: '1px solid var(--accent-teal, #2dd4bf)',
            padding: '4px 12px',
            borderRadius: '2px',
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}
        >
          {frontmatter.category}
        </span>
      </div>

      {/* Title */}
      <h1
        data-testid="article-title"
        style={{
          fontFamily: 'var(--font-hero, sans-serif)',
          fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
          color: 'var(--gold-bright, #fef08a)',
          textTransform: 'uppercase',
          margin: '0.5rem 0 1rem',
          lineHeight: 1.2,
        }}
      >
        {frontmatter.title}
      </h1>

      {/* Description */}
      {frontmatter.description && (
        <p
          data-testid="article-description"
          style={{
            color: 'var(--text-dim, #cbd5e1)',
            fontSize: '1.1rem',
            lineHeight: 1.6,
            marginBottom: '1.5rem',
            maxWidth: '850px',
          }}
        >
          {frontmatter.description}
        </p>
      )}

      {/* Author & Dates metadata */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1.5rem',
          alignItems: 'center',
          color: 'var(--text-dim, #94a3b8)',
          fontSize: '0.9rem',
          fontFamily: 'var(--font-mono, monospace)',
          marginBottom: '1.25rem',
        }}
      >
        <span data-testid="article-author" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <User size={15} style={{ color: 'var(--gold, #d4af37)' }} />
          <span>{frontmatter.author}</span>
        </span>

        <span data-testid="article-created-at" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <Calendar size={15} style={{ color: 'var(--gold, #d4af37)' }} />
          <span>Created: {formatDate(frontmatter.createdAt)}</span>
        </span>

        {frontmatter.updatedAt && frontmatter.updatedAt !== frontmatter.createdAt && (
          <span data-testid="article-updated-at" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Clock size={15} style={{ color: 'var(--gold, #d4af37)' }} />
            <span>Updated: {formatDate(frontmatter.updatedAt)}</span>
          </span>
        )}
      </div>

      {/* Tags */}
      {frontmatter.tags && frontmatter.tags.length > 0 && (
        <div
          data-testid="article-tags"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}
          aria-label="Article tags"
        >
          <Tag size={14} style={{ color: 'var(--text-dim, #64748b)' }} />
          {frontmatter.tags.map((tag) => (
            <span
              key={tag}
              data-testid={`tag-${tag}`}
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: 'var(--text-main, #e2e8f0)',
                padding: '2px 8px',
                borderRadius: '3px',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-mono, monospace)',
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </header>
  );
};

export default ArticleHeader;

import React, { useEffect } from 'react';
import { X, History, User, Calendar, Check } from 'lucide-react';
import type { ArticleRevision, RevisionChangeType } from '../../types/article';

export interface ArticleRevisionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  revisions: ArticleRevision[];
  currentRevisionNumber?: number;
  onSelectRevision?: (revision: ArticleRevision) => void;
}

const CHANGE_TYPE_COLORS: Record<RevisionChangeType, { bg: string; color: string; border: string }> = {
  create: { bg: 'rgba(34, 197, 94, 0.15)', color: '#4ade80', border: '#22c55e' },
  update: { bg: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa', border: '#3b82f6' },
  minor_edit: { bg: 'rgba(148, 163, 184, 0.15)', color: '#cbd5e1', border: '#64748b' },
  rollback: { bg: 'rgba(234, 179, 8, 0.15)', color: '#facc15', border: '#eab308' },
  delete: { bg: 'rgba(239, 68, 68, 0.15)', color: '#f87171', border: '#ef4444' },
};

export const ArticleRevisionsModal: React.FC<ArticleRevisionsModalProps> = ({
  isOpen,
  onClose,
  revisions,
  currentRevisionNumber,
  onSelectRevision,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sorted = [...revisions].sort((a, b) => b.revisionNumber - a.revisionNumber);

  const formatDate = (isoString: string): string => {
    try {
      return new Date(isoString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div
      className="modal-overlay fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="revisions-modal-title"
      data-testid="revisions-modal"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(6px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div
        className="glass-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          background: 'var(--bg-card, #0b1120)',
          border: '1px solid var(--gold, #d4af37)',
          borderRadius: '6px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.6)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border, rgba(255, 255, 255, 0.12))' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <History size={20} style={{ color: 'var(--gold, #d4af37)' }} />
            <h2 id="revisions-modal-title" style={{ fontFamily: 'var(--font-hero, sans-serif)', fontSize: '1.25rem', color: 'var(--gold-bright, #fef08a)', textTransform: 'uppercase', margin: 0 }}>
              Revision History
            </h2>
            <span style={{ background: 'rgba(255, 255, 255, 0.08)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', color: 'var(--text-dim, #94a3b8)' }}>
              {sorted.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre d'historique"
            data-testid="close-revisions-modal"
            style={{ background: 'transparent', border: 'none', color: 'var(--text-dim, #94a3b8)', cursor: 'pointer', padding: '4px' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Revisions List */}
        <div style={{ padding: '1rem 1.5rem', overflowY: 'auto', flex: 1 }}>
          {sorted.length === 0 ? (
            <p style={{ color: 'var(--text-dim, #94a3b8)', textAlign: 'center', margin: '2rem 0' }}>
              No revisions recorded for this article.
            </p>
          ) : (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {sorted.map((rev) => {
                const isCurrent = currentRevisionNumber === rev.revisionNumber;
                const styleConfig = CHANGE_TYPE_COLORS[rev.changeType] || CHANGE_TYPE_COLORS.minor_edit;
                return (
                  <li
                    key={rev.id}
                    data-testid={`revision-item-${rev.revisionNumber}`}
                    style={{
                      background: isCurrent ? 'rgba(212, 175, 55, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                      border: `1px solid ${isCurrent ? 'var(--gold, #d4af37)' : 'rgba(255, 255, 255, 0.08)'}`,
                      borderRadius: '4px',
                      padding: '1rem',
                      marginBottom: '0.75rem',
                      cursor: onSelectRevision ? 'pointer' : 'default',
                    }}
                    onClick={() => onSelectRevision?.(rev)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <span style={{ fontFamily: 'var(--font-mono, monospace)', fontWeight: 700, color: 'var(--gold-bright, #fef08a)', fontSize: '0.95rem' }}>
                          #{rev.revisionNumber}
                        </span>
                        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', padding: '2px 6px', borderRadius: '2px', background: styleConfig.bg, color: styleConfig.color, border: `1px solid ${styleConfig.border}` }}>
                          {rev.changeType}
                        </span>
                        {isCurrent && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.7rem', padding: '2px 6px', borderRadius: '2px', background: 'rgba(212, 175, 55, 0.2)', color: 'var(--gold-bright, #fef08a)', border: '1px solid var(--gold, #d4af37)' }}>
                            <Check size={11} /> Current
                          </span>
                        )}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-dim, #94a3b8)', fontFamily: 'var(--font-mono, monospace)' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><User size={13} /> {rev.author}</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><Calendar size={13} /> {formatDate(rev.createdAt)}</span>
                      </div>
                    </div>
                    <p style={{ margin: '0.25rem 0 0.5rem', color: 'var(--text-main, #e2e8f0)', fontSize: '0.92rem', lineHeight: 1.4 }}>
                      {rev.summary}
                    </p>
                    {rev.diff && (
                      <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.8rem', fontFamily: 'var(--font-mono, monospace)' }}>
                        {typeof rev.diff.addedLines === 'number' && <span style={{ color: '#4ade80' }}>+{rev.diff.addedLines} lines</span>}
                        {typeof rev.diff.removedLines === 'number' && <span style={{ color: '#f87171' }}>-{rev.diff.removedLines} lines</span>}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArticleRevisionsModal;

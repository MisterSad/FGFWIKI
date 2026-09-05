import React, { useState, useEffect } from 'react';
import {
    Flame, MessageSquare, CheckCircle2, Trash2, X, Share2, Check
} from 'lucide-react';
import DemandTimeline from './DemandTimeline';
import TranslatableText from '../../common/TranslatableText';
import { getCategoryLabel } from '../../../lib/evolutions';
import {
    subscribeEvolutionComments,
    addEvolutionComment,
    deleteEvolutionComment
} from '../../../services/firebaseUtils';

export default function EvolutionDetailModal({
    thread,
    allThreads,
    currentUser,
    isAdmin,
    userProfile,
    onClose,
    onVote
}) {
    const [threadComments, setThreadComments] = useState([]);
    const [loadingComments, setLoadingComments] = useState(true);
    const [commentDraft, setCommentDraft] = useState('');
    const [postingComment, setPostingComment] = useState(false);
    const [copiedLink, setCopiedLink] = useState(false);

    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [onClose]);

    // Subscribe to comments of the displayed thread
    useEffect(() => {
        let isCurrent = true;
        const unsubscribe = subscribeEvolutionComments(thread.id, (commentsList) => {
            if (isCurrent) {
                setThreadComments(commentsList || []);
                setLoadingComments(false);
            }
        });
        return () => {
            isCurrent = false;
            unsubscribe();
        };
    }, [thread.id]);

    // Handle Comment Post
    const handlePostComment = async (e) => {
        e.preventDefault();
        const content = commentDraft.trim();
        if (!content || postingComment || !currentUser) return;

        const profileData = userProfile || {
            displayName: currentUser.displayName || 'Commander',
            serverNumber: 1
        };

        setPostingComment(true);
        try {
            await addEvolutionComment(thread.id, content, profileData, currentUser.uid, isAdmin);
            setCommentDraft('');
        } catch (err) {
            console.error("Comment post error:", err);
        }
        setPostingComment(false);
    };

    // Copy link to thread
    const handleShareLink = () => {
        const url = `${window.location.origin}/evolutions/${thread.id}`;
        navigator.clipboard.writeText(url);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
    };

    const hasVoted = currentUser && Array.isArray(thread.votes) && thread.votes.includes(currentUser.uid);

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 9998,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backdropFilter: 'blur(6px)',
            padding: '1rem',
            boxSizing: 'border-box'
        }}>
            <div
                className="glass-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="evolution-detail-title"
                style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '820px',
                    padding: 'clamp(1.25rem, 5vw, 2.25rem)',
                    border: '1px solid var(--gold)',
                    boxShadow: '0 0 60px rgba(0, 0, 0, 0.7)',
                    maxHeight: 'calc(100dvh - 2rem)',
                    overflowY: 'auto',
                    boxSizing: 'border-box'
                }}>
                {/* Close button */}
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close thread details"
                    style={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-dim)',
                        cursor: 'pointer'
                    }}
                >
                    <X size={22} />
                </button>

                {/* Top Badges & Share */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    flexWrap: 'wrap',
                    gap: '0.5rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{
                            fontSize: '0.75rem',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            background: 'rgba(255,255,255,0.08)',
                            color: 'var(--text-primary)',
                            fontFamily: 'var(--font-mono)',
                            border: '1px solid var(--border)'
                        }}>
                            {getCategoryLabel(thread.category)}
                        </span>
                        {thread.status === 'pending' && (
                            <span style={{
                                fontSize: '0.75rem',
                                padding: '2px 8px',
                                borderRadius: '4px',
                                background: 'rgba(234, 179, 8, 0.15)',
                                color: '#eab308',
                                border: '1px solid #eab308'
                            }}>
                                Pending Review
                            </span>
                        )}
                        {thread.status === 'implemented' && (
                            <span style={{
                                fontSize: '0.75rem',
                                padding: '2px 8px',
                                borderRadius: '4px',
                                background: 'rgba(74, 222, 128, 0.15)',
                                color: '#4ade80',
                                border: '1px solid #4ade80',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '3px'
                            }}>
                                <CheckCircle2 size={12} />
                                Implemented in-game 🎉
                            </span>
                        )}
                    </div>

                    <button
                        onClick={handleShareLink}
                        style={{
                            background: 'transparent',
                            border: '1px solid var(--border)',
                            color: copiedLink ? '#4ade80' : 'var(--text-dim)',
                            padding: '4px 10px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '0.78rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                        }}
                    >
                        {copiedLink ? <Check size={13} /> : <Share2 size={13} />}
                        {copiedLink ? 'Link Copied!' : 'Share'}
                    </button>
                </div>

                {/* Thread Title */}
                <h2 id="evolution-detail-title" style={{
                    color: 'var(--text-primary)',
                    margin: '0 0 0.75rem',
                    fontSize: '1.35rem',
                    lineHeight: '1.35'
                }}>
                    {thread.title}
                </h2>

                {/* Author metadata */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    color: 'var(--text-dim)',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-mono)',
                    marginBottom: '1.25rem',
                    paddingBottom: '0.75rem',
                    borderBottom: '1px solid var(--border)'
                }}>
                    <span>Proposed by: <strong>{thread.displayName || 'Commander'}</strong> (Server {thread.serverNumber || 1})</span>
                </div>

                {/* Description Body */}
                <div style={{ marginBottom: '1.5rem' }}>
                    <TranslatableText
                        text={thread.description}
                        markdown={true}
                        as="div"
                        style={{
                            color: 'var(--text-primary)',
                            fontSize: '0.95rem',
                            lineHeight: '1.65',
                            whiteSpace: 'pre-wrap',
                            background: 'rgba(0,0,0,0.25)',
                            padding: '1.1rem',
                            borderRadius: '8px',
                            border: '1px solid rgba(255,255,255,0.05)'
                        }}
                    />
                </div>

                {/* Large Interactive Demand Timeline */}
                <div style={{
                    padding: '1.1rem',
                    background: 'rgba(255,255,255,0.02)',
                    borderRadius: '10px',
                    border: '1px solid var(--border)',
                    marginBottom: '1.75rem'
                }}>
                    <h4 style={{ margin: '0 0 0.4rem', color: 'var(--gold-bright)', fontSize: '0.9rem' }}>
                        Dynamic Demand & Priority Timeline
                    </h4>
                    <DemandTimeline thread={thread} allThreads={allThreads} isCompact={false} />

                    <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'center' }}>
                        <button
                            onClick={(e) => onVote(e, thread)}
                            style={{
                                padding: '0.65rem 1.75rem',
                                background: hasVoted
                                    ? 'linear-gradient(135deg, #ef4444, #f97316)'
                                    : 'rgba(255,255,255,0.08)',
                                color: '#fff',
                                border: '1px solid',
                                borderColor: hasVoted ? '#ef4444' : 'var(--border)',
                                borderRadius: '8px',
                                fontWeight: 'bold',
                                fontSize: '0.9rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                boxShadow: hasVoted ? '0 0 15px rgba(239,68,68,0.4)' : 'none'
                            }}
                        >
                            <Flame size={18} />
                            {hasVoted ? 'Voted (+1)' : 'I Support this Feature'}
                        </button>
                    </div>
                </div>

                {/* Comments & Discussions Section */}
                <div style={{ marginTop: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        <MessageSquare size={18} color="var(--gold)" />
                        <h3 style={{ margin: 0, color: 'var(--gold)', fontSize: '1.1rem' }}>
                            Discussions & Comments ({threadComments.length})
                        </h3>
                    </div>

                    {/* Comment Input */}
                    {currentUser ? (
                        <form onSubmit={handlePostComment} style={{ marginBottom: '1.5rem' }}>
                            <textarea
                                rows={3}
                                value={commentDraft}
                                onChange={(e) => setCommentDraft(e.target.value)}
                                placeholder="Write a constructive comment or additional feedback (in English)..."
                                style={{
                                    width: '100%',
                                    padding: '0.7rem 0.9rem',
                                    background: 'var(--bg-void)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px',
                                    color: '#fff',
                                    fontSize: '0.9rem',
                                    lineHeight: '1.5',
                                    outline: 'none',
                                    boxSizing: 'border-box',
                                    resize: 'vertical',
                                    marginBottom: '0.4rem'
                                }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <button
                                    type="submit"
                                    disabled={postingComment || !commentDraft.trim()}
                                    style={{
                                        padding: '0.45rem 1.1rem',
                                        background: 'var(--gold)',
                                        color: '#000',
                                        border: 'none',
                                        borderRadius: '6px',
                                        fontWeight: 'bold',
                                        fontSize: '0.82rem',
                                        cursor: postingComment || !commentDraft.trim() ? 'not-allowed' : 'pointer',
                                        opacity: postingComment || !commentDraft.trim() ? 0.6 : 1
                                    }}
                                >
                                    {postingComment ? 'Posting...' : 'Post Comment'}
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div style={{
                            padding: '0.85rem',
                            background: 'rgba(255,255,255,0.03)',
                            borderRadius: '8px',
                            border: '1px solid var(--border)',
                            textAlign: 'center',
                            color: 'var(--text-dim)',
                            marginBottom: '1.25rem',
                            fontSize: '0.85rem'
                        }}>
                            Please sign in to join the discussion and post comments.
                        </div>
                    )}

                    {/* Comments List */}
                    {loadingComments ? (
                        <div style={{ color: 'var(--text-dim)', fontStyle: 'italic', textAlign: 'center' }}>
                            Loading discussion comments...
                        </div>
                    ) : threadComments.length === 0 ? (
                        <div style={{ color: 'var(--text-dim)', fontStyle: 'italic', textAlign: 'center', padding: '1.25rem 0' }}>
                            No comments yet. Be the first to share your thoughts!
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                            {threadComments.map((comm) => {
                                const isCommAuthor = currentUser && comm.authorUid === currentUser.uid;
                                const isCommAdmin = Boolean(comm.isAdmin);

                                return (
                                    <div
                                        key={comm.id}
                                        style={{
                                            padding: '0.75rem 0.9rem',
                                            background: isCommAdmin ? 'linear-gradient(135deg, rgba(201,168,76,0.1), rgba(0,0,0,0.3))' : 'rgba(255,255,255,0.03)',
                                            borderRadius: '8px',
                                            border: isCommAdmin ? '1px solid var(--gold)' : '1px solid var(--border)'
                                        }}
                                    >
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            marginBottom: '0.3rem',
                                            fontSize: '0.78rem'
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                                <strong style={{ color: isCommAdmin ? 'var(--gold-bright)' : 'var(--text-primary)' }}>
                                                    {comm.displayName || 'Commander'}
                                                </strong>
                                                <span style={{ color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
                                                    (S{comm.serverNumber || 1})
                                                </span>
                                                {isCommAdmin && (
                                                    <span style={{
                                                        background: 'var(--gold)',
                                                        color: '#000',
                                                        fontSize: '0.62rem',
                                                        fontWeight: 'bold',
                                                        padding: '1px 5px',
                                                        borderRadius: '3px'
                                                    }}>
                                                        ADMIN FGF WIKI
                                                    </span>
                                                )}
                                            </div>

                                            {(isCommAuthor || isAdmin) && (
                                                <button
                                                    onClick={async () => {
                                                        if (!window.confirm('Delete this comment permanently?')) return;
                                                        try {
                                                            await deleteEvolutionComment(thread.id, comm.id);
                                                        } catch (err) {
                                                            console.error("Error deleting comment:", err);
                                                        }
                                                    }}
                                                    style={{
                                                        background: 'transparent',
                                                        border: 'none',
                                                        color: 'var(--text-dim)',
                                                        cursor: 'pointer',
                                                        padding: '2px'
                                                    }}
                                                    title="Delete Comment"
                                                >
                                                    <Trash2 size={12} />
                                                </button>
                                            )}
                                        </div>
                                        <TranslatableText
                                            text={comm.content}
                                            markdown={true}
                                            as="div"
                                            style={{
                                                margin: 0,
                                                color: 'var(--text-primary)',
                                                fontSize: '0.88rem',
                                                lineHeight: '1.45',
                                                whiteSpace: 'pre-wrap'
                                            }}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

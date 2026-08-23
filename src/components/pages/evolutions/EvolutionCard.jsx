import React from 'react';
import {
    Flame, MessageSquare, CheckCircle2, Clock, Trash2, ChevronRight
} from 'lucide-react';
import DemandTimeline from './DemandTimeline';
import { getCategoryLabel } from '../../../lib/evolutions';

export default function EvolutionCard({
    thread,
    allThreads,
    currentUser,
    isAdmin,
    onSelect,
    onVote,
    onStatusChange,
    onDeleteThread
}) {
    const hasVoted = currentUser && Array.isArray(thread.votes) && thread.votes.includes(currentUser.uid);
    const isPending = thread.status === 'pending';
    const isImplemented = thread.status === 'implemented';

    return (
        <div
            onClick={() => onSelect(thread)}
            className="glass-panel"
            style={{
                padding: '1.1rem 1.25rem',
                borderRadius: '12px',
                border: isPending ? '1px dashed #eab308' : isImplemented ? '1px solid rgba(74, 222, 128, 0.4)' : '1px solid var(--border)',
                background: isPending ? 'linear-gradient(135deg, rgba(234, 179, 8, 0.05), var(--bg-elevated))' : 'var(--bg-elevated)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                position: 'relative'
            }}
        >
            {/* Header Info: Category, Status, Author */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.5rem'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {/* Category Badge */}
                    <span style={{
                        fontSize: '0.72rem',
                        padding: '2px 7px',
                        borderRadius: '4px',
                        background: 'rgba(255,255,255,0.06)',
                        color: 'var(--text-primary)',
                        fontFamily: 'var(--font-mono)',
                        border: '1px solid var(--border)'
                    }}>
                        {getCategoryLabel(thread.category)}
                    </span>

                    {/* Status Badges */}
                    {isPending && (
                        <span style={{
                            fontSize: '0.72rem',
                            padding: '2px 7px',
                            borderRadius: '4px',
                            background: 'rgba(234, 179, 8, 0.15)',
                            color: '#eab308',
                            border: '1px solid #eab308',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '3px'
                        }}>
                            <Clock size={11} />
                            Pending Review
                        </span>
                    )}
                    {isImplemented && (
                        <span style={{
                            fontSize: '0.72rem',
                            padding: '2px 7px',
                            borderRadius: '4px',
                            background: 'rgba(74, 222, 128, 0.15)',
                            color: '#4ade80',
                            border: '1px solid #4ade80',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '3px'
                        }}>
                            <CheckCircle2 size={11} />
                            Implemented in-game 🎉
                        </span>
                    )}
                </div>

                {/* Author & Server */}
                <div style={{ color: 'var(--text-dim)', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>
                    {thread.displayName || 'Commander'} (S{thread.serverNumber || 1})
                </div>
            </div>

            {/* Body Row: Upvote Button + Title & Snippet */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
            }}>
                {/* Upvote Button on Left */}
                <button
                    onClick={(e) => onVote(e, thread)}
                    style={{
                        padding: '0.5rem 0.75rem',
                        background: hasVoted ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.25), rgba(249, 115, 22, 0.25))' : 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid',
                        borderColor: hasVoted ? '#ef4444' : 'var(--border)',
                        color: hasVoted ? '#ef4444' : 'var(--text-primary)',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minWidth: '50px',
                        gap: '2px',
                        transition: 'all 0.2s ease',
                        flexShrink: 0
                    }}
                    title={hasVoted ? 'You upvoted this proposal' : 'Upvote this proposal'}
                >
                    <Flame size={17} fill={hasVoted ? '#ef4444' : 'none'} />
                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>
                        {thread.votesCount || 0}
                    </span>
                </button>

                {/* Content Title & Snippet */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{
                        margin: '0 0 0.35rem',
                        fontSize: '1.08rem',
                        color: 'var(--text-primary)',
                        lineHeight: '1.35'
                    }}>
                        {thread.title}
                    </h3>
                    <p style={{
                        margin: 0,
                        color: 'var(--text-dim)',
                        fontSize: '0.85rem',
                        lineHeight: '1.45',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }}>
                        {thread.description}
                    </p>
                </div>
            </div>

            {/* Dynamic Demand Timeline (Frise de Demande Évolutive) */}
            <DemandTimeline thread={thread} allThreads={allThreads} isCompact={true} />

            {/* Bottom Info Row */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '0.35rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.04)',
                fontSize: '0.78rem',
                color: 'var(--text-dim)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MessageSquare size={13} />
                        {thread.commentCount || 0} comments
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '2px', color: 'var(--gold)' }}>
                        Join Discussion <ChevronRight size={13} />
                    </span>
                </div>

                {/* Admin Controls on Card */}
                {isAdmin && (
                    <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                        {isPending && (
                            <button
                                onClick={(e) => onStatusChange(e, thread.id, 'approved')}
                                style={{
                                    padding: '2px 7px',
                                    background: '#22c55e',
                                    color: '#000',
                                    border: 'none',
                                    borderRadius: '4px',
                                    fontSize: '0.72rem',
                                    fontWeight: 'bold',
                                    cursor: 'pointer'
                                }}
                            >
                                Approve
                            </button>
                        )}
                        {thread.status === 'implemented' ? (
                            <button
                                onClick={(e) => onStatusChange(e, thread.id, 'approved')}
                                style={{
                                    padding: '2px 7px',
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    color: 'var(--text-dim)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '4px',
                                    fontSize: '0.72rem',
                                    cursor: 'pointer'
                                }}
                            >
                                Revert to Approved
                            </button>
                        ) : (
                            <button
                                onClick={(e) => onStatusChange(e, thread.id, 'implemented')}
                                style={{
                                    padding: '2px 7px',
                                    background: 'rgba(74, 222, 128, 0.2)',
                                    color: '#4ade80',
                                    border: '1px solid #4ade80',
                                    borderRadius: '4px',
                                    fontSize: '0.72rem',
                                    cursor: 'pointer'
                                }}
                            >
                                Mark Implemented 🎉
                            </button>
                        )}
                        <button
                            onClick={(e) => onDeleteThread(e, thread.id)}
                            style={{
                                padding: '2px 5px',
                                background: 'transparent',
                                color: '#f43f5e',
                                border: 'none',
                                cursor: 'pointer'
                            }}
                            title="Delete Thread"
                        >
                            <Trash2 size={13} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

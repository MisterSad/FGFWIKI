import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams } from 'react-router';
import {
    Flame, Search, Plus, Lightbulb,
    ArrowUpDown, ShieldCheck, X, Layers, CheckCircle, Download
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
    subscribeEvolutionThreads,
    toggleVoteEvolution,
    updateEvolutionStatus,
    deleteEvolutionThread,
    fetchEvolutionComments
} from '../../services/firebaseUtils';
import ProfileSetupModal from '../modals/ProfileSetupModal';
import { CATEGORIES } from '../../data/evolutionCategories';
import { isAdminEmail } from '../../lib/constants.js';
import {
    calculateCommunityScore,
    getDynamicDemandTier
} from '../../lib/evolutions';
import EvolutionCard from './evolutions/EvolutionCard';
import CreateEvolutionModal from './evolutions/CreateEvolutionModal';
import EvolutionDetailModal from './evolutions/EvolutionDetailModal';

export default function GameEvolutions() {
    const { threadId: routeThreadId } = useParams();
    const { currentUser, userProfile, saveProfile, signInWithGoogle } = useAuth();

    // Admin detection: strictly authenticated admin email.
    // Cosmetic only — moderation writes are re-validated by firestore.rules.
    const isAdmin = useMemo(
        () => isAdminEmail(currentUser?.email),
        [currentUser]
    );

    const [threads, setThreads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedTier, setSelectedTier] = useState('all');
    const [selectedStatus] = useState('all');
    const [sortBy, setSortBy] = useState('votes'); // 'votes' | 'newest' | 'comments' | 'status'
    const [adminViewQueue, setAdminViewQueue] = useState(false);

    // Modals & Selected Thread
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [isProfileSetupOpen, setIsProfileSetupOpen] = useState(false);
    const [selectedThreadId, setSelectedThreadId] = useState(routeThreadId || null);
    const [isExportingPDF, setIsExportingPDF] = useState(false);
    const [exportProgress, setExportProgress] = useState({ current: 0, total: 0 });

    // Derived active thread
    const selectedThread = useMemo(() => {
        const targetId = selectedThreadId || routeThreadId;
        if (!targetId || threads.length === 0) return null;
        return threads.find(t => t.id === targetId) || null;
    }, [selectedThreadId, routeThreadId, threads]);

    const closeCreateModal = useCallback(() => setIsCreateOpen(false), []);

    const openThread = useCallback((threadOrId) => {
        if (!threadOrId) {
            setSelectedThreadId(null);
        } else if (typeof threadOrId === 'string') {
            setSelectedThreadId(threadOrId);
        } else {
            setSelectedThreadId(threadOrId.id);
        }
    }, []);

    const closeThread = useCallback(() => setSelectedThreadId(null), []);

    // 1. Subscribe to threads
    useEffect(() => {
        let active = true;
        const unsubscribe = subscribeEvolutionThreads((data) => {
            if (!active) return;
            setThreads(data || []);
            setLoading(false);
        });
        return () => {
            active = false;
            unsubscribe();
        };
    }, []);

    // Statistics counts calculated dynamically
    const stats = useMemo(() => {
        const publicThreads = threads.filter(t => t.status !== 'pending' && t.status !== 'rejected');
        const implementedCount = publicThreads.filter(t => t.status === 'implemented').length;

        // Count threads in top dynamic demand tiers
        const topRequested = publicThreads.filter(t => {
            const tier = getDynamicDemandTier(t, publicThreads);
            return tier.id === 'critical' || tier.id === 'high';
        }).length;

        return {
            total: publicThreads.length,
            implemented: implementedCount,
            topRequested
        };
    }, [threads]);

    // Filter threads based on search, category, dynamic tier, status, and admin queue
    const filteredThreads = useMemo(() => {
        const publicPool = threads.filter(t => t.status !== 'pending' && t.status !== 'rejected');

        return threads.filter(thread => {
            // Admin moderation queue filter
            if (adminViewQueue) {
                if (thread.status !== 'pending') return false;
            } else {
                // Public list: show approved, in_progress, implemented, and current user's own pending threads
                const isAuthor = currentUser && thread.authorUid === currentUser.uid;
                if (thread.status === 'pending' && !isAuthor && !isAdmin) {
                    return false;
                }
            }

            // Status filter
            if (selectedStatus !== 'all' && thread.status !== selectedStatus) {
                return false;
            }

            // Category filter
            if (selectedCategory !== 'all' && thread.category !== selectedCategory) {
                return false;
            }

            // Dynamic Tier filter
            if (selectedTier !== 'all') {
                const tier = getDynamicDemandTier(thread, publicPool);
                if (tier.id !== selectedTier) return false;
            }

            // Keyword search (title + description + author)
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase().trim();
                const matchTitle = (thread.title || '').toLowerCase().includes(q);
                const matchDesc = (thread.description || '').toLowerCase().includes(q);
                const matchAuthor = (thread.displayName || '').toLowerCase().includes(q);
                if (!matchTitle && !matchDesc && !matchAuthor) return false;
            }

            return true;
        });
    }, [threads, adminViewQueue, selectedStatus, selectedCategory, selectedTier, searchQuery, currentUser, isAdmin]);

    // Sort threads
    const sortedThreads = useMemo(() => {
        return [...filteredThreads].sort((a, b) => {
            if (sortBy === 'votes') {
                const scoreB = calculateCommunityScore(b.votesCount, b.commentCount);
                const scoreA = calculateCommunityScore(a.votesCount, a.commentCount);
                const diff = scoreB - scoreA;
                if (diff !== 0) return diff;
                return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
            }
            if (sortBy === 'newest') {
                return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
            }
            if (sortBy === 'comments') {
                return (b.commentCount || 0) - (a.commentCount || 0);
            }
            return 0;
        });
    }, [filteredThreads, sortBy]);

    // Count pending submissions for admin badge
    const pendingCount = useMemo(() => {
        return threads.filter(t => t.status === 'pending').length;
    }, [threads]);

    // Handle vote click
    const handleVote = useCallback(async (e, thread) => {
        e.stopPropagation();
        if (!currentUser) {
            window.alert('Please sign in to vote for this evolution proposal.');
            return;
        }
        try {
            await toggleVoteEvolution(thread.id, currentUser.uid);
        } catch (err) {
            console.error("Vote failed:", err);
        }
    }, [currentUser]);

    // Handle Admin Status Update (live subscription refreshes the UI)
    const handleStatusChange = useCallback(async (e, threadId, newStatus) => {
        e.stopPropagation();
        try {
            await updateEvolutionStatus(threadId, newStatus);
        } catch (err) {
            console.error("Admin status update failed:", err);
        }
    }, []);

    // Handle Delete Thread
    const handleDeleteThread = useCallback(async (e, threadId) => {
        e.stopPropagation();
        if (!window.confirm('Are you sure you want to permanently delete this evolution thread?')) return;
        try {
            await deleteEvolutionThread(threadId);
            setSelectedThreadId((current) => (current === threadId ? null : current));
        } catch (err) {
            console.error("Delete failed:", err);
        }
    }, []);

    const handleExportPDF = async () => {
        if (isExportingPDF || threads.length === 0) return;
        setIsExportingPDF(true);
        setExportProgress({ current: 1, total: threads.length });
        try {
            // jsPDF is ~140 kB gzipped and only ever used by admins, so it is pulled
            // in on demand instead of shipping inside the /evolutions route chunk.
            const { exportEvolutionsToPDF } = await import('../../lib/pdfExport');
            const targetThreads = sortedThreads.length > 0 ? sortedThreads : threads;
            await exportEvolutionsToPDF(
                targetThreads,
                (threadId) => fetchEvolutionComments(threadId),
                (current, total) => setExportProgress({ current, total })
            );
        } catch (error) {
            console.error('Error exporting PDF:', error);
            alert('Failed to generate PDF report: ' + (error.message || 'Unknown error'));
        } finally {
            setIsExportingPDF(false);
        }
    };

    const resetFilters = () => {
        setSearchQuery('');
        setSelectedCategory('all');
        setSelectedTier('all');
        setAdminViewQueue(false);
    };

    return (
        <div className="container" style={{ maxWidth: '1050px', margin: '0 auto', padding: '1.5rem 1rem 6rem' }}>

            <div style={{
                textAlign: 'center',
                marginBottom: '2rem',
                position: 'relative'
            }}>
                <h1 className="guide-title text-gradient" style={{ margin: '0 0 0.75rem', fontSize: 'clamp(1.8rem, 5vw, 2.6rem)' }}>
                    GAME EVOLUTIONS
                </h1>

                {/* Subtitle / Monthly Extraction Notice */}
                <div style={{
                    maxWidth: '820px',
                    margin: '0 auto 1.5rem',
                    padding: '1rem 1.25rem',
                    background: 'linear-gradient(135deg, rgba(201, 168, 76, 0.08), rgba(0, 0, 0, 0.3))',
                    border: '1px solid rgba(201, 168, 76, 0.25)',
                    borderRadius: '10px',
                    color: 'var(--text-primary)',
                    fontSize: '0.92rem',
                    lineHeight: '1.6'
                }}>
                    Community feedback & feature request hub for Foundation: Galactic Frontier. Propose ideas and vote on the priority timeline: a monthly digest of top community requests is sent directly to the Content Creator relations team to be forwarded to the game developers.
                </div>

                {/* Quick Statistics Row */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '1.25rem',
                    flexWrap: 'wrap',
                    marginBottom: '1.5rem',
                    fontSize: '0.82rem',
                    fontFamily: 'var(--font-mono)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-dim)' }}>
                        <Layers size={14} color="var(--gold)" />
                        <span><strong>{stats.total}</strong> suggestions</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#ef4444' }}>
                        <Flame size={14} />
                        <span><strong>{stats.topRequested}</strong> high demand</span>
                    </div>
                    {stats.implemented > 0 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#4ade80' }}>
                            <CheckCircle size={14} />
                            <span><strong>{stats.implemented}</strong> implemented in-game 🎉</span>
                        </div>
                    )}
                </div>

                {/* Single Primary Action Button */}
                <div>
                    <button
                        onClick={() => setIsCreateOpen(true)}
                        style={{
                            padding: '0.75rem 1.75rem',
                            background: 'linear-gradient(135deg, var(--gold), #b38b2d)',
                            color: '#000',
                            fontWeight: 'bold',
                            fontSize: '0.95rem',
                            borderRadius: '8px',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            boxShadow: '0 4px 18px rgba(201, 168, 76, 0.25)',
                            fontFamily: 'var(--font-hero)',
                            letterSpacing: '1px'
                        }}
                    >
                        <Plus size={18} />
                        Propose an Evolution
                    </button>
                </div>
            </div>

            {/* ========================================== */}
            {/* UNIFIED CONTROLS & FILTER BAR              */}
            {/* ========================================== */}
            <div className="glass-panel" style={{
                padding: '1.25rem',
                borderRadius: '12px',
                border: '1px solid var(--border)',
                marginBottom: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem'
            }}>
                {/* Search & Sort Row */}
                <div style={{
                    display: 'flex',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
                    {/* Live Search Input */}
                    <div style={{
                        position: 'relative',
                        flex: '1 1 280px',
                        minWidth: '220px'
                    }}>
                        <Search
                            size={16}
                            style={{
                                position: 'absolute',
                                left: '12px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: 'var(--text-dim)'
                            }}
                        />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search evolutions, keywords, problems or ideas..."
                            style={{
                                width: '100%',
                                padding: '0.65rem 2.2rem 0.65rem 2.4rem',
                                background: 'var(--bg-void)',
                                border: '1px solid var(--border)',
                                borderRadius: '8px',
                                color: '#fff',
                                fontSize: '0.9rem',
                                outline: 'none',
                                boxSizing: 'border-box'
                            }}
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                style={{
                                    position: 'absolute',
                                    right: '10px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--text-dim)',
                                    cursor: 'pointer'
                                }}
                            >
                                <X size={15} />
                            </button>
                        )}
                    </div>

                    {/* Sort Selector: Dynamic Score (default), Newest, Comments */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                        <span style={{ color: 'var(--text-dim)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <ArrowUpDown size={13} />
                            Sort by:
                        </span>
                        <div style={{
                            display: 'flex',
                            background: 'var(--bg-void)',
                            border: '1px solid var(--border)',
                            borderRadius: '8px',
                            padding: '2px',
                            overflow: 'hidden'
                        }}>
                            {[
                                { id: 'votes', label: '🔥 Top Priority' },
                                { id: 'newest', label: '🆕 Newest' },
                                { id: 'comments', label: '💬 Most Discussed' },
                            ].map(sOption => (
                                <button
                                    key={sOption.id}
                                    onClick={() => setSortBy(sOption.id)}
                                    style={{
                                        padding: '5px 10px',
                                        background: sortBy === sOption.id ? 'var(--gold)' : 'transparent',
                                        color: sortBy === sOption.id ? '#000' : 'var(--text-dim)',
                                        border: 'none',
                                        borderRadius: '6px',
                                        fontSize: '0.78rem',
                                        fontWeight: sortBy === sOption.id ? 'bold' : 'normal',
                                        cursor: 'pointer',
                                        transition: 'all 0.15s ease'
                                    }}
                                >
                                    {sOption.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Admin Moderation Queue Switch */}
                    {isAdmin && (
                        <button
                            onClick={() => setAdminViewQueue(!adminViewQueue)}
                            style={{
                                padding: '5px 12px',
                                background: adminViewQueue ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255,255,255,0.05)',
                                color: adminViewQueue ? '#ef4444' : 'var(--text-dim)',
                                border: '1px solid',
                                borderColor: adminViewQueue ? '#ef4444' : 'var(--border)',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontSize: '0.8rem',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}
                        >
                            <ShieldCheck size={14} color={adminViewQueue ? '#ef4444' : 'var(--text-dim)'} />
                            <span>Admin Queue</span>
                            {pendingCount > 0 && (
                                <span style={{
                                    background: '#ef4444',
                                    color: '#fff',
                                    fontSize: '0.7rem',
                                    padding: '1px 5px',
                                    borderRadius: '8px'
                                }}>
                                    {pendingCount}
                                </span>
                            )}
                        </button>
                    )}

                    {/* Admin PDF Export Button */}
                    {isAdmin && (
                        <button
                            onClick={handleExportPDF}
                            disabled={isExportingPDF || threads.length === 0}
                            style={{
                                padding: '5px 12px',
                                background: isExportingPDF ? 'rgba(201, 168, 76, 0.25)' : 'rgba(201, 168, 76, 0.1)',
                                color: 'var(--gold, #C9A84C)',
                                border: '1px solid var(--gold, #C9A84C)',
                                borderRadius: '8px',
                                cursor: isExportingPDF ? 'wait' : 'pointer',
                                fontSize: '0.8rem',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                transition: 'all 0.15s ease'
                            }}
                            title="Export Executive PDF Report in English (Landscape A4)"
                            aria-label="Export Executive PDF Report in English"
                        >
                            <Download size={14} className={isExportingPDF ? 'spin' : ''} />
                            <span>
                                {isExportingPDF
                                    ? `Exporting (${exportProgress.current}/${exportProgress.total})...`
                                    : 'Export PDF (EN)'}
                            </span>
                        </button>
                    )}
                </div>

                {/* Categories Filter Row */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    flexWrap: 'wrap',
                    paddingTop: '0.5rem',
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)'
                }}>
                    <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '2px', scrollbarWidth: 'none' }}>
                        {CATEGORIES.map(cat => {
                            const isSelected = selectedCategory === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    style={{
                                        padding: '4px 10px',
                                        background: isSelected ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.03)',
                                        border: '1px solid',
                                        borderColor: isSelected ? 'var(--gold)' : 'var(--border)',
                                        color: isSelected ? 'var(--gold-bright)' : 'var(--text-dim)',
                                        borderRadius: '16px',
                                        fontSize: '0.76rem',
                                        cursor: 'pointer',
                                        whiteSpace: 'nowrap',
                                        transition: 'all 0.15s ease'
                                    }}
                                >
                                    {cat.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Dynamic Demand Tier Filter */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    flexWrap: 'wrap',
                    fontSize: '0.76rem'
                }}>
                    <span style={{ color: 'var(--text-dim)', fontSize: '0.72rem', marginRight: '4px' }}>
                        Demand Tier:
                    </span>
                    <button
                        onClick={() => setSelectedTier('all')}
                        style={{
                            padding: '2px 8px',
                            background: selectedTier === 'all' ? 'var(--text-primary)' : 'transparent',
                            color: selectedTier === 'all' ? '#000' : 'var(--text-dim)',
                            border: '1px solid var(--border)',
                            borderRadius: '10px',
                            fontSize: '0.72rem',
                            cursor: 'pointer'
                        }}
                    >
                        All Tiers
                    </button>
                    {[
                        { id: 'critical', color: '#ef4444', label: '🔥 Top Demand' },
                        { id: 'high', color: '#eab308', label: '⭐ High Priority' },
                        { id: 'moderate', color: '#06b6d4', label: '⚡ Moderate' },
                        { id: 'low', color: '#64748b', label: '💡 Emerging' },
                    ].map(tierOption => (
                        <button
                            key={tierOption.id}
                            onClick={() => setSelectedTier(selectedTier === tierOption.id ? 'all' : tierOption.id)}
                            style={{
                                padding: '2px 8px',
                                background: selectedTier === tierOption.id ? `rgba(255,255,255,0.1)` : 'transparent',
                                border: '1px solid',
                                borderColor: selectedTier === tierOption.id ? tierOption.color : 'var(--border)',
                                color: selectedTier === tierOption.id ? tierOption.color : 'var(--text-dim)',
                                borderRadius: '10px',
                                fontSize: '0.72rem',
                                cursor: 'pointer',
                                transition: 'all 0.15s ease'
                            }}
                        >
                            {tierOption.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Active search results counter / reset banner */}
            {(searchQuery || selectedCategory !== 'all' || selectedTier !== 'all' || adminViewQueue) && (
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                    color: 'var(--text-dim)',
                    fontSize: '0.82rem'
                }}>
                    <span>
                        {sortedThreads.length} {sortedThreads.length === 1 ? 'suggestion found' : 'suggestions found'}
                    </span>
                    <button
                        onClick={resetFilters}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--gold)',
                            cursor: 'pointer',
                            fontSize: '0.78rem',
                            textDecoration: 'underline'
                        }}
                    >
                        Reset search filters
                    </button>
                </div>
            )}

            {/* ========================================== */}
            {/* EVOLUTION THREADS LIST                     */}
            {/* ========================================== */}
            {loading ? (
                <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-dim)' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', letterSpacing: '1px' }}>
                        Loading community proposals...
                    </div>
                </div>
            ) : sortedThreads.length === 0 ? (
                <div className="glass-panel" style={{
                    padding: '3.5rem 1.5rem',
                    textAlign: 'center',
                    borderRadius: '12px',
                    border: '1px dashed var(--border)'
                }}>
                    <Lightbulb size={36} style={{ color: 'var(--gold)', marginBottom: '0.75rem', opacity: 0.7 }} />
                    <h3 style={{ color: 'var(--text-primary)', margin: '0 0 0.4rem', fontSize: '1.2rem' }}>
                        {threads.length === 0 ? 'No Evolutions Submitted Yet' : 'No Results Found'}
                    </h3>
                    <p style={{ color: 'var(--text-dim)', margin: '0 0 1.25rem', fontSize: '0.9rem', maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto' }}>
                        {threads.length === 0
                            ? 'Be the first commander to submit a game feature request or improvement for the development team!'
                            : 'No proposals match your search or filters. Try adjusting your search query.'}
                    </p>
                    {threads.length === 0 ? (
                        <button
                            onClick={() => setIsCreateOpen(true)}
                            style={{
                                background: 'var(--gold)',
                                color: '#000',
                                fontWeight: 'bold',
                                padding: '8px 18px',
                                borderRadius: '6px',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '0.88rem'
                            }}
                        >
                            + Propose the First Evolution
                        </button>
                    ) : (
                        <button
                            onClick={resetFilters}
                            style={{
                                background: 'transparent',
                                border: '1px solid var(--gold)',
                                color: 'var(--gold)',
                                padding: '6px 14px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '0.82rem'
                            }}
                        >
                            View All Suggestions
                        </button>
                    )}
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {sortedThreads.map((thread) => (
                        <EvolutionCard
                            key={thread.id}
                            thread={thread}
                            allThreads={threads}
                            currentUser={currentUser}
                            isAdmin={isAdmin}
                            onSelect={openThread}
                            onVote={handleVote}
                            onStatusChange={handleStatusChange}
                            onDeleteThread={handleDeleteThread}
                        />
                    ))}
                </div>
            )}

            {/* ========================================== */}
            {/* CREATE PROPOSAL MODAL                      */}
            {/* ========================================== */}
            {isCreateOpen && (
                <CreateEvolutionModal
                    currentUser={currentUser}
                    isAdmin={isAdmin}
                    userProfile={userProfile}
                    saveProfile={saveProfile}
                    signInWithGoogle={signInWithGoogle}
                    threads={threads}
                    onClose={closeCreateModal}
                    onOpenThread={(thread) => {
                        setIsCreateOpen(false);
                        openThread(thread);
                    }}
                />
            )}

            {/* ========================================== */}
            {/* THREAD DETAIL & COMMENTS MODAL             */}
            {/* ========================================== */}
            {selectedThread && (
                <EvolutionDetailModal
                    thread={selectedThread}
                    allThreads={threads}
                    currentUser={currentUser}
                    isAdmin={isAdmin}
                    userProfile={userProfile}
                    onClose={closeThread}
                    onVote={handleVote}
                />
            )}

            {/* Profile Setup Modal fallback */}
            {isProfileSetupOpen && (
                <ProfileSetupModal onClose={() => setIsProfileSetupOpen(false)} />
            )}
        </div>
    );
}

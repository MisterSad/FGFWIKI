import React, { useState, useMemo, useEffect } from 'react';
import {
    X, AlertTriangle, LogIn, User, Server
} from 'lucide-react';
import { addEvolutionThread } from '../../../services/firebaseUtils';
import { CATEGORIES } from '../../../data/evolutionCategories';

// Mirror of the bounds enforced server-side in firestore.rules (evolutions.create).
// Keeping them in sync means the user is warned while typing instead of hitting a
// silent Firestore rejection on submit.
const TITLE_MIN = 3;
const TITLE_MAX = 120;
const DESCRIPTION_MIN = 5;
const DESCRIPTION_MAX = 5000;

function CharCounter({ id, value, max }) {
    const used = value.length;
    const nearLimit = used >= max * 0.9;
    return (
        <span
            id={id}
            style={{
                fontSize: '0.72rem',
                fontFamily: 'var(--font-mono)',
                color: nearLimit ? '#eab308' : 'var(--text-dim)',
                flexShrink: 0
            }}
        >
            {used} / {max}
        </span>
    );
}

export default function CreateEvolutionModal({
    currentUser,
    isAdmin,
    userProfile,
    saveProfile,
    signInWithGoogle,
    threads,
    onClose,
    onOpenThread
}) {
    // Creation Form state (Username & Server mandatory)
    const [authorName, setAuthorName] = useState(() => userProfile?.displayName || currentUser?.displayName || '');
    const [serverNumber, setServerNumber] = useState(() => (userProfile?.serverNumber ? String(userProfile.serverNumber) : ''));
    const [newTitle, setNewTitle] = useState('');
    const [newCategory, setNewCategory] = useState('gameplay');
    const [newDescription, setNewDescription] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [formSuccess, setFormSuccess] = useState(false);
    const [formError, setFormError] = useState('');

    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [onClose]);

    // Live duplicate detection for the creation modal
    const duplicateMatches = useMemo(() => {
        if (!newTitle.trim() || newTitle.trim().length < 3) return [];
        const words = newTitle.toLowerCase().trim().split(/\s+/).filter(w => w.length > 2);
        if (words.length === 0) return [];

        return threads
            .filter(t => t.status !== 'rejected')
            .map(thread => {
                const tText = `${thread.title} ${thread.description}`.toLowerCase();
                const score = words.filter(word => tText.includes(word)).length;
                return { thread, score };
            })
            .filter(item => item.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 3)
            .map(item => item.thread);
    }, [newTitle, threads]);

    // Handle Create Submission (Mandatory Username & Server Number)
    const handleCreateSubmit = async (e) => {
        e.preventDefault();
        setFormError('');

        if (!currentUser) {
            setFormError('You must be signed in to submit a proposal.');
            return;
        }

        const trimmedAuthor = authorName.trim();
        const parsedServer = parseInt(serverNumber, 10);

        if (!trimmedAuthor) {
            setFormError('In-game Commander Name is required.');
            return;
        }

        if (!parsedServer || parsedServer <= 0 || parsedServer > 99999) {
            setFormError('Please provide a valid Server Number (e.g. 1061).');
            return;
        }

        if (submitting) return;

        const trimmedTitle = newTitle.trim();
        const trimmedDescription = newDescription.trim();

        if (trimmedTitle.length < TITLE_MIN) {
            setFormError(`The title must be at least ${TITLE_MIN} characters long.`);
            return;
        }

        if (trimmedDescription.length < DESCRIPTION_MIN) {
            setFormError(`The description must be at least ${DESCRIPTION_MIN} characters long.`);
            return;
        }

        setSubmitting(true);
        try {
            // Save/Update user profile in Firestore so it persists
            if (saveProfile) {
                try {
                    await saveProfile(trimmedAuthor, parsedServer);
                } catch (saveErr) {
                    console.warn("Could not persist profile update:", saveErr);
                }
            }

            await addEvolutionThread({
                title: trimmedTitle,
                category: newCategory,
                description: trimmedDescription,
                displayName: trimmedAuthor,
                serverNumber: parsedServer,
            }, currentUser.uid, isAdmin);

            setFormSuccess(true);
            setTimeout(() => {
                setFormSuccess(false);
                setNewTitle('');
                setNewDescription('');
                onClose();
            }, 1800);
        } catch (err) {
            console.error("Error creating thread:", err);
            setFormError(err.message || 'Failed to submit proposal. Please try again.');
        }
        setSubmitting(false);
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 9999,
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
                aria-labelledby="create-evolution-title"
                style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '640px',
                    padding: 'clamp(1.25rem, 5vw, 2rem)',
                    border: '1px solid var(--gold)',
                    boxShadow: '0 0 50px rgba(0, 0, 0, 0.6)',
                    maxHeight: 'calc(100dvh - 2rem)',
                    overflowY: 'auto',
                    boxSizing: 'border-box'
                }}>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close proposal form"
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

                <h2 id="create-evolution-title" style={{
                    fontFamily: 'var(--font-hero)',
                    color: 'var(--gold)',
                    margin: '0 0 0.4rem',
                    letterSpacing: '1.2px',
                    fontSize: '1.25rem'
                }}>
                    PROPOSE A GAME EVOLUTION
                </h2>
                <p style={{ color: 'var(--text-dim)', margin: '0 0 1.25rem', fontSize: '0.88rem', lineHeight: '1.5' }}>
                    All proposals must be written in English so they can be forwarded directly to the game developers. Submissions will be reviewed by the fgfwiki moderation team before appearing publicly.
                </p>

                {/* Sign in prompt banner if user is not authenticated */}
                {!currentUser && (
                    <div style={{
                        padding: '1rem',
                        background: 'rgba(234, 179, 8, 0.12)',
                        border: '1px solid rgba(234, 179, 8, 0.35)',
                        borderRadius: '8px',
                        marginBottom: '1.25rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.6rem',
                        alignItems: 'center',
                        textAlign: 'center'
                    }}>
                        <div style={{ color: '#eab308', fontSize: '0.88rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <LogIn size={16} />
                            Authentication Required
                        </div>
                        <p style={{ margin: 0, color: 'var(--text-primary)', fontSize: '0.82rem' }}>
                            Please sign in with your account to propose an evolution.
                        </p>
                        <button
                            type="button"
                            onClick={async () => {
                                try {
                                    if (signInWithGoogle) await signInWithGoogle();
                                } catch (e) {
                                    console.error("Google sign in failed:", e);
                                }
                            }}
                            style={{
                                padding: '6px 14px',
                                background: 'var(--gold)',
                                color: '#000',
                                fontWeight: 'bold',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '0.82rem',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}
                        >
                            Sign In with Google
                        </button>
                    </div>
                )}

                {/* Success Banner */}
                {formSuccess && (
                    <div style={{
                        padding: '0.85rem',
                        background: 'rgba(74, 222, 128, 0.15)',
                        border: '1px solid #4ade80',
                        color: '#4ade80',
                        borderRadius: '8px',
                        marginBottom: '1.25rem',
                        textAlign: 'center',
                        fontSize: '0.9rem'
                    }}>
                        {isAdmin ? '🎉 Evolution posted live successfully!' : '🎉 Proposal submitted successfully! It is now pending review.'}
                    </div>
                )}

                {/* Error Banner */}
                {formError && (
                    <div style={{
                        padding: '0.85rem',
                        background: 'rgba(239, 68, 68, 0.15)',
                        border: '1px solid #ef4444',
                        color: '#ef4444',
                        borderRadius: '8px',
                        marginBottom: '1.25rem',
                        textAlign: 'center',
                        fontSize: '0.88rem'
                    }}>
                        {formError}
                    </div>
                )}

                <form onSubmit={handleCreateSubmit}>
                    {/* Player Info Row: Username & Server Number (MANDATORY) */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '0.85rem',
                        marginBottom: '1rem'
                    }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 'bold' }}>
                                Commander / In-Game Username *
                            </label>
                            <div style={{ position: 'relative' }}>
                                <User size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                                <input
                                    type="text"
                                    required
                                    value={authorName}
                                    onChange={(e) => setAuthorName(e.target.value)}
                                    placeholder="e.g. HawkTuah"
                                    style={{
                                        width: '100%',
                                        padding: '0.65rem 0.8rem 0.65rem 2.1rem',
                                        background: 'var(--bg-void)',
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        color: '#fff',
                                        fontSize: '0.9rem',
                                        outline: 'none',
                                        boxSizing: 'border-box'
                                    }}
                                />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 'bold' }}>
                                Server Number (e.g. 1061) *
                            </label>
                            <div style={{ position: 'relative' }}>
                                <Server size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                                <input
                                    type="number"
                                    required
                                    min="1"
                                    max="99999"
                                    value={serverNumber}
                                    onChange={(e) => setServerNumber(e.target.value)}
                                    placeholder="e.g. 1061"
                                    style={{
                                        width: '100%',
                                        padding: '0.65rem 0.8rem 0.65rem 2.1rem',
                                        background: 'var(--bg-void)',
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        color: '#fff',
                                        fontSize: '0.9rem',
                                        outline: 'none',
                                        boxSizing: 'border-box'
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Title Field */}
                    <div style={{ marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.35rem' }}>
                            <label htmlFor="evolution-title" style={{ fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 'bold' }}>
                                Evolution Title *
                            </label>
                            <CharCounter id="evolution-title-count" value={newTitle} max={TITLE_MAX} />
                        </div>
                        <input
                            id="evolution-title"
                            aria-describedby="evolution-title-count"
                            type="text"
                            required
                            maxLength={TITLE_MAX}
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            placeholder='e.g. Add a "Claim All" button for mailbox rewards'
                            style={{
                                width: '100%',
                                padding: '0.7rem 0.9rem',
                                background: 'var(--bg-void)',
                                border: '1px solid var(--border)',
                                borderRadius: '8px',
                                color: '#fff',
                                fontSize: '0.9rem',
                                outline: 'none',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    {/* Live Duplicate Warning Box */}
                    {duplicateMatches.length > 0 && (
                        <div style={{
                            marginBottom: '1rem',
                            padding: '0.75rem 0.9rem',
                            background: 'rgba(234, 179, 8, 0.08)',
                            border: '1px solid rgba(234, 179, 8, 0.3)',
                            borderRadius: '8px'
                        }}>
                            <div style={{
                                color: '#eab308',
                                fontSize: '0.78rem',
                                fontWeight: 'bold',
                                marginBottom: '0.4rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.35rem'
                            }}>
                                <AlertTriangle size={14} />
                                Similar ideas already exist! Consider voting for them instead:
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                                {duplicateMatches.map(dm => (
                                    <div
                                        key={dm.id}
                                        onClick={() => onOpenThread(dm)}
                                        style={{
                                            fontSize: '0.82rem',
                                            color: 'var(--text-primary)',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: '4px 8px',
                                            background: 'rgba(255,255,255,0.03)',
                                            borderRadius: '4px'
                                        }}
                                    >
                                        <span style={{ textDecoration: 'underline' }}>{dm.title}</span>
                                        <span style={{ color: 'var(--gold)', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>
                                            {dm.votesCount || 0} votes →
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Category Field */}
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 'bold' }}>
                            Category *
                        </label>
                        <select
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.7rem 0.9rem',
                                background: 'var(--bg-void)',
                                border: '1px solid var(--border)',
                                borderRadius: '8px',
                                color: '#fff',
                                fontSize: '0.9rem',
                                outline: 'none',
                                boxSizing: 'border-box'
                            }}
                        >
                            {CATEGORIES.filter(c => c.id !== 'all').map(c => (
                                <option key={c.id} value={c.id}>
                                    {c.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Detailed Description */}
                    <div style={{ marginBottom: '1.25rem' }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.35rem' }}>
                            <label htmlFor="evolution-description" style={{ fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 'bold' }}>
                                Detailed Problem &amp; Proposed Solution *
                            </label>
                            <CharCounter id="evolution-description-count" value={newDescription} max={DESCRIPTION_MAX} />
                        </div>
                        <textarea
                            id="evolution-description"
                            aria-describedby="evolution-description-count"
                            required
                            rows={4}
                            maxLength={DESCRIPTION_MAX}
                            value={newDescription}
                            onChange={(e) => setNewDescription(e.target.value)}
                            placeholder="Describe the current issue in detail and how you suggest resolving or improving it..."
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
                                resize: 'vertical'
                            }}
                        />
                    </div>

                    {/* Buttons */}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
                        <button
                            type="button"
                            onClick={onClose}
                            style={{
                                padding: '0.65rem 1.1rem',
                                background: 'transparent',
                                border: '1px solid var(--border)',
                                color: 'var(--text-dim)',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '0.88rem'
                            }}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting || !currentUser}
                            style={{
                                padding: '0.65rem 1.4rem',
                                background: 'var(--gold)',
                                color: '#000',
                                border: 'none',
                                borderRadius: '6px',
                                fontWeight: 'bold',
                                fontSize: '0.88rem',
                                cursor: (submitting || !currentUser) ? 'not-allowed' : 'pointer',
                                opacity: (submitting || !currentUser) ? 0.6 : 1
                            }}
                        >
                            {submitting ? 'Submitting...' : 'Submit for Review'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

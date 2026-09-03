import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import {
    Copy,
    Check,
    Gift,
    Plus,
    ThumbsUp,
    ThumbsDown,
    Eye,
    EyeOff,
    CheckCircle2,
    Clock,
    Sparkles,
    Trash2,
    ShieldCheck,
    ChevronDown,
    ChevronUp,
    Puzzle,
    Download
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { isAdminEmail } from '../../lib/constants';
import {
    processGiftCodesList,
    getStoredRedeemedCodes,
    setStoredRedeemedCodes,
    toggleRedeemedCode,
    isCodeRedeemed,
    DEFAULT_GIFT_CODES
} from '../../lib/giftCodes';
import {
    subscribeGiftCodes,
    voteGiftCode,
    adminSetGiftCodeStatus,
    adminDeleteGiftCode
} from '../../services/firebaseUtils';
import SubmitGiftCodeModal from '../modals/SubmitGiftCodeModal';
import ExtensionModal from '../modals/ExtensionModal';

export default function GiftCodes() {
    const { t } = useTranslation();
    const { currentUser } = useAuth();
    const isAdmin = currentUser ? isAdminEmail(currentUser.email) : false;

    const [rawCodes, setRawCodes] = useState(DEFAULT_GIFT_CODES);
    const [redeemedCodes, setRedeemedCodes] = useState(() => getStoredRedeemedCodes());
    const [hideRedeemed, setHideRedeemed] = useState(() => {
        if (typeof window === 'undefined' || !window.localStorage) return false;
        return window.localStorage.getItem('fgf_hide_redeemed_codes') === 'true';
    });
    const [copiedCode, setCopiedCode] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isExtensionModalOpen, setIsExtensionModalOpen] = useState(false);
    const [showExpired, setShowExpired] = useState(false);
    const [votingId, setVotingId] = useState(null);

    // Subscribe to real-time gift codes from Firestore
    useEffect(() => {
        const unsubscribe = subscribeGiftCodes((codes) => {
            if (Array.isArray(codes) && codes.length > 0) {
                setRawCodes(codes);
            }
        });
        return () => {
            if (typeof unsubscribe === 'function') unsubscribe();
        };
    }, []);

    const toggleHideRedeemed = () => {
        setHideRedeemed((prev) => {
            const next = !prev;
            if (typeof window !== 'undefined' && window.localStorage) {
                window.localStorage.setItem('fgf_hide_redeemed_codes', String(next));
            }
            return next;
        });
    };

    const handleCopy = (code) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);

        // Automatically mark as redeemed if not yet redeemed
        setRedeemedCodes((prev) => {
            if (!isCodeRedeemed(code, prev)) {
                const updated = toggleRedeemedCode(code, prev);
                setStoredRedeemedCodes(updated);
                return updated;
            }
            return prev;
        });
    };

    const handleToggleRedeemed = (code, e) => {
        e.stopPropagation();
        setRedeemedCodes((prev) => {
            const updated = toggleRedeemedCode(code, prev);
            setStoredRedeemedCodes(updated);
            return updated;
        });
    };

    const handleVote = async (codeId, voteType, e) => {
        e.stopPropagation();
        if (!currentUser) {
            setIsModalOpen(true);
            return;
        }
        setVotingId(codeId);
        try {
            await voteGiftCode(codeId, voteType, currentUser.uid);
        } catch (err) {
            console.error('Vote error:', err);
        } finally {
            setVotingId(null);
        }
    };

    const handleAdminSetStatus = async (codeId, status, e) => {
        e.stopPropagation();
        try {
            await adminSetGiftCodeStatus(codeId, status);
        } catch (err) {
            console.error('Admin status update error:', err);
        }
    };

    const handleAdminDelete = async (codeId, e) => {
        e.stopPropagation();
        if (!window.confirm('Delete this gift code?')) return;
        try {
            await adminDeleteGiftCode(codeId);
        } catch (err) {
            console.error('Admin delete error:', err);
        }
    };

    // Process lists with pure business logic
    const { verified, pending, expired, totalActiveCount, unredeemedActiveCount } = useMemo(() => {
        return processGiftCodesList(rawCodes, {
            redeemedCodes,
            hideRedeemed,
        });
    }, [rawCodes, redeemedCodes, hideRedeemed]);

    // Extract unique community contributors for special thanks
    const communityContributors = useMemo(() => {
        const unique = new Set();
        rawCodes.forEach((item) => {
            if (item.submittedBy && item.submittedBy.trim() && item.submittedBy !== 'Commander') {
                unique.add(item.submittedBy.trim());
            }
        });
        return Array.from(unique);
    }, [rawCodes]);

    return (
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto', padding: '2rem 1rem' }}>
            {/* Header */}
            <div className="guide-header" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <h1 className="guide-title text-gradient">{t('gift_codes.title')}</h1>
                <p className="guide-subtitle">{t('gift_codes.tagline')}</p>
            </div>

            {/* How to Redeem Banner */}
            <div
                style={{
                    marginBottom: '2rem',
                    padding: '1.5rem 2rem',
                    background: 'linear-gradient(135deg, rgba(201,168,76,0.1), rgba(201,168,76,0.02))',
                    border: '1px solid var(--gold)',
                    borderRadius: '12px',
                    textAlign: 'center',
                    boxShadow: '0 4px 15px rgba(201,168,76,0.1)'
                }}
            >
                <h3
                    style={{
                        color: 'var(--gold-bright)',
                        fontFamily: 'var(--font-hero)',
                        letterSpacing: '3px',
                        margin: '0 0 1rem 0',
                        fontSize: '1.2rem',
                        textTransform: 'uppercase'
                    }}
                >
                    {t('gift_codes.how_to_redeem')}
                </h3>
                <p
                    style={{
                        color: 'var(--text-primary)',
                        margin: 0,
                        fontSize: '0.95rem',
                        lineHeight: '1.6',
                        fontFamily: 'var(--font-body)'
                    }}
                >
                    {t('gift_codes.redeem_intro')}{' '}
                    <Trans
                        i18nKey="gift_codes.redeem_steps"
                        components={{ 1: <strong />, 3: <strong />, 5: <strong /> }}
                    />
                </p>
            </div>

            {/* Desktop Extension Promo Banner */}
            <div
                style={{
                    marginBottom: '2rem',
                    padding: '1rem 1.5rem',
                    background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.12), rgba(0, 0, 0, 0.3))',
                    border: '1px solid rgba(6, 182, 212, 0.35)',
                    borderRadius: '12px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem'
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: '1 1 300px' }}>
                    <div style={{
                        padding: '0.5rem',
                        borderRadius: '8px',
                        background: 'rgba(6, 182, 212, 0.2)',
                        color: 'var(--accent-teal)',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        <Puzzle size={22} />
                    </div>
                    <div>
                        <h4 style={{ margin: '0 0 0.2rem 0', color: 'var(--text-primary)', fontSize: '0.95rem', fontWeight: '700' }}>
                            {t('gift_codes.extension_banner_title')}
                        </h4>
                        <p style={{ margin: 0, color: 'var(--text-dim)', fontSize: '0.8rem', lineHeight: '1.4' }}>
                            {t('gift_codes.extension_banner_desc')}
                        </p>
                    </div>
                </div>

                <button
                    onClick={() => setIsExtensionModalOpen(true)}
                    style={{
                        padding: '0.55rem 1.1rem',
                        background: 'transparent',
                        border: '1px solid var(--accent-teal)',
                        color: 'var(--accent-teal)',
                        borderRadius: '8px',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        transition: 'all 0.2s',
                        whiteSpace: 'nowrap'
                    }}
                >
                    <Download size={15} />
                    {t('gift_codes.extension_banner_btn')}
                </button>
            </div>

            {/* Action Bar: Stats, Hide Redeemed Toggle, Submit Button */}
            <div
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    marginBottom: '2rem',
                    padding: '1rem 1.25rem',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px'
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: 'var(--accent-teal)',
                        boxShadow: '0 0 8px var(--accent-teal)'
                    }} />
                    <span style={{ fontSize: '0.95rem', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>
                        {t('gift_codes.active_codes_count', { count: totalActiveCount, unredeemed: unredeemedActiveCount })}
                    </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <button
                        onClick={toggleHideRedeemed}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.55rem 0.9rem',
                            background: hideRedeemed ? 'rgba(201, 168, 76, 0.15)' : 'var(--bg-elevated)',
                            border: '1px solid',
                            borderColor: hideRedeemed ? 'var(--gold)' : 'var(--border)',
                            color: hideRedeemed ? 'var(--gold-bright)' : 'var(--text-secondary)',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '0.85rem',
                            fontWeight: '500',
                            transition: 'all 0.2s'
                        }}
                    >
                        {hideRedeemed ? <Eye size={16} /> : <EyeOff size={16} />}
                        {hideRedeemed ? t('gift_codes.show_redeemed') : t('gift_codes.hide_redeemed')}
                    </button>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.55rem 1.1rem',
                            background: 'linear-gradient(135deg, var(--gold) 0%, #b8860b 100%)',
                            color: 'var(--bg-void)',
                            border: 'none',
                            borderRadius: '8px',
                            fontWeight: 'bold',
                            fontSize: '0.85rem',
                            letterSpacing: '0.5px',
                            cursor: 'pointer',
                            boxShadow: '0 2px 8px rgba(201, 168, 76, 0.25)',
                            transition: 'transform 0.2s'
                        }}
                    >
                        <Plus size={16} />
                        {t('gift_codes.submit_code_btn')}
                    </button>
                </div>
            </div>

            {/* SECTION 1: VERIFIED CODES */}
            <div style={{ marginBottom: '3rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
                    <ShieldCheck size={20} style={{ color: 'var(--gold-bright)' }} />
                    <h2
                        style={{
                            margin: 0,
                            fontSize: '1.2rem',
                            color: 'var(--text-primary)',
                            fontFamily: 'var(--font-hero)',
                            letterSpacing: '1px'
                        }}
                    >
                        {t('gift_codes.section_verified')} ({verified.length})
                    </h2>
                </div>

                {verified.length === 0 ? (
                    <div style={{
                        textAlign: 'center',
                        padding: '2.5rem',
                        background: 'var(--bg-elevated)',
                        borderRadius: '12px',
                        border: '1px dashed var(--border)',
                        color: 'var(--text-dim)'
                    }}>
                        {t('gift_codes.no_codes')}
                    </div>
                ) : (
                    <div
                        className="grid"
                        style={{
                            display: 'grid',
                            gap: '1rem',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))'
                        }}
                    >
                        {verified.map((item, index) => {
                            const isCopied = copiedCode === item.code;
                            const isRedeemed = item.isRedeemed;

                            return (
                                <div
                                    key={item.id || index}
                                    className="gift-card"
                                    style={{
                                        position: 'relative',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        padding: '1.2rem 1.25rem',
                                        background: isRedeemed ? 'rgba(255, 255, 255, 0.02)' : 'var(--bg-elevated)',
                                        border: '1px solid',
                                        borderColor: isRedeemed ? 'var(--border)' : 'rgba(201, 168, 76, 0.3)',
                                        borderRadius: '12px',
                                        opacity: isRedeemed ? 0.65 : 1,
                                        transition: 'all 0.2s ease',
                                        gap: '0.75rem'
                                    }}
                                >
                                    <div className="scan-line"></div>
                                    <div className="corner-tl"></div>
                                    <div className="corner-br"></div>

                                    {/* Top Row: Code and Actions */}
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                                        <h3
                                            style={{
                                                fontSize: '1.25rem',
                                                margin: 0,
                                                color: isRedeemed ? 'var(--text-dim)' : 'var(--text-primary)',
                                                fontFamily: 'var(--font-mono)',
                                                letterSpacing: '1px',
                                                textDecoration: isRedeemed ? 'line-through' : 'none',
                                                wordBreak: 'break-all'
                                            }}
                                        >
                                            {item.code}
                                        </h3>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                            <button
                                                onClick={(e) => handleToggleRedeemed(item.code, e)}
                                                style={{
                                                    background: 'transparent',
                                                    border: 'none',
                                                    cursor: 'pointer',
                                                    padding: '0.4rem',
                                                    color: isRedeemed ? 'var(--accent-teal)' : 'var(--text-dim)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    borderRadius: '6px'
                                                }}
                                                title={isRedeemed ? t('gift_codes.unmark_redeemed') : t('gift_codes.mark_redeemed')}
                                                aria-label={isRedeemed ? t('gift_codes.unmark_redeemed') : t('gift_codes.mark_redeemed')}
                                            >
                                                <CheckCircle2 size={18} />
                                            </button>

                                            <button
                                                onClick={() => handleCopy(item.code)}
                                                style={{
                                                    background: isCopied ? 'var(--bg-surface)' : 'transparent',
                                                    border: '1px solid',
                                                    borderColor: isCopied ? 'var(--accent-teal)' : 'var(--border)',
                                                    cursor: 'pointer',
                                                    color: isCopied ? 'var(--accent-teal)' : 'var(--gold-bright)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    padding: '0.5rem',
                                                    borderRadius: '8px',
                                                    transition: 'all 0.2s ease'
                                                }}
                                                title={t('gift_codes.copy_to_clipboard')}
                                                aria-label={t('gift_codes.copy_to_clipboard')}
                                            >
                                                {isCopied ? <Check size={18} /> : <Copy size={18} />}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Rewards / Expiration details */}
                                    {(item.rewards || item.expiresAt || item.submittedBy) && (
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                                            {item.rewards && (
                                                <div style={{ color: 'var(--gold-bright)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                                    <Sparkles size={12} />
                                                    <span>{item.rewards}</span>
                                                </div>
                                            )}
                                            {item.expiresAt && (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                                    <Clock size={12} />
                                                    <span>{t('gift_codes.expires')}: {new Date(item.expiresAt).toLocaleDateString()}</span>
                                                </div>
                                            )}
                                            {item.submittedBy && item.submittedBy !== 'Commander' && (
                                                <div>
                                                    {t('gift_codes.submitted_by')} {item.submittedBy}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Admin Controls */}
                                    {isAdmin && item.id && (
                                        <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.25rem', paddingTop: '0.5rem', borderTop: '1px dashed var(--border)' }}>
                                            <button
                                                onClick={(e) => handleAdminSetStatus(item.id, 'expired', e)}
                                                style={{
                                                    fontSize: '0.75rem',
                                                    background: 'transparent',
                                                    border: '1px solid var(--border)',
                                                    color: '#f87171',
                                                    padding: '0.25rem 0.5rem',
                                                    borderRadius: '4px',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                {t('gift_codes.admin_expire')}
                                            </button>
                                            <button
                                                onClick={(e) => handleAdminDelete(item.id, e)}
                                                style={{
                                                    fontSize: '0.75rem',
                                                    background: 'transparent',
                                                    border: '1px solid var(--border)',
                                                    color: 'var(--text-dim)',
                                                    padding: '0.25rem 0.5rem',
                                                    borderRadius: '4px',
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '0.2rem'
                                                }}
                                            >
                                                <Trash2 size={12} />
                                                {t('gift_codes.admin_delete')}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* SECTION 2: PENDING COMMUNITY VERIFICATION */}
            {pending.length > 0 && (
                <div style={{ marginBottom: '3rem' }}>
                    <div style={{
                        padding: '1.25rem',
                        background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(0, 0, 0, 0.2))',
                        border: '1px solid rgba(6, 182, 212, 0.3)',
                        borderRadius: '12px',
                        marginBottom: '1.25rem'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                            <Sparkles size={18} style={{ color: 'var(--accent-teal)' }} />
                            <h2 style={{
                                margin: 0,
                                fontSize: '1.15rem',
                                color: 'var(--text-primary)',
                                fontFamily: 'var(--font-hero)'
                            }}>
                                {t('gift_codes.section_pending')} ({pending.length})
                            </h2>
                        </div>
                        <p style={{ margin: 0, color: 'var(--text-dim)', fontSize: '0.85rem' }}>
                            {t('gift_codes.section_pending_desc')}
                        </p>
                    </div>

                    <div
                        className="grid"
                        style={{
                            display: 'grid',
                            gap: '1rem',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))'
                        }}
                    >
                        {pending.map((item, index) => {
                            const isCopied = copiedCode === item.code;
                            const hasUpvoted = currentUser && Array.isArray(item.upvotes) && item.upvotes.includes(currentUser.uid);
                            const hasDownvoted = currentUser && Array.isArray(item.downvotes) && item.downvotes.includes(currentUser.uid);

                            return (
                                <div
                                    key={item.id || index}
                                    className="gift-card"
                                    style={{
                                        position: 'relative',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        padding: '1.2rem 1.25rem',
                                        background: 'var(--bg-elevated)',
                                        border: '1px solid rgba(6, 182, 212, 0.3)',
                                        borderRadius: '12px',
                                        gap: '0.75rem'
                                    }}
                                >
                                    <div className="scan-line"></div>

                                    {/* Top Row: Code and Actions */}
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                                        <h3
                                            style={{
                                                fontSize: '1.25rem',
                                                margin: 0,
                                                color: 'var(--text-primary)',
                                                fontFamily: 'var(--font-mono)',
                                                letterSpacing: '1px',
                                                wordBreak: 'break-all'
                                            }}
                                        >
                                            {item.code}
                                        </h3>

                                        <button
                                            onClick={() => handleCopy(item.code)}
                                            style={{
                                                background: isCopied ? 'var(--bg-surface)' : 'transparent',
                                                border: '1px solid',
                                                borderColor: isCopied ? 'var(--accent-teal)' : 'var(--border)',
                                                cursor: 'pointer',
                                                color: isCopied ? 'var(--accent-teal)' : 'var(--gold-bright)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                padding: '0.5rem',
                                                borderRadius: '8px'
                                            }}
                                            title={t('gift_codes.copy_to_clipboard')}
                                            aria-label={t('gift_codes.copy_to_clipboard')}
                                        >
                                            {isCopied ? <Check size={18} /> : <Copy size={18} />}
                                        </button>
                                    </div>

                                    {/* Submitter and Rewards */}
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                                        {item.submittedBy && (
                                            <div>{t('gift_codes.submitted_by')} <strong style={{ color: 'var(--text-primary)' }}>{item.submittedBy}</strong></div>
                                        )}
                                        {item.rewards && (
                                            <div style={{ color: 'var(--gold-bright)', marginTop: '0.2rem' }}>🎁 {item.rewards}</div>
                                        )}
                                    </div>

                                    {/* Community Voting Controls */}
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: '0.5rem',
                                        marginTop: 'auto',
                                        paddingTop: '0.5rem',
                                        borderTop: '1px dashed var(--border)'
                                    }}>
                                        <button
                                            onClick={(e) => handleVote(item.id, 'up', e)}
                                            disabled={votingId === item.id}
                                            style={{
                                                flex: 1,
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.4rem',
                                                padding: '0.45rem',
                                                background: hasUpvoted ? 'rgba(34, 197, 94, 0.2)' : 'var(--bg-surface)',
                                                border: '1px solid',
                                                borderColor: hasUpvoted ? '#22c55e' : 'var(--border)',
                                                color: hasUpvoted ? '#22c55e' : 'var(--text-secondary)',
                                                borderRadius: '6px',
                                                cursor: 'pointer',
                                                fontSize: '0.8rem',
                                                fontWeight: '600'
                                            }}
                                            title={t('gift_codes.vote_works')}
                                            aria-label={t('gift_codes.vote_works')}
                                        >
                                            <ThumbsUp size={14} />
                                            <span>{item.upvotesCount || 0}</span>
                                        </button>

                                        <button
                                            onClick={(e) => handleVote(item.id, 'down', e)}
                                            disabled={votingId === item.id}
                                            style={{
                                                flex: 1,
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.4rem',
                                                padding: '0.45rem',
                                                background: hasDownvoted ? 'rgba(239, 68, 68, 0.2)' : 'var(--bg-surface)',
                                                border: '1px solid',
                                                borderColor: hasDownvoted ? '#ef4444' : 'var(--border)',
                                                color: hasDownvoted ? '#ef4444' : 'var(--text-secondary)',
                                                borderRadius: '6px',
                                                cursor: 'pointer',
                                                fontSize: '0.8rem',
                                                fontWeight: '600'
                                            }}
                                            title={t('gift_codes.vote_expired')}
                                            aria-label={t('gift_codes.vote_expired')}
                                        >
                                            <ThumbsDown size={14} />
                                            <span>{item.downvotesCount || 0}</span>
                                        </button>
                                    </div>

                                    {/* Admin Controls */}
                                    {isAdmin && (
                                        <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.2rem' }}>
                                            <button
                                                onClick={(e) => handleAdminSetStatus(item.id, 'verified', e)}
                                                style={{
                                                    fontSize: '0.75rem',
                                                    background: 'transparent',
                                                    border: '1px solid var(--accent-teal)',
                                                    color: 'var(--accent-teal)',
                                                    padding: '0.25rem 0.5rem',
                                                    borderRadius: '4px',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                {t('gift_codes.admin_verify')}
                                            </button>
                                            <button
                                                onClick={(e) => handleAdminSetStatus(item.id, 'expired', e)}
                                                style={{
                                                    fontSize: '0.75rem',
                                                    background: 'transparent',
                                                    border: '1px solid var(--border)',
                                                    color: '#f87171',
                                                    padding: '0.25rem 0.5rem',
                                                    borderRadius: '4px',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                {t('gift_codes.admin_expire')}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* SECTION 3: EXPIRED CODES ARCHIVE */}
            {expired.length > 0 && (
                <div style={{ marginBottom: '3rem' }}>
                    <button
                        onClick={() => setShowExpired(!showExpired)}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '1rem 1.25rem',
                            background: 'var(--bg-surface)',
                            border: '1px solid var(--border)',
                            borderRadius: '10px',
                            color: 'var(--text-dim)',
                            cursor: 'pointer',
                            fontSize: '0.95rem'
                        }}
                    >
                        <span>
                            {showExpired
                                ? t('gift_codes.hide_expired')
                                : t('gift_codes.show_expired', { count: expired.length })}
                        </span>
                        {showExpired ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>

                    {showExpired && (
                        <div
                            className="grid"
                            style={{
                                display: 'grid',
                                gap: '0.75rem',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                                marginTop: '1rem'
                            }}
                        >
                            {expired.map((item, index) => (
                                <div
                                    key={item.id || index}
                                    style={{
                                        padding: '0.75rem 1rem',
                                        background: 'var(--bg-void)',
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        color: 'var(--text-dim)',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        opacity: 0.6
                                    }}
                                >
                                    <span style={{ fontFamily: 'var(--font-mono)', textDecoration: 'line-through' }}>
                                        {item.code}
                                    </span>
                                    {isAdmin && item.id && (
                                        <button
                                            onClick={(e) => handleAdminDelete(item.id, e)}
                                            style={{
                                                background: 'transparent',
                                                border: 'none',
                                                color: '#f87171',
                                                cursor: 'pointer',
                                                padding: '0.2rem'
                                            }}
                                            title={t('gift_codes.admin_delete')}
                                            aria-label={t('gift_codes.admin_delete')}
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* SECTION 4: CONTRIBUTORS SECTION */}
            <div
                style={{
                    marginTop: 'clamp(2rem, 6vw, 4rem)',
                    textAlign: 'center',
                    padding: 'clamp(1.25rem, 4vw, 2rem)',
                    background: 'linear-gradient(135deg, rgba(201,168,76,0.05), rgba(0,0,0,0.2))',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                }}
            >
                <h3
                    style={{
                        color: 'var(--gold-bright)',
                        fontFamily: 'var(--font-hero)',
                        letterSpacing: '2px',
                        margin: '0 0 1rem 0',
                        fontSize: '1.2rem'
                    }}
                >
                    {t('gift_codes.special_thanks')}
                </h3>
                <p
                    style={{
                        color: 'var(--text-dim)',
                        margin: 0,
                        fontSize: '0.95rem',
                        lineHeight: '1.6',
                        fontFamily: 'var(--font-body)'
                    }}
                >
                    {t('gift_codes.community_thanks')}
                </p>

                <div
                    style={{
                        marginTop: '1.5rem',
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '0.75rem',
                        flexWrap: 'wrap'
                    }}
                >
                    {/* Founder contributor */}
                    <div
                        style={{
                            padding: '0.45rem 1.1rem',
                            background: 'var(--bg-elevated)',
                            border: '1px solid var(--border)',
                            borderRadius: '20px',
                            color: 'var(--text-primary)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.9rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        <span
                            style={{
                                display: 'inline-block',
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: 'var(--gold-bright)',
                                boxShadow: '0 0 5px var(--gold-bright)'
                            }}
                        />
                        Xarren #1090
                    </div>

                    {/* Community submitters */}
                    {communityContributors.map((name, idx) => (
                        <div
                            key={idx}
                            style={{
                                padding: '0.45rem 1.1rem',
                                background: 'var(--bg-elevated)',
                                border: '1px solid var(--border)',
                                borderRadius: '20px',
                                color: 'var(--text-primary)',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <span
                                style={{
                                    display: 'inline-block',
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    background: 'var(--accent-teal)',
                                    boxShadow: '0 0 5px var(--accent-teal)'
                                }}
                            />
                            {name}
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal for submitting new codes */}
            {isModalOpen && (
                <SubmitGiftCodeModal
                    onClose={() => setIsModalOpen(false)}
                    onSuccess={(newCode) => {
                        setCopiedCode(newCode);
                        setTimeout(() => setCopiedCode(null), 2000);
                    }}
                />
            )}

            {/* Modal for installing browser extension */}
            {isExtensionModalOpen && (
                <ExtensionModal onClose={() => setIsExtensionModalOpen(false)} />
            )}
        </div>
    );
}

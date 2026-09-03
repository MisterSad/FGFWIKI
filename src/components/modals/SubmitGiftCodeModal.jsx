import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Gift, AlertCircle, LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { submitGiftCode } from '../../services/firebaseUtils';
import { sanitizeGiftCode } from '../../lib/giftCodes';

export default function SubmitGiftCodeModal({ onClose, onSuccess }) {
    const { t } = useTranslation();
    const { currentUser, userProfile, signInWithGoogle } = useAuth();

    const [code, setCode] = useState('');
    const [submittedBy, setSubmittedBy] = useState(() => {
        if (userProfile && userProfile.displayName) {
            return userProfile.serverNumber 
                ? `${userProfile.displayName} #S${userProfile.serverNumber}`
                : userProfile.displayName;
        }
        return '';
    });
    const [rewards, setRewards] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!currentUser) {
            setError(t('gift_codes.login_required_to_submit'));
            return;
        }

        const clean = sanitizeGiftCode(code);
        if (!clean || clean.length < 2) {
            setError(t('gift_codes.error_invalid_code', 'Please enter a valid gift code (minimum 2 characters).'));
            return;
        }

        setSubmitting(true);
        try {
            await submitGiftCode({
                code: clean,
                submittedBy: submittedBy.trim() || 'Commander',
                rewards: rewards.trim()
            }, currentUser.uid);

            if (onSuccess) onSuccess(clean);
            onClose();
        } catch (err) {
            console.error('Failed to submit gift code:', err);
            setError(t('gift_codes.error_submitting'));
        } finally {
            setSubmitting(false);
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            await signInWithGoogle();
        } catch (err) {
            console.error('Google sign in error:', err);
            setError(t('gift_codes.error_signin', 'Sign-in failed. Please try again.'));
        }
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-code-modal-title"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0,0,0,0.85)',
                zIndex: 9999,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backdropFilter: 'blur(6px)',
                padding: '1rem',
                boxSizing: 'border-box'
            }}
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div
                className="glass-panel"
                style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '480px',
                    padding: 'clamp(1.25rem, 5vw, 2rem)',
                    border: '1px solid var(--gold)',
                    borderRadius: '16px',
                    background: 'var(--bg-elevated)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.6)',
                    maxHeight: 'calc(100dvh - 2rem)',
                    overflowY: 'auto',
                    boxSizing: 'border-box'
                }}
            >
                <button
                    onClick={onClose}
                    aria-label={t('gift_codes.cancel')}
                    style={{
                        position: 'absolute',
                        top: '1.25rem',
                        right: '1.25rem',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-dim)',
                        cursor: 'pointer',
                        padding: '0.25rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '6px',
                        transition: 'color 0.2s'
                    }}
                >
                    <X size={20} />
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <div style={{
                        padding: '0.6rem',
                        borderRadius: '10px',
                        background: 'rgba(201, 168, 76, 0.15)',
                        color: 'var(--gold-bright)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <Gift size={24} />
                    </div>
                    <div>
                        <h2
                            id="submit-code-modal-title"
                            style={{
                                margin: 0,
                                fontSize: '1.25rem',
                                color: 'var(--text-primary)',
                                fontFamily: 'var(--font-hero)',
                                letterSpacing: '1px'
                            }}
                        >
                            {t('gift_codes.submit_modal_title')}
                        </h2>
                    </div>
                </div>

                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', lineHeight: '1.5', margin: '0 0 1.5rem 0' }}>
                    {t('gift_codes.submit_modal_desc')}
                </p>

                {error && (
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.75rem 1rem',
                        borderRadius: '8px',
                        background: 'rgba(239, 68, 68, 0.15)',
                        border: '1px solid rgba(239, 68, 68, 0.4)',
                        color: '#f87171',
                        fontSize: '0.9rem',
                        marginBottom: '1.25rem'
                    }}>
                        <AlertCircle size={18} style={{ flexShrink: 0 }} />
                        <span>{error}</span>
                    </div>
                )}

                {!currentUser ? (
                    <div style={{
                        textAlign: 'center',
                        padding: '2rem 1rem',
                        background: 'var(--bg-surface)',
                        borderRadius: '12px',
                        border: '1px dashed var(--border)'
                    }}>
                        <p style={{ color: 'var(--text-primary)', marginBottom: '1.25rem', fontSize: '0.95rem' }}>
                            {t('gift_codes.login_required_to_submit')}
                        </p>
                        <button
                            type="button"
                            onClick={handleGoogleSignIn}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.6rem',
                                padding: '0.75rem 1.5rem',
                                background: 'linear-gradient(135deg, var(--gold) 0%, #b8860b 100%)',
                                color: 'var(--bg-void)',
                                border: 'none',
                                borderRadius: '8px',
                                fontWeight: 'bold',
                                fontSize: '0.95rem',
                                cursor: 'pointer',
                                transition: 'opacity 0.2s',
                                boxShadow: '0 4px 12px rgba(201, 168, 76, 0.25)'
                            }}
                        >
                            <LogIn size={18} />
                            {t('gift_codes.login_with_google')}
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div>
                            <label
                                htmlFor="gift-code-input"
                                style={{
                                    display: 'block',
                                    fontSize: '0.85rem',
                                    fontWeight: '600',
                                    color: 'var(--text-secondary)',
                                    marginBottom: '0.4rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px'
                                }}
                            >
                                {t('gift_codes.code_input_label')} *
                            </label>
                            <input
                                id="gift-code-input"
                                type="text"
                                required
                                value={code}
                                onChange={(e) => setCode(e.target.value.toUpperCase())}
                                placeholder={t('gift_codes.code_input_placeholder')}
                                maxLength={32}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    background: 'var(--bg-surface)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px',
                                    color: 'var(--gold-bright)',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '1.1rem',
                                    letterSpacing: '1.5px',
                                    boxSizing: 'border-box',
                                    outline: 'none'
                                }}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="gift-submitter-input"
                                style={{
                                    display: 'block',
                                    fontSize: '0.85rem',
                                    fontWeight: '600',
                                    color: 'var(--text-secondary)',
                                    marginBottom: '0.4rem',
                                    letterSpacing: '0.5px'
                                }}
                            >
                                {t('gift_codes.submitter_input_label')}
                            </label>
                            <input
                                id="gift-submitter-input"
                                type="text"
                                value={submittedBy}
                                onChange={(e) => setSubmittedBy(e.target.value)}
                                placeholder={t('gift_codes.submitter_input_placeholder')}
                                maxLength={40}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    background: 'var(--bg-surface)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px',
                                    color: 'var(--text-primary)',
                                    fontSize: '0.95rem',
                                    boxSizing: 'border-box',
                                    outline: 'none'
                                }}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="gift-rewards-input"
                                style={{
                                    display: 'block',
                                    fontSize: '0.85rem',
                                    fontWeight: '600',
                                    color: 'var(--text-secondary)',
                                    marginBottom: '0.4rem',
                                    letterSpacing: '0.5px'
                                }}
                            >
                                {t('gift_codes.rewards_input_label')}
                            </label>
                            <input
                                id="gift-rewards-input"
                                type="text"
                                value={rewards}
                                onChange={(e) => setRewards(e.target.value)}
                                placeholder={t('gift_codes.rewards_input_placeholder')}
                                maxLength={100}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    background: 'var(--bg-surface)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px',
                                    color: 'var(--text-primary)',
                                    fontSize: '0.95rem',
                                    boxSizing: 'border-box',
                                    outline: 'none'
                                }}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                            <button
                                type="button"
                                onClick={onClose}
                                style={{
                                    padding: '0.65rem 1.25rem',
                                    background: 'transparent',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px',
                                    color: 'var(--text-dim)',
                                    fontSize: '0.9rem',
                                    cursor: 'pointer'
                                }}
                            >
                                {t('gift_codes.cancel')}
                            </button>
                            <button
                                type="submit"
                                disabled={submitting}
                                style={{
                                    padding: '0.65rem 1.5rem',
                                    background: 'linear-gradient(135deg, var(--gold) 0%, #b8860b 100%)',
                                    border: 'none',
                                    borderRadius: '8px',
                                    color: 'var(--bg-void)',
                                    fontWeight: 'bold',
                                    fontSize: '0.95rem',
                                    cursor: submitting ? 'not-allowed' : 'pointer',
                                    opacity: submitting ? 0.7 : 1,
                                    boxShadow: '0 2px 8px rgba(201, 168, 76, 0.25)'
                                }}
                            >
                                {submitting ? t('gift_codes.submitting') : t('gift_codes.submit_btn')}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

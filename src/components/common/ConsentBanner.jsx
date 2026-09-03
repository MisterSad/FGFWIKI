import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Cookie, Check, X } from 'lucide-react';

/**
 * GDPR / ePrivacy consent banner.
 *
 * Refusing is exactly as easy as accepting (same size, same prominence, no dark
 * pattern), which is what the CNIL and the EDPB require. The banner can only be
 * dismissed with Escape once a decision already exists — on a first visit the
 * visitor must actively choose, and closing is never treated as consent.
 */
export default function ConsentBanner({ onAccept, onRefuse, onClose, canDismiss = false }) {
    const { t } = useTranslation();
    const acceptRef = useRef(null);

    useEffect(() => {
        acceptRef.current?.focus();
    }, []);

    useEffect(() => {
        if (!canDismiss) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [canDismiss, onClose]);

    const buttonBase = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.45rem',
        padding: '0.65rem 1.35rem',
        borderRadius: '8px',
        fontSize: '0.88rem',
        fontWeight: 'bold',
        fontFamily: 'var(--font-label)',
        letterSpacing: '0.5px',
        cursor: 'pointer',
        flex: '1 1 150px',
    };

    return (
        <div
            role="dialog"
            aria-modal="false"
            aria-labelledby="consent-banner-title"
            style={{
                position: 'fixed',
                left: '50%',
                transform: 'translateX(-50%)',
                bottom: 'max(1rem, env(safe-area-inset-bottom))',
                zIndex: 10000,
                width: 'min(680px, calc(100vw - 2rem))',
                background: 'var(--bg-elevated, #151821)',
                border: '1px solid var(--gold)',
                borderRadius: '12px',
                boxShadow: '0 18px 48px rgba(0, 0, 0, 0.65)',
                padding: 'clamp(1.1rem, 3vw, 1.5rem)',
                boxSizing: 'border-box',
            }}
        >
            {canDismiss && (
                <button
                    type="button"
                    onClick={onClose}
                    aria-label={t('common.close', { defaultValue: 'Close' })}
                    style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-dim)',
                        cursor: 'pointer',
                        padding: '4px',
                    }}
                >
                    <X size={18} />
                </button>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
                <Cookie size={18} style={{ color: 'var(--gold)', flexShrink: 0 }} />
                <h2
                    id="consent-banner-title"
                    style={{
                        margin: 0,
                        fontFamily: 'var(--font-hero)',
                        color: 'var(--gold)',
                        fontSize: '1.05rem',
                        letterSpacing: '0.5px',
                    }}
                >
                    {t('consent_banner.title', { defaultValue: 'Your privacy choice' })}
                </h2>
            </div>

            <p
                style={{
                    margin: '0 0 0.5rem',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    lineHeight: 1.6,
                }}
            >
                {t('consent_banner.desc', {
                    defaultValue:
                        'We use anonymous audience measurement to understand which guides are useful. It only runs if you accept. Everything else on the wiki works either way.',
                })}
            </p>

            <p
                style={{
                    margin: '0 0 1rem',
                    color: 'var(--text-dim)',
                    fontSize: '0.8rem',
                    lineHeight: 1.55,
                }}
            >
                {t('consent_banner.essential_note', {
                    defaultValue:
                        'Sign-in, your language and your saved tool settings are stored on your device because the site needs them to work — they are never used for tracking.',
                })}{' '}
                <Link to="/privacy" style={{ color: 'var(--gold)', textDecoration: 'underline' }}>
                    {t('consent_banner.learn_more', { defaultValue: 'Read the privacy policy' })}
                </Link>
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                <button
                    ref={acceptRef}
                    type="button"
                    onClick={onAccept}
                    style={{
                        ...buttonBase,
                        background: 'var(--gold)',
                        color: 'var(--bg-void, #060710)',
                        border: '1px solid var(--gold)',
                    }}
                >
                    <Check size={16} />
                    {t('consent_banner.accept', { defaultValue: 'Accept' })}
                </button>
                <button
                    type="button"
                    onClick={onRefuse}
                    style={{
                        ...buttonBase,
                        background: 'transparent',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border, rgba(255,255,255,0.25))',
                    }}
                >
                    <X size={16} />
                    {t('consent_banner.refuse', { defaultValue: 'Refuse' })}
                </button>
            </div>
        </div>
    );
}

import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, Calendar, ArrowRight, X } from 'lucide-react';

/**
 * Dismissible site-closure notice modal announcing that FGF WIKI
 * will permanently close on January 31, 2027.
 */
export default function ClosureNoticeModal({ isOpen, onClose }) {
    const { t } = useTranslation();
    const acknowledgeBtnRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;

        acknowledgeBtnRef.current?.focus();

        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = originalOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="closure-modal-title"
            aria-describedby="closure-modal-desc"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
            style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(3, 4, 8, 0.88)',
                zIndex: 10001,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                padding: 'clamp(0.75rem, 3vw, 1.5rem)',
                boxSizing: 'border-box',
            }}
        >
            <div
                className="glass-panel"
                style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '580px',
                    maxHeight: 'min(92dvh, 720px)',
                    display: 'flex',
                    flexDirection: 'column',
                    border: '1px solid rgba(212, 175, 55, 0.6)',
                    boxShadow: '0 0 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(212, 175, 55, 0.18)',
                    borderRadius: '10px',
                    background: 'linear-gradient(180deg, rgba(16, 17, 24, 0.97) 0%, rgba(8, 9, 14, 0.99) 100%)',
                    overflow: 'hidden',
                    boxSizing: 'border-box',
                }}
            >
                {/* Header */}
                <div
                    style={{
                        position: 'relative',
                        padding: 'clamp(1.15rem, 3vw, 1.6rem) clamp(1.25rem, 4vw, 2rem) clamp(0.9rem, 2vw, 1.1rem)',
                        paddingInlineEnd: '3.5rem',
                        borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
                        background: 'rgba(6, 7, 12, 0.6)',
                    }}
                >
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label={t('common.close', { defaultValue: 'Close' })}
                        style={{
                            position: 'absolute',
                            top: '1rem',
                            insetInlineEnd: '1rem',
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.12)',
                            borderRadius: '4px',
                            color: 'var(--text-dim)',
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                        }}
                    >
                        <X size={18} />
                    </button>

                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            padding: '0.28rem 0.7rem',
                            borderRadius: '999px',
                            background: 'rgba(212, 175, 55, 0.12)',
                            border: '1px solid rgba(212, 175, 55, 0.45)',
                            color: 'var(--gold-bright)',
                            fontFamily: 'var(--font-label)',
                            fontSize: '0.72rem',
                            letterSpacing: '1.2px',
                            textTransform: 'uppercase',
                            marginBottom: '0.75rem',
                        }}
                    >
                        <AlertTriangle size={14} aria-hidden="true" />
                        <span>{t('closure_modal.badge', { defaultValue: 'Important Notice' })}</span>
                    </div>

                    <h2
                        id="closure-modal-title"
                        style={{
                            margin: 0,
                            fontFamily: 'var(--font-hero)',
                            color: 'var(--gold)',
                            fontSize: 'clamp(1.2rem, 3.2vw, 1.55rem)',
                            lineHeight: 1.3,
                            letterSpacing: '0.5px',
                        }}
                    >
                        {t('closure_modal.title', { defaultValue: 'FGF WIKI will close on January 31, 2027' })}
                    </h2>
                </div>

                {/* Body */}
                <div
                    id="closure-modal-desc"
                    style={{
                        padding: 'clamp(1.1rem, 3vw, 1.6rem) clamp(1.25rem, 4vw, 2rem)',
                        overflowY: 'auto',
                        overscrollBehavior: 'contain',
                        color: 'var(--text-secondary)',
                        fontSize: 'clamp(0.88rem, 1.9vw, 0.96rem)',
                        lineHeight: 1.65,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.85rem',
                            background: 'rgba(212, 175, 55, 0.07)',
                            borderInlineStart: '3px solid var(--gold)',
                            padding: '0.85rem 1.1rem',
                            borderRadius: '4px',
                        }}
                    >
                        <Calendar size={20} aria-hidden="true" style={{ color: 'var(--gold-bright)', flexShrink: 0 }} />
                        <div>
                            <div
                                style={{
                                    color: 'var(--text-dim)',
                                    fontFamily: 'var(--font-label)',
                                    fontSize: '0.72rem',
                                    letterSpacing: '1px',
                                    textTransform: 'uppercase',
                                    marginBottom: '0.15rem',
                                }}
                            >
                                {t('closure_modal.date_label', { defaultValue: 'Scheduled closure date' })}
                            </div>
                            <div
                                style={{
                                    color: 'var(--text-primary)',
                                    fontFamily: 'var(--font-mono)',
                                    fontWeight: 700,
                                    fontSize: '1.05rem',
                                }}
                            >
                                {t('closure_modal.date_value', { defaultValue: 'January 31, 2027' })}
                            </div>
                        </div>
                    </div>

                    <p style={{ margin: 0, color: 'var(--text-primary)' }}>
                        {t('closure_modal.body_1', {
                            defaultValue:
                                'FGF WIKI will permanently shut down on January 31, 2027. Until that date, all guides, tier lists, and community tools remain accessible as usual.',
                        })}
                    </p>

                    <p style={{ margin: 0 }}>
                        {t('closure_modal.body_2', {
                            defaultValue:
                                'If you have saved personal notes, builds, or calculator data on the site, please make sure to back them up before the closing date.',
                        })}
                    </p>

                    <p
                        style={{
                            margin: 0,
                            color: 'var(--gold-bright)',
                            fontWeight: 500,
                        }}
                    >
                        {t('closure_modal.thanks', {
                            defaultValue:
                                'Thank you to the entire Foundation: Galactic Frontier community for your support and trust.',
                        })}
                    </p>
                </div>

                {/* Footer */}
                <div
                    style={{
                        padding: 'clamp(0.85rem, 2.5vw, 1.2rem) clamp(1.25rem, 4vw, 2rem)',
                        borderTop: '1px solid rgba(212, 175, 55, 0.2)',
                        background: 'rgba(6, 7, 12, 0.8)',
                        display: 'flex',
                        justifyContent: 'flex-end',
                    }}
                >
                    <button
                        ref={acknowledgeBtnRef}
                        type="button"
                        onClick={onClose}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            background: 'linear-gradient(135deg, var(--gold-bright) 0%, var(--gold) 100%)',
                            color: 'var(--bg-void, #060710)',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '0.72rem 1.6rem',
                            fontFamily: 'var(--font-label)',
                            fontSize: '0.88rem',
                            fontWeight: 'bold',
                            letterSpacing: '0.5px',
                            cursor: 'pointer',
                            boxShadow: '0 0 20px rgba(212, 175, 55, 0.35)',
                        }}
                    >
                        <span>{t('closure_modal.acknowledge_btn', { defaultValue: 'Continue to FGF WIKI' })}</span>
                        <ArrowRight size={16} aria-hidden="true" />
                    </button>
                </div>
            </div>
        </div>
    );
}

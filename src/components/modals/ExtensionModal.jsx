import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Download, Puzzle, Globe } from 'lucide-react';
import { ChromeWebStoreBadge } from '../common/ExtensionStoreBadges';

export default function ExtensionModal({ onClose }) {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState('chrome');

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="extension-modal-title"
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
                    maxWidth: '520px',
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
                    aria-label={t('gift_codes.cancel', 'Close')}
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
                        borderRadius: '6px'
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
                        <Puzzle size={24} />
                    </div>
                    <div>
                        <h2
                            id="extension-modal-title"
                            style={{
                                margin: 0,
                                fontSize: '1.25rem',
                                color: 'var(--text-primary)',
                                fontFamily: 'var(--font-hero)',
                                letterSpacing: '1px'
                            }}
                        >
                            {t('gift_codes.extension_modal_title', 'FGF Wiki Companion Extension')}
                        </h2>
                    </div>
                </div>

                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', lineHeight: '1.5', margin: '0 0 1.5rem 0' }}>
                    {t('gift_codes.extension_modal_desc', 'Get instant 1-click clipboard copy, smart redeemed tracking, and live unredeemed code alerts directly in your browser.')}
                </p>

                {/* Tabs for Chrome / Firefox */}
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                    <button
                        type="button"
                        onClick={() => setActiveTab('chrome')}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            padding: '0.5rem 1rem',
                            background: activeTab === 'chrome' ? 'rgba(201, 168, 76, 0.15)' : 'transparent',
                            border: '1px solid',
                            borderColor: activeTab === 'chrome' ? 'var(--gold)' : 'transparent',
                            borderRadius: '8px',
                            color: activeTab === 'chrome' ? 'var(--gold-bright)' : 'var(--text-secondary)',
                            fontWeight: '600',
                            fontSize: '0.85rem',
                            cursor: 'pointer'
                        }}
                    >
                        <Globe size={16} />
                        Google Chrome
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab('firefox')}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            padding: '0.5rem 1rem',
                            background: activeTab === 'firefox' ? 'rgba(201, 168, 76, 0.15)' : 'transparent',
                            border: '1px solid',
                            borderColor: activeTab === 'firefox' ? 'var(--gold)' : 'transparent',
                            borderRadius: '8px',
                            color: activeTab === 'firefox' ? 'var(--gold-bright)' : 'var(--text-secondary)',
                            fontWeight: '600',
                            fontSize: '0.85rem',
                            cursor: 'pointer'
                        }}
                    >
                        <Puzzle size={16} />
                        Mozilla Firefox
                    </button>
                </div>

                {/* Download / Install Buttons */}
                <div style={{ marginBottom: '1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {activeTab === 'chrome' && (
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <ChromeWebStoreBadge className="extension-modal-chrome-badge" />
                        </div>
                    )}

                    <a
                        href={activeTab === 'chrome' ? '/downloads/fgf-wiki-chrome.zip' : '/downloads/fgf-wiki-firefox.zip'}
                        download
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.6rem',
                            width: '100%',
                            padding: '0.85rem 1.25rem',
                            background: activeTab === 'chrome' ? 'rgba(201, 168, 76, 0.12)' : 'linear-gradient(135deg, var(--gold) 0%, #b8860b 100%)',
                            color: activeTab === 'chrome' ? 'var(--gold-bright)' : 'var(--bg-void)',
                            border: activeTab === 'chrome' ? '1px solid var(--gold)' : 'none',
                            borderRadius: '10px',
                            fontWeight: 'bold',
                            fontSize: '0.95rem',
                            textDecoration: 'none',
                            boxShadow: activeTab === 'chrome' ? 'none' : '0 4px 15px rgba(201, 168, 76, 0.3)',
                            transition: 'transform 0.2s',
                            boxSizing: 'border-box'
                        }}
                    >
                        <Download size={18} />
                        {activeTab === 'chrome' 
                            ? t('gift_codes.download_chrome_pkg', 'Download Chrome Extension Package (.zip)') 
                            : t('gift_codes.download_firefox_pkg', 'Download Firefox Extension Package (.zip)')}
                    </a>
                    <span style={{ display: 'block', marginTop: '0.2rem', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                        v1.0.0 • Manifest V3 • Ultra-light (39 KB)
                    </span>
                </div>

                {/* Step by step install guide */}
                <div style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    padding: '1.25rem'
                }}>
                    <h4 style={{ margin: '0 0 0.8rem 0', fontSize: '0.9rem', color: 'var(--gold-bright)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        {t('gift_codes.install_instructions_title', 'Quick 3-Step Installation')}
                    </h4>

                    {activeTab === 'chrome' ? (
                        <ol style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', lineHeight: '1.5' }}>
                            <li>
                                <strong>{t('gift_codes.chrome_step_1', 'Extract the downloaded ZIP file')}</strong> {t('gift_codes.chrome_step_1_sub', 'to any folder on your computer.')}
                            </li>
                            <li>
                                {t('gift_codes.chrome_step_2', 'In Chrome, navigate to')} <code style={{ color: 'var(--gold-bright)', background: 'var(--bg-void)', padding: '0.1rem 0.3rem', borderRadius: '4px' }}>chrome://extensions</code> {t('gift_codes.chrome_step_2_sub', 'and turn ON "Developer mode" in the top right.')}
                            </li>
                            <li>
                                {t('gift_codes.chrome_step_3', 'Click')} <strong>"Load unpacked"</strong> {t('gift_codes.chrome_step_3_sub', 'and select the extracted folder. Done!')}
                            </li>
                        </ol>
                    ) : (
                        <ol style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', lineHeight: '1.5' }}>
                            <li>
                                <strong>{t('gift_codes.firefox_step_1', 'Download and extract the ZIP file.')}</strong>
                            </li>
                            <li>
                                {t('gift_codes.firefox_step_2', 'In Firefox, navigate to')} <code style={{ color: 'var(--gold-bright)', background: 'var(--bg-void)', padding: '0.1rem 0.3rem', borderRadius: '4px' }}>about:debugging#/runtime/this-firefox</code>
                            </li>
                            <li>
                                {t('gift_codes.firefox_step_3', 'Click')} <strong>"Load Temporary Add-on..."</strong> {t('gift_codes.firefox_step_3_sub', 'and select manifest.json inside the extracted folder.')}
                            </li>
                        </ol>
                    )}
                </div>

                <div style={{ marginTop: '1.25rem', textAlign: 'center' }}>
                    <button
                        type="button"
                        onClick={onClose}
                        style={{
                            padding: '0.5rem 1.5rem',
                            background: 'transparent',
                            border: '1px solid var(--border)',
                            borderRadius: '8px',
                            color: 'var(--text-dim)',
                            fontSize: '0.85rem',
                            cursor: 'pointer'
                        }}
                    >
                        {t('gift_codes.close_btn', 'Close')}
                    </button>
                </div>
            </div>
        </div>
    );
}

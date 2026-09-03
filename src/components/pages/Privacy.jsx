import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import {
    ArrowLeft,
    ShieldCheck,
    Database,
    Users,
    Languages,
    Clock,
    UserCheck,
    Cookie,
    Mail,
    RefreshCw
} from 'lucide-react';
import { CONSENT_OPEN_EVENT } from '../../lib/consent.js';

const PANEL_STYLE = {
    padding: '1.5rem',
    borderRadius: '6px',
    border: '1px solid rgba(255, 255, 255, 0.08)'
};

const H2_STYLE = {
    fontFamily: 'var(--font-hero)',
    color: 'var(--gold-bright)',
    fontSize: '1.2rem',
    margin: '0 0 1rem 0',
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem'
};

const ITEM_STYLE = {
    background: 'rgba(255, 255, 255, 0.02)',
    padding: '0.9rem 1.1rem',
    borderRadius: '4px',
    border: '1px solid rgba(255, 255, 255, 0.05)'
};

function DataItem({ title, children }) {
    return (
        <div style={ITEM_STYLE}>
            <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.25rem' }}>
                {title}
            </strong>
            <span>{children}</span>
        </div>
    );
}

export default function Privacy() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const handleBack = () => {
        if (window.history.length > 1) {
            navigate(-1);
        } else {
            navigate('/home');
        }
    };

    const openConsentSettings = () => {
        window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
    };

    return (
        <div style={{
            maxWidth: '920px',
            margin: '0 auto',
            padding: 'clamp(1rem, 3vw, 2.5rem) clamp(0.75rem, 2vw, 1.5rem)',
            color: 'var(--text-secondary)',
            fontSize: 'clamp(0.88rem, 1.8vw, 0.96rem)',
            lineHeight: 1.7
        }}>
            {/* Top Navigation */}
            <div style={{ marginBottom: '1.5rem' }}>
                <button
                    onClick={handleBack}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '4px',
                        color: 'var(--text-primary)',
                        padding: '0.5rem 1rem',
                        fontSize: '0.84rem',
                        fontFamily: 'var(--font-label)',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                    }}
                    aria-label={t('privacy_page.back_btn', 'Back')}
                >
                    <ArrowLeft size={16} />
                    <span>{t('privacy_page.back_btn', 'Back')}</span>
                </button>
            </div>

            {/* Header */}
            <div
                className="glass-panel"
                style={{
                    padding: 'clamp(1.5rem, 4vw, 2.25rem)',
                    borderRadius: '8px',
                    border: '1px solid rgba(212, 175, 55, 0.35)',
                    background: 'linear-gradient(180deg, rgba(16, 17, 24, 0.95) 0%, rgba(8, 9, 14, 0.98) 100%)',
                    marginBottom: '2rem'
                }}
            >
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    background: 'rgba(212, 175, 55, 0.12)',
                    border: '1px solid rgba(212, 175, 55, 0.35)',
                    color: 'var(--gold-bright)',
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 'bold',
                    letterSpacing: '0.5px',
                    padding: '3px 10px',
                    borderRadius: '3px',
                    marginBottom: '0.75rem'
                }}>
                    <ShieldCheck size={14} style={{ color: 'var(--gold-bright)' }} />
                    <span>{t('privacy_page.badge', 'Privacy & data')}</span>
                </div>

                <h1 style={{
                    fontFamily: 'var(--font-hero)',
                    color: 'var(--gold)',
                    fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
                    margin: '0 0 0.5rem 0',
                    fontWeight: 700,
                    letterSpacing: '0.5px',
                    lineHeight: 1.25
                }}>
                    {t('privacy_page.title', 'Privacy policy')}
                </h1>

                <p style={{
                    margin: 0,
                    color: 'var(--text-dim)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem'
                }}>
                    {t('privacy_page.last_updated', 'Last updated: September 3, 2026')}
                </p>
            </div>

            {/* Intro */}
            <div style={{
                background: 'rgba(212, 175, 55, 0.05)',
                borderLeft: '4px solid var(--gold)',
                padding: '1.25rem 1.5rem',
                borderRadius: '0 6px 6px 0',
                marginBottom: '2.5rem',
                color: 'var(--text-primary)'
            }}>
                <p style={{ margin: 0, fontSize: '0.95rem' }}>
                    {t('privacy_page.intro', 'FGF WIKI is a free, non-commercial fan project. We collect as little as possible: you can read every guide, tier list and calculator without an account and without being tracked. This page explains exactly what happens to the little data we do handle.')}
                </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                {/* Controller */}
                <div className="glass-panel" style={PANEL_STYLE}>
                    <h2 style={H2_STYLE}>
                        <ShieldCheck size={20} style={{ color: 'var(--gold)' }} />
                        <span>{t('privacy_page.controller_title', '1. Who is responsible')}</span>
                    </h2>
                    <p style={{ margin: 0 }}>
                        {t('privacy_page.controller_desc', 'FGF WIKI is run by a single volunteer player from the community, with no company behind it and no revenue beyond a partner link that helps cover hosting. For any question about your data, write to fgfwiki@gmail.com.')}
                    </p>
                </div>

                {/* What we collect */}
                <div className="glass-panel" style={PANEL_STYLE}>
                    <h2 style={H2_STYLE}>
                        <Database size={20} style={{ color: 'var(--accent-teal, #4ecdc4)' }} />
                        <span>{t('privacy_page.data_title', '2. What we collect')}</span>
                    </h2>
                    <p style={{ marginTop: 0 }}>
                        {t('privacy_page.data_intro', 'Nothing at all if you just read the wiki without signing in and refuse measurement. Everything below only happens when you choose a feature that needs it.')}
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                        <DataItem title={t('privacy_page.data_account_title', 'Your account')}>
                            {t('privacy_page.data_account_desc', 'If you sign in, Google Firebase Authentication gives us your email address and, for Google sign-in, your display name and profile picture. We use it only to know who you are when you post.')}
                        </DataItem>
                        <DataItem title={t('privacy_page.data_profile_title', 'Your commander profile')}>
                            {t('privacy_page.data_profile_desc', 'The nickname and server number you choose, plus any calculator settings you save. Your nickname and server number appear publicly next to your comments and proposals.')}
                        </DataItem>
                        <DataItem title={t('privacy_page.data_analytics_title', 'Audience measurement')}>
                            {t('privacy_page.data_analytics_desc', 'Only if you accept it: Vercel Web Analytics counts page views without cookies and without building a profile of you. Refusing it changes nothing else on the site.')}
                        </DataItem>
                        <DataItem title={t('privacy_page.data_storage_title', 'Data kept on your device')}>
                            {t('privacy_page.data_storage_desc', 'Your language, your favourites, your privacy choice and a cache of translations stay in your browser. They never reach our servers and you can clear them at any time from your browser settings.')}
                        </DataItem>
                    </div>
                </div>

                {/* Third parties */}
                <div className="glass-panel" style={PANEL_STYLE}>
                    <h2 style={H2_STYLE}>
                        <Users size={20} style={{ color: 'var(--gold)' }} />
                        <span>{t('privacy_page.third_title', '3. Who else is involved')}</span>
                    </h2>
                    <p style={{ margin: 0 }}>
                        {t('privacy_page.third_desc', 'Google (Firebase) hosts the sign-in system and the database. Vercel hosts the site and, with your consent, measures audience. Instant Gaming provides the partner banner. We never sell your data and we never share it for advertising.')}
                    </p>
                </div>

                {/* Translation feature */}
                <div className="glass-panel" style={PANEL_STYLE}>
                    <h2 style={H2_STYLE}>
                        <Languages size={20} style={{ color: 'var(--accent-teal, #4ecdc4)' }} />
                        <span>{t('privacy_page.translation_title', '4. The Translate button')}</span>
                    </h2>
                    <p style={{ margin: 0 }}>
                        {t('privacy_page.translation_desc', 'When you press Translate under a comment, the text of that comment is sent to the Google Cloud Translation service so it can be translated. Nothing is sent until you press the button, and the result is cached in your own browser.')}
                    </p>
                </div>

                {/* Retention */}
                <div className="glass-panel" style={PANEL_STYLE}>
                    <h2 style={H2_STYLE}>
                        <Clock size={20} style={{ color: 'var(--gold)' }} />
                        <span>{t('privacy_page.retention_title', '5. How long we keep it')}</span>
                    </h2>
                    <p style={{ margin: 0 }}>
                        {t('privacy_page.retention_desc', 'Your profile and your posts stay as long as your account exists, because comments and proposals are part of a public discussion. Delete a comment and it is removed immediately. Ask us to delete your account and everything attached to it goes with it.')}
                    </p>
                </div>

                {/* Rights */}
                <div className="glass-panel" style={PANEL_STYLE}>
                    <h2 style={H2_STYLE}>
                        <UserCheck size={20} style={{ color: 'var(--accent-teal, #4ecdc4)' }} />
                        <span>{t('privacy_page.rights_title', '6. Your rights')}</span>
                    </h2>
                    <p style={{ margin: 0 }}>
                        {t('privacy_page.rights_desc', 'You can ask for a copy of your data, correct it, or have it erased, and you can object to how we use it. Write to fgfwiki@gmail.com and we will answer within one month. If you live in the EU or the UK and you are unhappy with our answer, you can complain to your national data protection authority.')}
                    </p>
                </div>

                {/* Cookies & storage */}
                <div className="glass-panel" style={PANEL_STYLE}>
                    <h2 style={H2_STYLE}>
                        <Cookie size={20} style={{ color: 'var(--gold)' }} />
                        <span>{t('privacy_page.cookies_title', '7. Cookies and your choice')}</span>
                    </h2>
                    <p style={{ marginTop: 0 }}>
                        {t('privacy_page.cookies_desc', 'We use no advertising cookies and no third-party trackers. What we store on your device is either needed to run the site or, in the case of measurement, subject to your consent. You can change your mind whenever you like.')}
                    </p>
                    <button
                        type="button"
                        onClick={openConsentSettings}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: 'transparent',
                            border: '1px solid var(--gold)',
                            color: 'var(--gold)',
                            padding: '0.55rem 1.1rem',
                            borderRadius: '6px',
                            fontSize: '0.85rem',
                            fontFamily: 'var(--font-label)',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}
                    >
                        <RefreshCw size={15} />
                        {t('privacy_page.cookies_manage', 'Change my privacy choice')}
                    </button>
                </div>

                {/* Changes */}
                <div className="glass-panel" style={PANEL_STYLE}>
                    <h2 style={H2_STYLE}>
                        <RefreshCw size={20} style={{ color: 'var(--accent-teal, #4ecdc4)' }} />
                        <span>{t('privacy_page.changes_title', '8. Changes to this policy')}</span>
                    </h2>
                    <p style={{ margin: 0 }}>
                        {t('privacy_page.changes_desc', 'If we add a feature that handles data differently, we will update this page and change the date at the top. If the change affects what you consented to, we will ask you again.')}
                    </p>
                </div>

                {/* Contact */}
                <div className="glass-panel" style={PANEL_STYLE}>
                    <h2 style={H2_STYLE}>
                        <Mail size={20} style={{ color: 'var(--gold)' }} />
                        <span>{t('privacy_page.contact_title', '9. Contact')}</span>
                    </h2>
                    <p style={{ margin: 0 }}>
                        {t('privacy_page.contact_desc', 'Questions, corrections, deletion requests: fgfwiki@gmail.com. You can also reach us on the community Discord.')}
                    </p>
                </div>
            </div>
        </div>
    );
}

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    BrainCircuit, ScanLine, Swords, Globe, LineChart, CalendarCheck, BarChart3,
    Trophy, Crown, MessageCircle, Zap, ChevronDown, Sparkles,
    Shield, User, XCircle, Users, Target, Video, ListChecks, ShieldCheck,
    UserCheck, UserPlus, Server, Megaphone, BellRing, Medal, Smartphone,
    LogIn, Link2, Tag, Gauge, Lock, EyeOff, Accessibility, Gift, Award, Bot
} from 'lucide-react';
import { DISCORD_INVITE_URL, GUILD_TOOL_URL } from '../../lib/constants.js';
import './GuildTool.css';

const COMPARISON_ROWS = [
    { icon: Users, n: 1 },
    { icon: Swords, n: 2 },
    { icon: Target, n: 3 },
    { icon: Globe, n: 4 },
    { icon: CalendarCheck, n: 5 },
    { icon: UserPlus, n: 6 },
    { icon: BellRing, n: 7 }
];

const AI_POINTS = [
    { icon: Video, key: 'ai_p1', color: 'gt-icon-purple' },
    { icon: ScanLine, key: 'ai_p2', color: 'gt-icon-gold' },
    { icon: ListChecks, key: 'ai_p3', color: 'gt-icon-cyan' },
    { icon: ShieldCheck, key: 'ai_p4', color: 'gt-icon-green' }
];

const COMMAND_POINTS = [
    { icon: BarChart3, key: 'cmd_p1' },
    { icon: Globe, key: 'cmd_p2' },
    { icon: LineChart, key: 'cmd_p3' }
];

const EVENT_POINTS = [
    { icon: Trophy, key: 'ev_p1' },
    { icon: Shield, key: 'ev_p2' },
    { icon: Target, key: 'ev_p3' },
    { icon: BellRing, key: 'ev_p4' }
];

const PORTAL_POINTS = [
    { icon: LineChart, key: 'pt_p1', color: 'gt-icon-cyan' },
    { icon: Medal, key: 'pt_p2', color: 'gt-icon-gold' },
    { icon: CalendarCheck, key: 'pt_p3', color: 'gt-icon-green' },
    { icon: Smartphone, key: 'pt_p4', color: 'gt-icon-purple' }
];

const BOT_POINTS = [
    { icon: UserCheck, key: 'bot_p1' },
    { icon: UserPlus, key: 'bot_p2' },
    { icon: Server, key: 'bot_p3' },
    { icon: Megaphone, key: 'bot_p4' }
];

const PLAYER_COMMANDS = [
    '/myinfo', '/profile', '/update-stats', '/timezone', '/challenges',
    '/mystats', '/top', '/absent', '/absence', '/absences'
];

const OFFICER_COMMANDS = [
    '/setup-server', '/invite', '/call-to-arms', '/verifications', '/reconcile-roles'
];

const STEPS = [
    { icon: LogIn, n: 1 },
    { icon: Crown, n: 2 },
    { icon: Link2, n: 3 }
];

const TRUST_POINTS = [
    { icon: Gauge, n: 1 },
    { icon: Lock, n: 2 },
    { icon: EyeOff, n: 3 },
    { icon: Accessibility, n: 4 }
];

const FAQ_COUNT = 8;

function SectionLabel({ children }) {
    return (
        <div className="gt-section-label">
            <span>{children}</span>
        </div>
    );
}

function SectionTitle({ titleKey, subtitleKey }) {
    const { t } = useTranslation();
    return (
        <div className="gt-section-head">
            <h2 className="gt-section-title">{t(titleKey)}</h2>
            {subtitleKey && <p className="gt-section-subtitle">{t(subtitleKey)}</p>}
        </div>
    );
}

function FaqItem({ qKey, aKey }) {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    return (
        <div className={`gt-faq-item ${open ? 'open' : ''}`}>
            <button type="button" className="gt-faq-question" onClick={() => setOpen(o => !o)} aria-expanded={open}>
                <span>{t(qKey)}</span>
                <ChevronDown size={18} className="gt-faq-chevron" aria-hidden="true" />
            </button>
            {open && <div className="gt-faq-answer">{t(aKey)}</div>}
        </div>
    );
}

function PillarList({ points }) {
    const { t } = useTranslation();
    return (
        <div className="gt-pillar-list">
            {points.map(({ icon: Icon, key }) => (
                <div key={key} className="gt-pillar-item">
                    <div className="gt-pillar-icon" aria-hidden="true"><Icon size={16} /></div>
                    <div>
                        <h4>{t(`guild_tool.${key}_title`)}</h4>
                        <p>{t(`guild_tool.${key}_desc`)}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

function SubfeatureGrid({ points }) {
    const { t } = useTranslation();
    return (
        <div className="gt-bento-subgrid">
            {points.map(({ icon: Icon, key, color }) => (
                <div key={key} className="gt-subfeature-card">
                    <div className="gt-subfeature-head">
                        <Icon size={16} className={color} aria-hidden="true" />
                        <h4>{t(`guild_tool.${key}_title`)}</h4>
                    </div>
                    <p>{t(`guild_tool.${key}_desc`)}</p>
                </div>
            ))}
        </div>
    );
}

function CtaRow() {
    const { t } = useTranslation();
    return (
        <div className="gt-hero-cta-row">
            <a className="gt-btn gt-btn-primary gt-btn-lg" href={GUILD_TOOL_URL} target="_blank" rel="noopener noreferrer">
                <Crown size={18} aria-hidden="true" />
                <span>{t('guild_tool.cta_primary')}</span>
            </a>
            <a className="gt-btn gt-btn-discord" href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" />
                <span>{t('guild_tool.cta_secondary')}</span>
            </a>
        </div>
    );
}

export default function GuildTool() {
    const { t } = useTranslation();

    return (
        <div className="gt-page">
            {/* ── 1. HERO ── */}
            <section className="gt-hero">
                <div className="gt-hero-glow" aria-hidden="true" />
                <div className="gt-hero-inner">
                    <div className="gt-hero-badge">
                        <Sparkles size={14} className="gt-sparkle-icon" aria-hidden="true" />
                        <span>{t('guild_tool.hero_kicker')}</span>
                    </div>

                    <h1 className="gt-hero-title">
                        {t('guild_tool.hero_title').split('\n').map((line, i) => (
                            <React.Fragment key={i}>
                                {i > 0 && <br />}
                                {line}
                            </React.Fragment>
                        ))}
                    </h1>

                    <p className="gt-hero-subtitle">{t('guild_tool.hero_subtitle')}</p>

                    <CtaRow />
                    <p className="gt-hero-note">{t('guild_tool.hero_cta_note')}</p>
                </div>
            </section>

            {/* ── 2. TRUE FACTS BAND ── */}
            <section className="gt-stats-section">
                <div className="gt-container">
                    <div className="gt-stats-grid">
                        {[1, 2, 3, 4].map(n => (
                            <div key={n} className={`gt-stat-card ${n % 2 === 0 ? 'highlight' : ''}`}>
                                <div className="gt-stat-val">{t(`guild_tool.stat${n}_val`)}</div>
                                <div className="gt-stat-lbl">{t(`guild_tool.stat${n}_lbl`)}</div>
                                <div className="gt-stat-sub">{t(`guild_tool.stat${n}_sub`)}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 3. SPREADSHEETS VS FGF GUILD MANAGEMENT ── */}
            <section className="gt-section gt-section-alt">
                <div className="gt-container">
                    <SectionLabel>{t('guild_tool.comparison_tag')}</SectionLabel>
                    <SectionTitle
                        titleKey="guild_tool.comparison_title"
                        subtitleKey="guild_tool.comparison_subtitle"
                    />

                    <div className="gt-comparison-wrap">
                        <div className="gt-comparison-header">
                            <div className="gt-comp-col-task">{t('guild_tool.comp_th_task')}</div>
                            <div className="gt-comp-col-old">{t('guild_tool.comp_th_old')}</div>
                            <div className="gt-comp-col-new">{t('guild_tool.comp_th_new')}</div>
                        </div>
                        <div className="gt-comparison-body">
                            {COMPARISON_ROWS.map(({ icon: Icon, n }) => (
                                <div key={n} className="gt-comp-row">
                                    <div className="gt-comp-col-task">
                                        <div className="gt-comp-task-icon" aria-hidden="true">
                                            <Icon size={16} />
                                        </div>
                                        <span>{t(`guild_tool.comp${n}_task`)}</span>
                                    </div>
                                    <div className="gt-comp-col-old">
                                        <div className="gt-comp-badge-old">
                                            <XCircle size={15} className="gt-icon-cross" aria-hidden="true" />
                                            <span>{t(`guild_tool.comp${n}_old`)}</span>
                                        </div>
                                    </div>
                                    <div className="gt-comp-col-new">
                                        <div className="gt-comp-badge-new">
                                            <Zap size={15} className="gt-icon-zap" aria-hidden="true" />
                                            <span>{t(`guild_tool.comp${n}_new`)}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 4. PILLARS: AI SCANNERS, COMMAND, EVENTS, PLAYER PORTAL ── */}
            <section className="gt-section">
                <div className="gt-container">
                    <SectionLabel>{t('guild_tool.pillars_tag')}</SectionLabel>
                    <SectionTitle
                        titleKey="guild_tool.pillars_title"
                        subtitleKey="guild_tool.pillars_subtitle"
                    />

                    <div className="gt-bento-grid">
                        {/* AI SCANNERS */}
                        <div className="gt-bento-card gt-bento-large">
                            <div className="gt-bento-top">
                                <span className="gt-bento-pill ai">
                                    <BrainCircuit size={14} aria-hidden="true" />
                                    {t('guild_tool.ai_badge')}
                                </span>
                            </div>
                            <h3 className="gt-bento-title">{t('guild_tool.ai_title')}</h3>
                            <p className="gt-bento-desc">{t('guild_tool.ai_desc')}</p>
                            <SubfeatureGrid points={AI_POINTS} />
                            <div className="gt-bento-shield-box">
                                <ScanLine size={18} className="gt-icon-green" aria-hidden="true" />
                                <div>
                                    <strong>{t('guild_tool.ai_cov_title')}</strong>
                                    <p>{t('guild_tool.ai_cov_desc')}</p>
                                </div>
                            </div>
                        </div>

                        {/* COMMAND */}
                        <div className="gt-bento-card">
                            <div className="gt-bento-top">
                                <span className="gt-bento-pill gold">
                                    <Swords size={14} aria-hidden="true" />
                                    {t('guild_tool.cmd_badge')}
                                </span>
                            </div>
                            <h3 className="gt-bento-title">{t('guild_tool.cmd_title')}</h3>
                            <p className="gt-bento-desc">{t('guild_tool.cmd_desc')}</p>
                            <PillarList points={COMMAND_POINTS} />
                        </div>

                        {/* EVENTS */}
                        <div className="gt-bento-card">
                            <div className="gt-bento-top">
                                <span className="gt-bento-pill purple">
                                    <Trophy size={14} aria-hidden="true" />
                                    {t('guild_tool.ev_badge')}
                                </span>
                            </div>
                            <h3 className="gt-bento-title">{t('guild_tool.ev_title')}</h3>
                            <p className="gt-bento-desc">{t('guild_tool.ev_desc')}</p>
                            <PillarList points={EVENT_POINTS} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 5. DISCORD BOT ── */}
            <section className="gt-section gt-section-alt" id="discord-bot">
                <div className="gt-container">
                    <SectionLabel>{t('guild_tool.bot_tag')}</SectionLabel>
                    <SectionTitle
                        titleKey="guild_tool.bot_title"
                        subtitleKey="guild_tool.bot_subtitle"
                    />

                    <div className="gt-bot-grid">
                        {BOT_POINTS.map(({ icon: Icon, key }) => (
                            <div key={key} className="gt-bot-card">
                                <div className="gt-bot-card-head">
                                    <div className="gt-bot-icon" aria-hidden="true"><Icon size={18} /></div>
                                    <h3 className="gt-bot-card-title">{t(`guild_tool.${key}_title`)}</h3>
                                </div>
                                <p className="gt-bot-desc">{t(`guild_tool.${key}_desc`)}</p>
                            </div>
                        ))}
                    </div>

                    <div className="gt-cmd-groups">
                        <div className="gt-cmd-group">
                            <div className="gt-cmd-group-head">
                                <User size={18} className="gt-icon-cyan" aria-hidden="true" />
                                <h3>{t('guild_tool.bot_players_title')}</h3>
                            </div>
                            <ul className="gt-cmd-chips">
                                {PLAYER_COMMANDS.map(cmd => (
                                    <li key={cmd}><code className="gt-bot-cmd">{cmd}</code></li>
                                ))}
                            </ul>
                            <p className="gt-bot-desc">{t('guild_tool.bot_players_desc')}</p>
                        </div>
                        <div className="gt-cmd-group">
                            <div className="gt-cmd-group-head">
                                <Crown size={18} className="gt-icon-gold" aria-hidden="true" />
                                <h3>{t('guild_tool.bot_officers_title')}</h3>
                            </div>
                            <ul className="gt-cmd-chips">
                                {OFFICER_COMMANDS.map(cmd => (
                                    <li key={cmd}><code className="gt-bot-cmd">{cmd}</code></li>
                                ))}
                            </ul>
                            <p className="gt-bot-desc">{t('guild_tool.bot_officers_desc')}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 6. PLAYER PORTAL ── */}
            <section className="gt-section">
                <div className="gt-container">
                    <div className="gt-bento-card gt-bento-portal">
                        <div className="gt-bento-top">
                            <span className="gt-bento-pill cyan">
                                <Award size={14} aria-hidden="true" />
                                {t('guild_tool.portal_badge')}
                            </span>
                        </div>
                        <h3 className="gt-bento-title">{t('guild_tool.portal_title')}</h3>
                        <p className="gt-bento-desc">{t('guild_tool.portal_desc')}</p>
                        <SubfeatureGrid points={PORTAL_POINTS} />
                    </div>
                </div>
            </section>

            {/* ── 7. START IN 3 STEPS ── */}
            <section className="gt-section gt-section-alt" id="get-started">
                <div className="gt-container">
                    <SectionLabel>{t('guild_tool.steps_tag')}</SectionLabel>
                    <SectionTitle
                        titleKey="guild_tool.steps_title"
                        subtitleKey="guild_tool.steps_subtitle"
                    />

                    <ol className="gt-steps">
                        {STEPS.map(({ icon: Icon, n }) => (
                            <li key={n} className="gt-step">
                                <div className="gt-step-num" aria-hidden="true">{n}</div>
                                <div className="gt-step-icon" aria-hidden="true"><Icon size={22} /></div>
                                <h3 className="gt-step-title">{t(`guild_tool.step${n}_title`)}</h3>
                                <p className="gt-step-desc">{t(`guild_tool.step${n}_desc`)}</p>
                            </li>
                        ))}
                    </ol>

                    <div className="gt-bot-banner">
                        <Tag size={22} className="gt-icon-gold" aria-hidden="true" />
                        <p>
                            <strong>{t('guild_tool.steps_tip_title')}</strong>{' '}
                            {t('guild_tool.steps_tip_desc')}
                        </p>
                    </div>
                </div>
            </section>

            {/* ── 8. SAFE, FAST, PRIVATE ── */}
            <section className="gt-section">
                <div className="gt-container">
                    <SectionLabel>{t('guild_tool.trust_tag')}</SectionLabel>
                    <SectionTitle
                        titleKey="guild_tool.trust_title"
                        subtitleKey="guild_tool.trust_subtitle"
                    />

                    <div className="gt-trust-grid">
                        {TRUST_POINTS.map(({ icon: Icon, n }) => (
                            <div key={n} className="gt-trust-card">
                                <div className="gt-pillar-icon" aria-hidden="true"><Icon size={18} /></div>
                                <h3>{t(`guild_tool.trust${n}_title`)}</h3>
                                <p>{t(`guild_tool.trust${n}_desc`)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 9. FREE. REALLY. ── */}
            <section className="gt-section gt-section-alt" id="free">
                <div className="gt-container">
                    <div className="gt-free-card">
                        <div className="gt-free-card-head">
                            <div className="gt-free-badge">
                                <Gift size={16} aria-hidden="true" />
                                <span>{t('guild_tool.free_tag')}</span>
                            </div>
                            <h2 className="gt-free-card-title">{t('guild_tool.free_title')}</h2>
                            <p className="gt-free-card-desc">{t('guild_tool.free_desc')}</p>
                        </div>
                        <div className="gt-hero-cta-row">
                            <a className="gt-btn gt-btn-primary" href={GUILD_TOOL_URL} target="_blank" rel="noopener noreferrer">
                                <Crown size={18} aria-hidden="true" />
                                <span>{t('guild_tool.cta_primary')}</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 10. FAQ ── */}
            <section className="gt-section">
                <div className="gt-container gt-container-narrow">
                    <SectionLabel>{t('guild_tool.faq_tag')}</SectionLabel>
                    <SectionTitle titleKey="guild_tool.faq_title" subtitleKey="guild_tool.faq_subtitle" />
                    <div className="gt-faq">
                        {Array.from({ length: FAQ_COUNT }, (_, i) => (
                            <FaqItem key={i} qKey={`guild_tool.q${i + 1}`} aKey={`guild_tool.a${i + 1}`} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 11. FINAL CTA ── */}
            <section className="gt-final">
                <div className="gt-final-glow" aria-hidden="true" />
                <div className="gt-final-inner">
                    <div className="gt-final-badge">
                        <Bot size={14} aria-hidden="true" />
                        <span>{t('guild_tool.cta_badge')}</span>
                    </div>
                    <h2 className="gt-final-title">{t('guild_tool.cta_title')}</h2>
                    <p className="gt-final-subtitle">{t('guild_tool.cta_subtitle')}</p>
                    <CtaRow />
                    <p className="gt-final-note">{t('guild_tool.cta_note')}</p>
                </div>
            </section>
        </div>
    );
}

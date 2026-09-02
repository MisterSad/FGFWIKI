import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    BrainCircuit, ScanLine, Swords, Globe, LineChart,
    CalendarCheck, BarChart3, ShieldAlert,
    Trophy, CheckCircle2, Crown, Star, MessageCircle,
    Zap, Clock, ChevronDown, Sparkles, Shield, User, Play,
    Copy, Check, ExternalLink, Target, ShieldCheck,
    XCircle, CheckCheck, TrendingUp, Users, Coffee, Heart, Server,
    Landmark, CreditCard, Gift, Lock, Key, Scroll, UserCheck,
    EyeOff, FileText, Fingerprint, Award, Layers
} from 'lucide-react';
import { DISCORD_INVITE_URL, GUILD_TOOL_URL } from '../../lib/constants.js';
import './GuildTool.css';

const DEMO_ACCOUNTS = [
    {
        id: 'DemoAdmin',
        password: 'demo1234',
        icon: Shield,
        badgeKey: 'guild_tool.demo_admin_badge',
        nameKey: 'guild_tool.demo_admin_name',
        descKey: 'guild_tool.demo_admin_desc',
        featureKeys: [
            'guild_tool.demo_feat_admin_1',
            'guild_tool.demo_feat_admin_2',
            'guild_tool.demo_feat_admin_3',
            'guild_tool.demo_feat_admin_4',
            'guild_tool.demo_feat_admin_5',
            'guild_tool.demo_feat_admin_6'
        ]
    },
    {
        id: 'DemoPlayer',
        password: 'demo1234',
        icon: User,
        badgeKey: 'guild_tool.demo_player_badge',
        nameKey: 'guild_tool.demo_player_name',
        descKey: 'guild_tool.demo_player_desc',
        featureKeys: [
            'guild_tool.demo_feat_player_1',
            'guild_tool.demo_feat_player_2',
            'guild_tool.demo_feat_player_3',
            'guild_tool.demo_feat_player_4',
            'guild_tool.demo_feat_player_5'
        ]
    },
];

const COMPARISON_ROWS = [
    {
        icon: Users,
        taskKey: 'guild_tool.comp1_task',
        oldKey: 'guild_tool.comp1_old',
        newKey: 'guild_tool.comp1_new'
    },
    {
        icon: Swords,
        taskKey: 'guild_tool.comp2_task',
        oldKey: 'guild_tool.comp2_old',
        newKey: 'guild_tool.comp2_new'
    },
    {
        icon: Target,
        taskKey: 'guild_tool.comp3_task',
        oldKey: 'guild_tool.comp3_old',
        newKey: 'guild_tool.comp3_new'
    },
    {
        icon: Globe,
        taskKey: 'guild_tool.comp4_task',
        oldKey: 'guild_tool.comp4_old',
        newKey: 'guild_tool.comp4_new'
    },
    {
        icon: CalendarCheck,
        taskKey: 'guild_tool.comp5_task',
        oldKey: 'guild_tool.comp5_old',
        newKey: 'guild_tool.comp5_new'
    },
    {
        icon: BarChart3,
        taskKey: 'guild_tool.comp6_task',
        oldKey: 'guild_tool.comp6_old',
        newKey: 'guild_tool.comp6_new'
    }
];

const TESTIMONIALS = [
    { quoteKey: 'guild_tool.t1_quote', roleKey: 'guild_tool.t1_role', icon: Crown },
    { quoteKey: 'guild_tool.t2_quote', roleKey: 'guild_tool.t2_role', icon: Swords },
    { quoteKey: 'guild_tool.t3_quote', roleKey: 'guild_tool.t3_role', icon: Star },
];

const FAQ = [
    { qKey: 'guild_tool.q1', aKey: 'guild_tool.a1' },
    { qKey: 'guild_tool.q2', aKey: 'guild_tool.a2' },
    { qKey: 'guild_tool.q7', aKey: 'guild_tool.a7' },
    { qKey: 'guild_tool.q3', aKey: 'guild_tool.a3' },
    { qKey: 'guild_tool.q4', aKey: 'guild_tool.a4' },
    { qKey: 'guild_tool.q5', aKey: 'guild_tool.a5' },
    { qKey: 'guild_tool.q6', aKey: 'guild_tool.a6' },
];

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
                <ChevronDown size={18} className="gt-faq-chevron" />
            </button>
            {open && <div className="gt-faq-answer">{t(aKey)}</div>}
        </div>
    );
}

function CopyBadge({ text, label }) {
    const { t } = useTranslation();
    const [copied, setCopied] = useState(false);

    const handleCopy = (e) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            type="button"
            className={`gt-copy-btn ${copied ? 'copied' : ''}`}
            onClick={handleCopy}
            title={copied ? t('guild_tool.demo_copied') : `${t('guild_tool.demo_copy')} ${label || text}`}
        >
            <code>{text}</code>
            <span className="gt-copy-icon">
                {copied ? <Check size={13} className="gt-icon-success" /> : <Copy size={13} />}
            </span>
            {copied && <span className="gt-copied-toast">{t('guild_tool.demo_copied')}</span>}
        </button>
    );
}

export default function GuildTool() {
    const { t } = useTranslation();

    return (
        <div className="gt-page">
            {/* ── 1. HERO HEADER ── */}
            <section className="gt-hero">
                <div className="gt-hero-glow" aria-hidden="true" />
                <div className="gt-hero-inner">
                    <div className="gt-hero-badge">
                        <Sparkles size={14} className="gt-sparkle-icon" />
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

                    <p className="gt-hero-subtitle">
                        {t('guild_tool.hero_subtitle')}
                    </p>

                    <div className="gt-hero-cta-row">
                        <a className="gt-btn gt-btn-primary" href="#demo">
                            <Play size={18} />
                            <span>{t('guild_tool.hero_cta_demo')}</span>
                        </a>
                        <a className="gt-btn gt-btn-discord" href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
                            <MessageCircle size={18} />
                            <span>{t('guild_tool.hero_cta_discord')}</span>
                        </a>
                    </div>

                    <div className="gt-hero-badges">
                        <span className="gt-badge"><ShieldCheck size={14} />{t('guild_tool.badge_leader_hall')}</span>
                        <span className="gt-badge"><ScanLine size={14} />{t('guild_tool.badge_ocr')}</span>
                        <span className="gt-badge"><Swords size={14} />{t('guild_tool.badge_matrix')}</span>
                        <span className="gt-badge"><Globe size={14} />{t('guild_tool.badge_timezone')}</span>
                        <span className="gt-badge"><LineChart size={14} />{t('guild_tool.badge_portal')}</span>
                        <span className="gt-badge"><MessageCircle size={14} />{t('guild_tool.badge_bot')}</span>
                    </div>
                </div>
            </section>

            {/* ── 2. KEY STATS & PROOF ── */}
            <section className="gt-stats-section">
                <div className="gt-container">
                    <div className="gt-stats-grid">
                        <div className="gt-stat-card">
                            <div className="gt-stat-val">{t('guild_tool.stat1_val')}</div>
                            <div className="gt-stat-lbl">{t('guild_tool.stat1_lbl')}</div>
                            <div className="gt-stat-sub">{t('guild_tool.stat1_sub')}</div>
                        </div>
                        <div className="gt-stat-card highlight">
                            <div className="gt-stat-val">{t('guild_tool.stat2_val')}</div>
                            <div className="gt-stat-lbl">{t('guild_tool.stat2_lbl')}</div>
                            <div className="gt-stat-sub">{t('guild_tool.stat2_sub')}</div>
                        </div>
                        <div className="gt-stat-card">
                            <div className="gt-stat-val">{t('guild_tool.stat3_val')}</div>
                            <div className="gt-stat-lbl">{t('guild_tool.stat3_lbl')}</div>
                            <div className="gt-stat-sub">{t('guild_tool.stat3_sub')}</div>
                        </div>
                        <div className="gt-stat-card highlight">
                            <div className="gt-stat-val">{t('guild_tool.stat4_val')}</div>
                            <div className="gt-stat-lbl">{t('guild_tool.stat4_lbl')}</div>
                            <div className="gt-stat-sub">{t('guild_tool.stat4_sub')}</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 3. COMPARISON TABLE: EXCEL VS FGF GUILD TOOL ── */}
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
                            {COMPARISON_ROWS.map((row, idx) => {
                                const Icon = row.icon;
                                return (
                                    <div key={idx} className="gt-comp-row">
                                        <div className="gt-comp-col-task">
                                            <div className="gt-comp-task-icon">
                                                <Icon size={16} />
                                            </div>
                                            <span>{t(row.taskKey)}</span>
                                        </div>
                                        <div className="gt-comp-col-old">
                                            <div className="gt-comp-badge-old">
                                                <XCircle size={15} className="gt-icon-cross" />
                                                <span>{t(row.oldKey)}</span>
                                            </div>
                                        </div>
                                        <div className="gt-comp-col-new">
                                            <div className="gt-comp-badge-new">
                                                <Zap size={15} className="gt-icon-zap" />
                                                <span>{t(row.newKey)}</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 4. 4 STRATEGIC PILLARS / BENTO SHOWCASE ── */}
            <section className="gt-section">
                <div className="gt-container">
                    <SectionLabel>{t('guild_tool.bento_tag')}</SectionLabel>
                    <SectionTitle
                        titleKey="guild_tool.bento_title"
                        subtitleKey="guild_tool.bento_subtitle"
                    />

                    <div className="gt-bento-grid">
                        {/* PILLAR 1: OCR AI VISION */}
                        <div className="gt-bento-card gt-bento-large gt-bento-ai">
                            <div className="gt-bento-top">
                                <span className="gt-bento-pill ai">
                                    <BrainCircuit size={14} />
                                    {t('guild_tool.ocr_badge')}
                                </span>
                            </div>
                            <h3 className="gt-bento-title">{t('guild_tool.ocr_title')}</h3>
                            <p className="gt-bento-desc">{t('guild_tool.ocr_desc')}</p>

                            <div className="gt-bento-subgrid">
                                <div className="gt-subfeature-card">
                                    <div className="gt-subfeature-head">
                                        <ScanLine size={16} className="gt-icon-gold" />
                                        <h4>{t('guild_tool.ocr_roster_title')}</h4>
                                    </div>
                                    <p>{t('guild_tool.ocr_roster_items')}</p>
                                </div>
                                <div className="gt-subfeature-card">
                                    <div className="gt-subfeature-head">
                                        <Swords size={16} className="gt-icon-cyan" />
                                        <h4>{t('guild_tool.ocr_events_title')}</h4>
                                    </div>
                                    <p>{t('guild_tool.ocr_events_items')}</p>
                                </div>
                                <div className="gt-subfeature-card">
                                    <div className="gt-subfeature-head">
                                        <Play size={16} className="gt-icon-purple" />
                                        <h4>{t('guild_tool.ocr_video_title')}</h4>
                                    </div>
                                    <p>{t('guild_tool.ocr_video_desc')}</p>
                                </div>
                                <div className="gt-subfeature-card">
                                    <div className="gt-subfeature-head">
                                        <Award size={16} className="gt-icon-gold" />
                                        <h4>{t('guild_tool.ocr_ranks_title')}</h4>
                                    </div>
                                    <p>{t('guild_tool.ocr_ranks_desc')}</p>
                                </div>
                            </div>

                            <div className="gt-bento-shield-box">
                                <ShieldCheck size={18} className="gt-icon-green" />
                                <div>
                                    <strong>{t('guild_tool.ocr_shield_title')}</strong>
                                    <p>{t('guild_tool.ocr_shield_desc')}</p>
                                </div>
                            </div>
                        </div>

                        {/* PILLAR 2: MILITARY MATRIX & TIMEZONE COVERAGE */}
                        <div className="gt-bento-card gt-bento-matrix">
                            <div className="gt-bento-top">
                                <span className="gt-bento-pill gold">
                                    <Swords size={14} />
                                    {t('guild_tool.matrix_badge')}
                                </span>
                            </div>
                            <h3 className="gt-bento-title">{t('guild_tool.matrix_title')}</h3>
                            <p className="gt-bento-desc">{t('guild_tool.matrix_desc')}</p>

                            <div className="gt-pillar-list">
                                <div className="gt-pillar-item">
                                    <div className="gt-pillar-icon"><BarChart3 size={16} /></div>
                                    <div>
                                        <h4>{t('guild_tool.matrix_f1_title')}</h4>
                                        <p>{t('guild_tool.matrix_f1_desc')}</p>
                                    </div>
                                </div>
                                <div className="gt-pillar-item">
                                    <div className="gt-pillar-icon"><Target size={16} /></div>
                                    <div>
                                        <h4>{t('guild_tool.matrix_f2_title')}</h4>
                                        <p>{t('guild_tool.matrix_f2_desc')}</p>
                                    </div>
                                </div>
                                <div className="gt-pillar-item">
                                    <div className="gt-pillar-icon"><Globe size={16} /></div>
                                    <div>
                                        <h4>{t('guild_tool.matrix_f3_title')}</h4>
                                        <p>{t('guild_tool.matrix_f3_desc')}</p>
                                    </div>
                                </div>
                                <div className="gt-pillar-item">
                                    <div className="gt-pillar-icon"><TrendingUp size={16} /></div>
                                    <div>
                                        <h4>{t('guild_tool.matrix_f4_title')}</h4>
                                        <p>{t('guild_tool.matrix_f4_desc')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* PILLAR 3: PLAYER PORTAL */}
                        <div className="gt-bento-card gt-bento-portal">
                            <div className="gt-bento-top">
                                <span className="gt-bento-pill cyan">
                                    <LineChart size={14} />
                                    {t('guild_tool.portal_badge')}
                                </span>
                            </div>
                            <h3 className="gt-bento-title">{t('guild_tool.portal_title')}</h3>
                            <p className="gt-bento-desc">{t('guild_tool.portal_desc')}</p>

                            <div className="gt-pillar-list">
                                <div className="gt-pillar-item">
                                    <div className="gt-pillar-icon"><LineChart size={16} /></div>
                                    <div>
                                        <h4>{t('guild_tool.portal_f1_title')}</h4>
                                        <p>{t('guild_tool.portal_f1_desc')}</p>
                                    </div>
                                </div>
                                <div className="gt-pillar-item">
                                    <div className="gt-pillar-icon"><Shield size={16} /></div>
                                    <div>
                                        <h4>{t('guild_tool.portal_f2_title')}</h4>
                                        <p>{t('guild_tool.portal_f2_desc')}</p>
                                    </div>
                                </div>
                                <div className="gt-pillar-item">
                                    <div className="gt-pillar-icon"><CalendarCheck size={16} /></div>
                                    <div>
                                        <h4>{t('guild_tool.portal_f3_title')}</h4>
                                        <p>{t('guild_tool.portal_f3_desc')}</p>
                                    </div>
                                </div>
                                <div className="gt-pillar-item">
                                    <div className="gt-pillar-icon"><CheckCheck size={16} /></div>
                                    <div>
                                        <h4>{t('guild_tool.portal_f4_title')}</h4>
                                        <p>{t('guild_tool.portal_f4_desc')}</p>
                                    </div>
                                </div>
                                <div className="gt-pillar-item">
                                    <div className="gt-pillar-icon"><Award size={16} /></div>
                                    <div>
                                        <h4>{t('guild_tool.portal_f5_title')}</h4>
                                        <p>{t('guild_tool.portal_f5_desc')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* PILLAR 4: EVENTS, SHADOWFRONT & DISCIPLINE */}
                        <div className="gt-bento-card gt-bento-large gt-bento-events">
                            <div className="gt-bento-top">
                                <span className="gt-bento-pill purple">
                                    <Trophy size={14} />
                                    {t('guild_tool.events_badge')}
                                </span>
                            </div>
                            <h3 className="gt-bento-title">{t('guild_tool.events_title')}</h3>
                            <p className="gt-bento-desc">{t('guild_tool.events_desc')}</p>

                            <div className="gt-bento-subgrid">
                                <div className="gt-subfeature-card">
                                    <div className="gt-subfeature-head">
                                        <Trophy size={16} className="gt-icon-gold" />
                                        <h4>{t('guild_tool.events_f1_title')}</h4>
                                    </div>
                                    <p>{t('guild_tool.events_f1_desc')}</p>
                                </div>
                                <div className="gt-subfeature-card">
                                    <div className="gt-subfeature-head">
                                        <ShieldAlert size={16} className="gt-icon-purple" />
                                        <h4>{t('guild_tool.events_f2_title')}</h4>
                                    </div>
                                    <p>{t('guild_tool.events_f2_desc')}</p>
                                </div>
                            </div>

                            <div className="gt-bento-shield-box discord-box">
                                <MessageCircle size={18} className="gt-icon-discord" />
                                <div>
                                    <strong>{t('guild_tool.events_f3_title')}</strong>
                                    <p>{t('guild_tool.events_f3_desc')}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 5. NATIVE DISCORD BOT ── */}
            <section className="gt-section gt-section-alt" id="discord-bot">
                <div className="gt-container">
                    <SectionLabel>{t('guild_tool.bot_section_tag')}</SectionLabel>
                    <SectionTitle
                        titleKey="guild_tool.bot_section_title"
                        subtitleKey="guild_tool.bot_section_subtitle"
                    />

                    <div className="gt-bot-grid">
                        <div className="gt-bot-card">
                            <div className="gt-bot-card-head">
                                <div className="gt-bot-icon"><Key size={18} /></div>
                                <code className="gt-bot-cmd">{t('guild_tool.bot_cmd1_name')}</code>
                            </div>
                            <p className="gt-bot-desc">{t('guild_tool.bot_cmd1_desc')}</p>
                        </div>
                        <div className="gt-bot-card">
                            <div className="gt-bot-card-head">
                                <div className="gt-bot-icon"><User size={18} /></div>
                                <code className="gt-bot-cmd">{t('guild_tool.bot_cmd2_name')}</code>
                            </div>
                            <p className="gt-bot-desc">{t('guild_tool.bot_cmd2_desc')}</p>
                        </div>
                        <div className="gt-bot-card">
                            <div className="gt-bot-card-head">
                                <div className="gt-bot-icon"><Zap size={18} /></div>
                                <code className="gt-bot-cmd">{t('guild_tool.bot_cmd3_name')}</code>
                            </div>
                            <p className="gt-bot-desc">{t('guild_tool.bot_cmd3_desc')}</p>
                        </div>
                        <div className="gt-bot-card">
                            <div className="gt-bot-card-head">
                                <div className="gt-bot-icon"><Trophy size={18} /></div>
                                <code className="gt-bot-cmd">{t('guild_tool.bot_cmd4_name')}</code>
                            </div>
                            <p className="gt-bot-desc">{t('guild_tool.bot_cmd4_desc')}</p>
                        </div>
                        <div className="gt-bot-card">
                            <div className="gt-bot-card-head">
                                <div className="gt-bot-icon"><Globe size={18} /></div>
                                <code className="gt-bot-cmd">{t('guild_tool.bot_cmd5_name')}</code>
                            </div>
                            <p className="gt-bot-desc">{t('guild_tool.bot_cmd5_desc')}</p>
                        </div>
                        <div className="gt-bot-card">
                            <div className="gt-bot-card-head">
                                <div className="gt-bot-icon"><CalendarCheck size={18} /></div>
                                <code className="gt-bot-cmd">{t('guild_tool.bot_cmd6_name')}</code>
                            </div>
                            <p className="gt-bot-desc">{t('guild_tool.bot_cmd6_desc')}</p>
                        </div>
                    </div>

                    <div className="gt-bot-banner">
                        <MessageCircle size={22} className="gt-icon-discord" />
                        <p>{t('guild_tool.bot_positioning')}</p>
                    </div>
                </div>
            </section>

            {/* ── 6. GUILD LEADER HALL: E2EE DIPLOMACY & TREATIES ── */}
            <section className="gt-section" id="leader-hall">
                <div className="gt-container">
                    <SectionLabel>{t('guild_tool.leader_hall_tag')}</SectionLabel>

                    <div className="gt-lh-header">
                        <div className="gt-lh-top-badge">
                            <Star size={13} fill="currentColor" />
                            <span>{t('guild_tool.leader_hall_new_badge')}</span>
                        </div>
                        <h2 className="gt-section-title">{t('guild_tool.leader_hall_title')}</h2>
                        <p className="gt-section-subtitle">{t('guild_tool.leader_hall_subtitle')}</p>
                    </div>

                    {/* Part A: 4-Space Command Architecture */}
                    <div className="gt-lh-block">
                        <div className="gt-lh-subhead">
                            <h3 className="gt-lh-subtitle">{t('guild_tool.lh_arch_title')}</h3>
                            <p className="gt-lh-subdesc">{t('guild_tool.lh_arch_subtitle')}</p>
                        </div>

                        <div className="gt-lh-spaces-grid">
                            {/* Space 1 */}
                            <div className="gt-lh-space-card">
                                <div className="gt-lh-space-head">
                                    <div className="gt-lh-space-icon globe">
                                        <Globe size={22} />
                                    </div>
                                    <div>
                                        <span className="gt-lh-space-tag">{t('guild_tool.lh_space1_tag')}</span>
                                        <h4 className="gt-lh-space-title">{t('guild_tool.lh_space1_title')}</h4>
                                    </div>
                                </div>
                                <p className="gt-lh-space-desc">{t('guild_tool.lh_space1_desc')}</p>
                                <ul className="gt-lh-space-list">
                                    <li>
                                        <CheckCircle2 size={15} className="gt-icon-gold" />
                                        <span>{t('guild_tool.lh_space1_f1')}</span>
                                    </li>
                                    <li>
                                        <CheckCircle2 size={15} className="gt-icon-gold" />
                                        <span>{t('guild_tool.lh_space1_f2')}</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Space 2 */}
                            <div className="gt-lh-space-card">
                                <div className="gt-lh-space-head">
                                    <div className="gt-lh-space-icon p2p">
                                        <UserCheck size={22} />
                                    </div>
                                    <div>
                                        <span className="gt-lh-space-tag">{t('guild_tool.lh_space2_tag')}</span>
                                        <h4 className="gt-lh-space-title">{t('guild_tool.lh_space2_title')}</h4>
                                    </div>
                                </div>
                                <p className="gt-lh-space-desc">{t('guild_tool.lh_space2_desc')}</p>
                                <ul className="gt-lh-space-list">
                                    <li>
                                        <CheckCircle2 size={15} className="gt-icon-cyan" />
                                        <span>{t('guild_tool.lh_space2_f1')}</span>
                                    </li>
                                    <li>
                                        <CheckCircle2 size={15} className="gt-icon-cyan" />
                                        <span>{t('guild_tool.lh_space2_f2')}</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Space 3 */}
                            <div className="gt-lh-space-card">
                                <div className="gt-lh-space-head">
                                    <div className="gt-lh-space-icon group">
                                        <Users size={22} />
                                    </div>
                                    <div>
                                        <span className="gt-lh-space-tag">{t('guild_tool.lh_space3_tag')}</span>
                                        <h4 className="gt-lh-space-title">{t('guild_tool.lh_space3_title')}</h4>
                                    </div>
                                </div>
                                <p className="gt-lh-space-desc">{t('guild_tool.lh_space3_desc')}</p>
                                <ul className="gt-lh-space-list">
                                    <li>
                                        <CheckCircle2 size={15} className="gt-icon-purple" />
                                        <span>{t('guild_tool.lh_space3_f1')}</span>
                                    </li>
                                    <li>
                                        <CheckCircle2 size={15} className="gt-icon-purple" />
                                        <span>{t('guild_tool.lh_space3_f2')}</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Space 4 */}
                            <div className="gt-lh-space-card r5-card">
                                <div className="gt-lh-space-head">
                                    <div className="gt-lh-space-icon summit">
                                        <Crown size={22} />
                                    </div>
                                    <div>
                                        <span className="gt-lh-space-tag">{t('guild_tool.lh_space4_tag')}</span>
                                        <h4 className="gt-lh-space-title">{t('guild_tool.lh_space4_title')}</h4>
                                    </div>
                                </div>
                                <p className="gt-lh-space-desc">{t('guild_tool.lh_space4_desc')}</p>
                                <ul className="gt-lh-space-list">
                                    <li>
                                        <CheckCircle2 size={15} className="gt-icon-gold" />
                                        <span>{t('guild_tool.lh_space4_f1')}</span>
                                    </li>
                                    <li>
                                        <CheckCircle2 size={15} className="gt-icon-gold" />
                                        <span>{t('guild_tool.lh_space4_f2')}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Part B: Bilateral Diplomatic Treaties System */}
                    <div className="gt-lh-block">
                        <div className="gt-lh-treaty-grid">
                            <div className="gt-lh-treaty-info">
                                <span className="gt-bento-pill gold">
                                    <Scroll size={14} />
                                    {t('guild_tool.lh_treaty_badge')}
                                </span>
                                <h3 className="gt-lh-treaty-title">{t('guild_tool.lh_treaty_title')}</h3>
                                <p className="gt-lh-treaty-desc">{t('guild_tool.lh_treaty_desc')}</p>

                                <div className="gt-lh-treaty-pillars">
                                    <div className="gt-lh-treaty-pillar">
                                        <div className="gt-lh-pillar-icon"><FileText size={16} /></div>
                                        <div>
                                            <h4>{t('guild_tool.lh_treaty_f1_title')}</h4>
                                            <p>{t('guild_tool.lh_treaty_f1_desc')}</p>
                                        </div>
                                    </div>
                                    <div className="gt-lh-treaty-pillar">
                                        <div className="gt-lh-pillar-icon"><Sparkles size={16} /></div>
                                        <div>
                                            <h4>{t('guild_tool.lh_treaty_f2_title')}</h4>
                                            <p>{t('guild_tool.lh_treaty_f2_desc')}</p>
                                        </div>
                                    </div>
                                    <div className="gt-lh-treaty-pillar">
                                        <div className="gt-lh-pillar-icon"><Zap size={16} /></div>
                                        <div>
                                            <h4>{t('guild_tool.lh_treaty_f3_title')}</h4>
                                            <p>{t('guild_tool.lh_treaty_f3_desc')}</p>
                                        </div>
                                    </div>
                                    <div className="gt-lh-treaty-pillar">
                                        <div className="gt-lh-pillar-icon"><Award size={16} /></div>
                                        <div>
                                            <h4>{t('guild_tool.lh_treaty_f4_title')}</h4>
                                            <p>{t('guild_tool.lh_treaty_f4_desc')}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Live Ratified Treaty Mock Showcase */}
                            <div className="gt-lh-treaty-preview">
                                <div className="gt-treaty-mock-card">
                                    <div className="gt-treaty-mock-head">
                                        <div className="gt-treaty-mock-meta">
                                            <Scroll size={16} className="gt-icon-gold" />
                                            <span>Bilateral Treaty #402</span>
                                        </div>
                                        <div className="gt-treaty-mock-status">
                                            <CheckCheck size={14} />
                                            <span>{t('guild_tool.lh_treaty_status_val')}</span>
                                        </div>
                                    </div>

                                    <h4 className="gt-treaty-mock-title">
                                        Treaty between [Guild A] (Server X) & [Guild B] (Server Y)
                                    </h4>

                                    <div className="gt-treaty-clauses">
                                        <div className="gt-clause-pill">
                                            <ShieldCheck size={13} className="gt-icon-green" />
                                            <span>Mining Tile Protection: Tier 7+ Demilitarized</span>
                                        </div>
                                        <div className="gt-clause-pill">
                                            <ShieldCheck size={13} className="gt-icon-green" />
                                            <span>Zero-Hit NAP: Neutral Sector Ceasefire</span>
                                        </div>
                                        <div className="gt-clause-pill">
                                            <ShieldCheck size={13} className="gt-icon-green" />
                                            <span>SvS Stage 6 Mutual Point Coordination</span>
                                        </div>
                                    </div>

                                    <div className="gt-treaty-signatures">
                                        <div className="gt-sig-row">
                                            <div className="gt-sig-leader">
                                                <Crown size={14} className="gt-icon-gold" />
                                                <span>Leader_A (Server X)</span>
                                            </div>
                                            <div className="gt-sig-badge signed">
                                                <CheckCircle2 size={13} />
                                                <span>Co-Signed</span>
                                            </div>
                                        </div>
                                        <div className="gt-sig-row">
                                            <div className="gt-sig-leader">
                                                <Crown size={14} className="gt-icon-gold" />
                                                <span>Leader_B (Server Y)</span>
                                            </div>
                                            <div className="gt-sig-badge signed">
                                                <CheckCircle2 size={13} />
                                                <span>Counter-Signed</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="gt-treaty-fingerprint">
                                        <Fingerprint size={14} className="gt-icon-cyan" />
                                        <span>E2EE SHA-256 Verifiable Proof: 4891-8204-9122-1102-7749-3019</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Part C: Military-Grade E2EE Security Grid (Signal Protocol) */}
                    <div className="gt-lh-block">
                        <div className="gt-lh-subhead text-center">
                            <span className="gt-bento-pill purple">
                                <Lock size={14} />
                                {t('guild_tool.lh_sec_badge')}
                            </span>
                            <h3 className="gt-lh-subtitle">{t('guild_tool.lh_sec_title')}</h3>
                            <p className="gt-lh-subdesc">{t('guild_tool.lh_sec_desc')}</p>
                        </div>

                        <div className="gt-crypto-matrix">
                            <div className="gt-crypto-header">
                                <div>{t('guild_tool.lh_sec_col_layer')}</div>
                                <div>{t('guild_tool.lh_sec_col_tech')}</div>
                                <div>{t('guild_tool.lh_sec_col_guarantee')}</div>
                            </div>
                            <div className="gt-crypto-body">
                                <div className="gt-crypto-row">
                                    <div className="gt-crypto-layer"><Lock size={15} /><strong>{t('guild_tool.lh_sec_r1_layer')}</strong></div>
                                    <div className="gt-crypto-tech"><code>{t('guild_tool.lh_sec_r1_tech')}</code></div>
                                    <div className="gt-crypto-guar">{t('guild_tool.lh_sec_r1_guar')}</div>
                                </div>
                                <div className="gt-crypto-row">
                                    <div className="gt-crypto-layer"><Key size={15} /><strong>{t('guild_tool.lh_sec_r2_layer')}</strong></div>
                                    <div className="gt-crypto-tech"><code>{t('guild_tool.lh_sec_r2_tech')}</code></div>
                                    <div className="gt-crypto-guar">{t('guild_tool.lh_sec_r2_guar')}</div>
                                </div>
                                <div className="gt-crypto-row">
                                    <div className="gt-crypto-layer"><Shield size={15} /><strong>{t('guild_tool.lh_sec_r3_layer')}</strong></div>
                                    <div className="gt-crypto-tech"><code>{t('guild_tool.lh_sec_r3_tech')}</code></div>
                                    <div className="gt-crypto-guar">{t('guild_tool.lh_sec_r3_guar')}</div>
                                </div>
                                <div className="gt-crypto-row">
                                    <div className="gt-crypto-layer"><ShieldCheck size={15} /><strong>{t('guild_tool.lh_sec_r4_layer')}</strong></div>
                                    <div className="gt-crypto-tech"><code>{t('guild_tool.lh_sec_r4_tech')}</code></div>
                                    <div className="gt-crypto-guar">{t('guild_tool.lh_sec_r4_guar')}</div>
                                </div>
                                <div className="gt-crypto-row">
                                    <div className="gt-crypto-layer"><Fingerprint size={15} /><strong>{t('guild_tool.lh_sec_r5_layer')}</strong></div>
                                    <div className="gt-crypto-tech"><code>{t('guild_tool.lh_sec_r5_tech')}</code></div>
                                    <div className="gt-crypto-guar">{t('guild_tool.lh_sec_r5_guar')}</div>
                                </div>
                                <div className="gt-crypto-row">
                                    <div className="gt-crypto-layer"><EyeOff size={15} /><strong>{t('guild_tool.lh_sec_r6_layer')}</strong></div>
                                    <div className="gt-crypto-tech"><code>{t('guild_tool.lh_sec_r6_tech')}</code></div>
                                    <div className="gt-crypto-guar">{t('guild_tool.lh_sec_r6_guar')}</div>
                                </div>
                                <div className="gt-crypto-row">
                                    <div className="gt-crypto-layer"><Fingerprint size={15} /><strong>{t('guild_tool.lh_sec_r7_layer')}</strong></div>
                                    <div className="gt-crypto-tech"><code>{t('guild_tool.lh_sec_r7_tech')}</code></div>
                                    <div className="gt-crypto-guar">{t('guild_tool.lh_sec_r7_guar')}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Part D: Multi-Tenant Zero-Trust Governance */}
                    <div className="gt-lh-block">
                        <div className="gt-lh-gov-head">
                            <span className="gt-bento-pill cyan">
                                <Layers size={14} />
                                {t('guild_tool.lh_gov_badge')}
                            </span>
                            <h3 className="gt-lh-subtitle">{t('guild_tool.lh_gov_title')}</h3>
                            <p className="gt-lh-subdesc">{t('guild_tool.lh_gov_desc')}</p>
                        </div>

                        <div className="gt-lh-gov-grid">
                            <div className="gt-lh-gov-card">
                                <div className="gt-gov-icon-wrap"><Server size={20} /></div>
                                <h4>{t('guild_tool.lh_gov_f1_title')}</h4>
                                <p>{t('guild_tool.lh_gov_f1_desc')}</p>
                            </div>
                            <div className="gt-lh-gov-card">
                                <div className="gt-gov-icon-wrap"><ShieldAlert size={20} /></div>
                                <h4>{t('guild_tool.lh_gov_f2_title')}</h4>
                                <p>{t('guild_tool.lh_gov_f2_desc')}</p>
                            </div>
                            <div className="gt-lh-gov-card">
                                <div className="gt-gov-icon-wrap"><UserCheck size={20} /></div>
                                <h4>{t('guild_tool.lh_gov_f3_title')}</h4>
                                <p>{t('guild_tool.lh_gov_f3_desc')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 6. DUAL PERSONA: WHO IS THIS FOR? ── */}
            <section className="gt-section">
                <div className="gt-container">
                    <SectionLabel>{t('guild_tool.persona_tag')}</SectionLabel>
                    <SectionTitle
                        titleKey="guild_tool.persona_title"
                        subtitleKey="guild_tool.persona_subtitle"
                    />

                    <div className="gt-persona-grid">
                        {/* PERSONA 1: OFFICERS & LEADERS */}
                        <div className="gt-persona-card">
                            <div className="gt-persona-head">
                                <div className="gt-persona-icon leader">
                                    <Crown size={24} />
                                </div>
                                <div>
                                    <h3 className="gt-persona-title">{t('guild_tool.persona1_title')}</h3>
                                    <span className="gt-persona-role">{t('guild_tool.persona1_subtitle')}</span>
                                </div>
                            </div>
                            <ul className="gt-persona-list">
                                <li>
                                    <CheckCircle2 size={16} className="gt-icon-green" />
                                    <span>{t('guild_tool.persona1_item1')}</span>
                                </li>
                                <li>
                                    <CheckCircle2 size={16} className="gt-icon-green" />
                                    <span>{t('guild_tool.persona1_item2')}</span>
                                </li>
                                <li>
                                    <CheckCircle2 size={16} className="gt-icon-green" />
                                    <span>{t('guild_tool.persona1_item3')}</span>
                                </li>
                                <li>
                                    <CheckCircle2 size={16} className="gt-icon-green" />
                                    <span>{t('guild_tool.persona1_item4')}</span>
                                </li>
                            </ul>
                        </div>

                        {/* PERSONA 2: GUILD PLAYERS */}
                        <div className="gt-persona-card">
                            <div className="gt-persona-head">
                                <div className="gt-persona-icon player">
                                    <User size={24} />
                                </div>
                                <div>
                                    <h3 className="gt-persona-title">{t('guild_tool.persona2_title')}</h3>
                                    <span className="gt-persona-role">{t('guild_tool.persona2_subtitle')}</span>
                                </div>
                            </div>
                            <ul className="gt-persona-list">
                                <li>
                                    <CheckCircle2 size={16} className="gt-icon-cyan" />
                                    <span>{t('guild_tool.persona2_item1')}</span>
                                </li>
                                <li>
                                    <CheckCircle2 size={16} className="gt-icon-cyan" />
                                    <span>{t('guild_tool.persona2_item2')}</span>
                                </li>
                                <li>
                                    <CheckCircle2 size={16} className="gt-icon-cyan" />
                                    <span>{t('guild_tool.persona2_item3')}</span>
                                </li>
                                <li>
                                    <CheckCircle2 size={16} className="gt-icon-cyan" />
                                    <span>{t('guild_tool.persona2_item4')}</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 7. INTERACTIVE DEMO SANDBOX ── */}
            <section className="gt-section gt-section-alt" id="demo">
                <div className="gt-container">
                    <SectionLabel>{t('guild_tool.demo_tag')}</SectionLabel>
                    <SectionTitle
                        titleKey="guild_tool.demo_title"
                        subtitleKey="guild_tool.demo_subtitle"
                    />

                    <div className="gt-demo-wrap">
                        <div className="gt-demo-grid">
                            {DEMO_ACCOUNTS.map(acc => {
                                const Icon = acc.icon;
                                return (
                                    <div key={acc.id} className="gt-demo-card">
                                        <div className="gt-demo-head">
                                            <div className="gt-demo-icon">
                                                <Icon size={20} />
                                            </div>
                                            <div>
                                                <span className="gt-demo-badge">{t(acc.badgeKey)}</span>
                                                <h3 className="gt-demo-title">{t(acc.nameKey)}</h3>
                                            </div>
                                        </div>

                                        <p className="gt-demo-card-desc">{t(acc.descKey)}</p>

                                        <div className="gt-demo-credentials">
                                            <div className="gt-demo-row">
                                                <span className="gt-demo-field-lbl">{t('guild_tool.demo_id')}</span>
                                                <CopyBadge text={acc.id} label={t('guild_tool.demo_id')} />
                                            </div>
                                            <div className="gt-demo-row">
                                                <span className="gt-demo-field-lbl">{t('guild_tool.demo_password')}</span>
                                                <CopyBadge text={acc.password} label={t('guild_tool.demo_password')} />
                                            </div>
                                        </div>

                                        <div className="gt-demo-feature-tags">
                                            {acc.featureKeys.map((featKey, i) => (
                                                <span key={i} className="gt-demo-tag">{t(featKey)}</span>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="gt-demo-cta">
                            <a
                                className="gt-btn gt-btn-primary gt-btn-lg"
                                href={GUILD_TOOL_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Play size={20} />
                                <span>{t('guild_tool.demo_cta')}</span>
                                <ExternalLink size={16} />
                            </a>
                        </div>
                        <p className="gt-demo-note">{t('guild_tool.demo_note')}</p>
                    </div>
                </div>
            </section>

            {/* ── 9. 100% FREE PLATFORM & VOLUNTARY COMMUNITY SUPPORT ── */}
            <section className="gt-section" id="free-access">
                <div className="gt-container">
                    <SectionLabel>{t('guild_tool.pricing_tag')}</SectionLabel>
                    <SectionTitle
                        titleKey="guild_tool.pricing_title"
                        subtitleKey="guild_tool.pricing_subtitle"
                    />

                    <div className="gt-free-showcase">
                        {/* Main Free Platform Card */}
                        <div className="gt-free-card">
                            <div className="gt-free-card-head">
                                <div className="gt-free-badge">
                                    <Gift size={16} />
                                    <span>{t('guild_tool.pricing_free_badge')}</span>
                                </div>
                                <h3 className="gt-free-card-title">{t('guild_tool.pricing_free_title')}</h3>
                                <p className="gt-free-card-desc">{t('guild_tool.pricing_free_desc')}</p>
                            </div>

                            <div className="gt-free-grid">
                                <div className="gt-free-item">
                                    <CheckCircle2 size={16} className="gt-icon-green" />
                                    <span>{t('guild_tool.pricing_inc_1')}</span>
                                </div>
                                <div className="gt-free-item">
                                    <CheckCircle2 size={16} className="gt-icon-green" />
                                    <span>{t('guild_tool.pricing_inc_2')}</span>
                                </div>
                                <div className="gt-free-item">
                                    <CheckCircle2 size={16} className="gt-icon-green" />
                                    <span>{t('guild_tool.pricing_inc_3')}</span>
                                </div>
                                <div className="gt-free-item">
                                    <CheckCircle2 size={16} className="gt-icon-green" />
                                    <span>{t('guild_tool.pricing_inc_4')}</span>
                                </div>
                                <div className="gt-free-item">
                                    <CheckCircle2 size={16} className="gt-icon-green" />
                                    <span>{t('guild_tool.pricing_inc_5')}</span>
                                </div>
                                <div className="gt-free-item">
                                    <CheckCircle2 size={16} className="gt-icon-green" />
                                    <span>{t('guild_tool.pricing_inc_6')}</span>
                                </div>
                                <div className="gt-free-item highlight-item">
                                    <CheckCircle2 size={16} className="gt-icon-gold" />
                                    <span>{t('guild_tool.pricing_inc_7')}</span>
                                </div>
                            </div>

                            {/* In-App Self-Service Request Banner */}
                            <div className="gt-free-discord-banner">
                                <div className="gt-free-discord-text">
                                    <Sparkles size={22} className="gt-icon-gold" />
                                    <div>
                                        <strong>{t('guild_tool.pricing_how_title')}</strong>
                                        <p>{t('guild_tool.pricing_how_desc')}</p>
                                    </div>
                                </div>
                                <a className="gt-btn gt-btn-primary" href={GUILD_TOOL_URL} target="_blank" rel="noopener noreferrer">
                                    <Play size={18} />
                                    <span>{t('guild_tool.pricing_cta')}</span>
                                </a>
                            </div>
                        </div>

                        {/* "Buy Me a Coffee" & Cost Transparency Card */}
                        <div className="gt-coffee-card">
                            <div className="gt-coffee-head">
                                <div className="gt-coffee-badge">
                                    <Coffee size={16} />
                                    <span>{t('guild_tool.donation_badge')}</span>
                                </div>
                                <h3 className="gt-coffee-title">{t('guild_tool.donation_title')}</h3>
                                <p className="gt-coffee-subtitle">{t('guild_tool.donation_subtitle')}</p>
                            </div>

                            <div className="gt-coffee-pillars">
                                <div className="gt-coffee-pillar">
                                    <Heart size={18} className="gt-icon-gold" />
                                    <div>
                                        <strong>{t('guild_tool.donation_hl1_title')}</strong>
                                        <p>{t('guild_tool.donation_hl1_desc')}</p>
                                    </div>
                                </div>
                                <div className="gt-coffee-pillar">
                                    <Sparkles size={18} className="gt-icon-cyan" />
                                    <div>
                                        <strong>{t('guild_tool.donation_hl2_title')}</strong>
                                        <p>{t('guild_tool.donation_hl2_desc')}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Cost Transparency Breakdown in 2x2 Grid */}
                            <div className="gt-costs-container">
                                <h4 className="gt-costs-heading">{t('guild_tool.costs_title')}</h4>
                                <div className="gt-costs-grid">
                                    <div className="gt-cost-card">
                                        <div className="gt-cost-icon"><Server size={18} /></div>
                                        <div className="gt-cost-content">
                                            <h5 className="gt-cost-title">{t('guild_tool.cost_hosting_title')}</h5>
                                            <p className="gt-cost-text">{t('guild_tool.cost_hosting_desc')}</p>
                                        </div>
                                    </div>
                                    <div className="gt-cost-card">
                                        <div className="gt-cost-icon"><BrainCircuit size={18} /></div>
                                        <div className="gt-cost-content">
                                            <h5 className="gt-cost-title">{t('guild_tool.cost_ai_title')}</h5>
                                            <p className="gt-cost-text">{t('guild_tool.cost_ai_desc')}</p>
                                        </div>
                                    </div>
                                    <div className="gt-cost-card">
                                        <div className="gt-cost-icon"><Clock size={18} /></div>
                                        <div className="gt-cost-content">
                                            <h5 className="gt-cost-title">{t('guild_tool.cost_dev_title')}</h5>
                                            <p className="gt-cost-text">{t('guild_tool.cost_dev_desc')}</p>
                                        </div>
                                    </div>
                                    <div className="gt-cost-card">
                                        <div className="gt-cost-icon"><Landmark size={18} /></div>
                                        <div className="gt-cost-content">
                                            <h5 className="gt-cost-title">{t('guild_tool.cost_taxes_title')}</h5>
                                            <p className="gt-cost-text">{t('guild_tool.cost_taxes_desc')}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Security & Stripe Info */}
                            <div className="gt-stripe-footer">
                                <div className="gt-stripe-pill">
                                    <CreditCard size={16} className="gt-icon-gold" />
                                    <span>{t('guild_tool.donation_security_desc')}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 10. TESTIMONIALS ── */}
            <section className="gt-section">
                <div className="gt-container">
                    <SectionLabel>{t('guild_tool.testimonials_tag')}</SectionLabel>
                    <SectionTitle titleKey="guild_tool.testimonials_title" />
                    <div className="gt-testimonials">
                        {TESTIMONIALS.map((test, idx) => {
                            const Icon = test.icon;
                            return (
                                <div key={idx} className="gt-testimonial reveal">
                                    <div className="gt-testimonial-quote">“{t(test.quoteKey)}”</div>
                                    <div className="gt-testimonial-foot">
                                        <div className="gt-testimonial-icon"><Icon size={16} /></div>
                                        <span className="gt-testimonial-role">{t(test.roleKey)}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── 11. FAQ ── */}
            <section className="gt-section gt-section-alt">
                <div className="gt-container gt-container-narrow">
                    <SectionLabel>{t('guild_tool.faq_tag')}</SectionLabel>
                    <SectionTitle titleKey="guild_tool.faq_title" subtitleKey="guild_tool.faq_subtitle" />
                    <div className="gt-faq">
                        {FAQ.map((f, i) => (
                            <FaqItem key={i} qKey={f.qKey} aKey={f.aKey} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 12. FINAL CTA ── */}
            <section className="gt-final">
                <div className="gt-final-glow" aria-hidden="true" />
                <div className="gt-final-inner">
                    <div className="gt-final-badge">
                        <Sparkles size={14} />
                        <span>{t('guild_tool.cta_badge')}</span>
                    </div>
                    <h2 className="gt-final-title">{t('guild_tool.cta_title')}</h2>
                    <p className="gt-final-subtitle">{t('guild_tool.cta_subtitle')}</p>
                    <div className="gt-hero-cta-row">
                        <a className="gt-btn gt-btn-primary" href="#demo">
                            <Play size={18} />
                            <span>{t('guild_tool.hero_cta_demo')}</span>
                        </a>
                        <a className="gt-btn gt-btn-discord" href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
                            <MessageCircle size={18} />
                            <span>{t('guild_tool.hero_cta_discord')}</span>
                        </a>
                    </div>
                    <p className="gt-final-note">{t('guild_tool.cta_note')}</p>
                </div>
            </section>
        </div>
    );
}

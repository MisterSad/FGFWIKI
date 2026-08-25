import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { tips } from '../../data/gameData';
import TipCard from '../common/TipCard';
import CommentSection from '../common/CommentSection';
import { BookOpen, Swords, Coins, Lightbulb, ArrowLeft, Shield, Home, Crown, Users, Calendar, Trophy, Heart, Gift, Star, Sparkles, MessageSquare, AlertTriangle, CheckCircle, ArrowUpRight, Search, Zap, Crosshair, TrendingUp, Brain, Hammer, ChevronDown, ChevronUp } from 'lucide-react';
import { PERSONAL_RESEARCH, PERSONAL_RESEARCH_CATEGORIES, ALLIANCE_RESEARCH, ALLIANCE_RESEARCH_CATEGORIES } from '../../data/researchData';
import { CODEX_CATEGORIES, CODEX_TOPICS } from '../../data/gameCodexData';
import { useTranslation } from 'react-i18next';

export default function Guides() {
    const { t, i18n } = useTranslation();
    const { guideId } = useParams();
    const navigate = useNavigate();

    // Sub tabs
    const [activeGuideTab, setActiveGuideTab] = useState('guides'); // 'guides', 'technologies', 'codex'
    const [techBranch, setTechBranch] = useState('personal'); // 'personal', 'alliance'
    const [selectedTechCat, setSelectedTechCat] = useState('ALL');
    
    // Codex search & filter
    const [codexSearch, setCodexSearch] = useState('');
    const [selectedCodexCat, setSelectedCodexCat] = useState('ALL');
    const [expandedTopicId, setExpandedTopicId] = useState(null);

    const selectedTip = guideId ? tips.find(tip => String(tip.id) === guideId && tip.category !== 'news') : null;

    const closeModal = () => navigate('/guides');

    if (selectedTip && selectedTip.hasDetails) {
        return (
            <div className="container fade-in" style={{ maxWidth: '1000px', margin: '0 auto', paddingBottom: '4rem', paddingTop: '2rem' }}>
                {/* Back Button */}
                <button
                    onClick={closeModal}
                    className="label-text"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.8rem',
                        background: 'transparent',
                        border: '1px solid var(--gold)',
                        color: "#FFFFFF",
                        padding: '0.8rem 1.5rem',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        marginBottom: '2rem',
                        transition: 'all 0.3s ease',
                        textTransform: 'uppercase',
                        letterSpacing: '2px'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--gold)';
                        e.currentTarget.style.color = 'var(--bg-void)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'var(--gold)';
                    }}
                >
                    <ArrowLeft size={20} /> {t('common.back', 'BACK')}
                </button>

                <div
                    className="glass-panel"
                    style={{
                        padding: 'clamp(1rem, 5vw, 3rem)',
                        border: '1px solid var(--gold)',
                        boxShadow: '0 0 50px rgba(0, 0, 0, 0.3)'
                    }}
                >
                    {/* Header */}
                    <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
                        <h1 style={{ fontFamily: 'var(--font-hero)', textTransform: 'uppercase', margin: '0 0 0.5rem', fontSize: 'clamp(1.4rem, 5vw, 2.5rem)', color: 'var(--gold-bright)' }}>{t(selectedTip.title)}</h1>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                            <span className="label-text" style={{
                                background: 'var(--bg-void)',
                                color: 'var(--accent-teal)',
                                border: '1px solid var(--accent-teal)',
                                padding: '6px 16px',
                                borderRadius: '2px',
                                fontSize: '1.1rem'
                            }}>
                                {t(`categories.${selectedTip.category}`)}
                            </span>
                            {selectedTip.publishDate && (
                                <span style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    color: 'var(--text-dim)',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.95rem'
                                }}>
                                    <Calendar size={16} style={{ color: 'var(--gold)' }} />
                                    {new Date(selectedTip.publishDate).toLocaleDateString(i18n.language || 'en', {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric'
                                    })}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Guide Sections */}
                    {selectedTip.sections && selectedTip.sections.map((section, idx) => (
                        <div key={idx} style={{ marginBottom: '3rem' }}>
                            {section.callout && (
                                <div style={{
                                    background: 'linear-gradient(135deg, rgba(76, 217, 192, 0.08) 0%, rgba(212, 175, 55, 0.08) 100%)',
                                    border: '1px solid var(--accent-teal)',
                                    borderLeft: '4px solid var(--accent-teal)',
                                    borderRadius: '6px',
                                    padding: '1.5rem 2rem',
                                    marginBottom: '2rem',
                                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                                }}>
                                    {section.callout.title && (
                                        <h3 style={{
                                            margin: '0 0 0.75rem 0',
                                            color: 'var(--accent-teal)',
                                            fontFamily: 'var(--font-label)',
                                            fontSize: '1.25rem',
                                            letterSpacing: '1px',
                                            textTransform: 'uppercase'
                                        }}>
                                            {t(section.callout.title)}
                                        </h3>
                                    )}
                                    <p style={{
                                        margin: 0,
                                        color: 'var(--text-main)',
                                        fontSize: '1.05rem',
                                        lineHeight: '1.7'
                                    }}>
                                        {t(section.callout.text)}
                                    </p>
                                </div>
                            )}

                            {section.header && (
                                <h3 className="label-text" style={{
                                    color: 'var(--text-primary)',
                                    fontSize: '1.6rem',
                                    marginBottom: '1.5rem',
                                    borderBottom: '1px solid var(--gold)',
                                    paddingBottom: '0.5rem',
                                    display: 'inline-block'
                                }}>
                                    {t(section.header)}
                                </h3>
                            )}

                            {section.text && (
                                <p style={{
                                    color: 'var(--text-main)',
                                    lineHeight: '1.8',
                                    fontSize: '1.1rem',
                                    whiteSpace: 'pre-line',
                                    marginBottom: '1.5rem'
                                }}>
                                    {t(section.text)}
                                </p>
                            )}

                            {section.quotas && (
                                <div className="migration-quotas-container" style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                                    gap: '1.5rem',
                                    marginTop: '2rem',
                                    marginBottom: '2rem'
                                }}>
                                    {section.quotas.map((quotaGroup, qIdx) => (
                                        <div key={qIdx} className="quota-group-card" style={{
                                            background: 'rgba(255,255,255,0.01)',
                                            border: '1px solid var(--border)',
                                            borderRadius: '6px',
                                            padding: '1.5rem',
                                            transition: 'all 0.3s ease',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            justifyContent: 'space-between'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--gold)';
                                            e.currentTarget.style.boxShadow = '0 0 25px rgba(212, 175, 55, 0.1)';
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--border)';
                                            e.currentTarget.style.boxShadow = 'none';
                                            e.currentTarget.style.transform = 'none';
                                            e.currentTarget.style.background = 'rgba(255,255,255,0.01)';
                                        }}
                                        >
                                            <div>
                                                <h4 style={{
                                                    margin: '0 0 0.5rem 0',
                                                    fontFamily: 'var(--font-label)',
                                                    fontSize: '1.25rem',
                                                    color: 'var(--gold)',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '1px'
                                                }}>{t(quotaGroup.tierName)}</h4>
                                                <p style={{
                                                    margin: '0 0 1.5rem 0',
                                                    fontSize: '0.85rem',
                                                    color: 'var(--text-dim)',
                                                    lineHeight: '1.4'
                                                }}>{t(quotaGroup.tierDesc)}</p>
                                            </div>

                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                                {quotaGroup.quotaDetails.map((detail, dIdx) => (
                                                    <div key={dIdx} style={{
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'center',
                                                        padding: '0.5rem 0.75rem',
                                                        background: 'var(--bg-void)',
                                                        borderRadius: '4px',
                                                        borderLeft: `3px solid ${detail.color}`
                                                    }}>
                                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                                            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: '500' }}>{t(detail.label)}</span>
                                                            {detail.range && <span style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>{detail.range}</span>}
                                                        </div>
                                                        <span style={{
                                                            fontSize: '1.1rem',
                                                            fontFamily: 'var(--font-mono)',
                                                            fontWeight: 'bold',
                                                            color: '#FFFFFF',
                                                            background: 'rgba(255,255,255,0.05)',
                                                            padding: '2px 8px',
                                                            borderRadius: '3px'
                                                        }}>{detail.value}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {section.stages && (
                                <div className="migration-stages-flow" style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                                    gap: '1.5rem',
                                    marginTop: '2rem',
                                    marginBottom: '2rem'
                                }}>
                                    {section.stages.map((stage, sIdx) => (
                                        <div key={sIdx} className="stage-card" style={{
                                            background: 'rgba(255, 255, 255, 0.02)',
                                            border: '1px solid var(--border)',
                                            borderRadius: '6px',
                                            padding: '1.5rem',
                                            position: 'relative',
                                            transition: 'all 0.3s ease',
                                            overflow: 'hidden'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--gold)';
                                            e.currentTarget.style.transform = 'translateY(-4px)';
                                            e.currentTarget.style.background = 'rgba(212, 175, 55, 0.02)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--border)';
                                            e.currentTarget.style.transform = 'none';
                                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                                        }}
                                        >
                                            <div style={{
                                                position: 'absolute',
                                                top: '-10px',
                                                right: '-5px',
                                                fontSize: '5rem',
                                                fontWeight: '900',
                                                fontFamily: 'var(--font-hero)',
                                                color: 'var(--gold)',
                                                opacity: 0.08,
                                                lineHeight: '1',
                                                pointerEvents: 'none'
                                            }}>
                                                {stage.number}
                                            </div>
                                            <div style={{
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '0.8rem',
                                                color: 'var(--gold)',
                                                textTransform: 'uppercase',
                                                letterSpacing: '2px',
                                                marginBottom: '0.5rem'
                                            }}>
                                                {t('common.phase', 'Phase')} 0{stage.number}
                                            </div>
                                            <h4 style={{
                                                color: 'var(--text-primary)',
                                                fontSize: '1.25rem',
                                                margin: '0 0 1rem 0',
                                                fontFamily: 'var(--font-label)',
                                                letterSpacing: '1px'
                                            }}>{t(stage.name)}</h4>
                                            <p style={{
                                                color: 'var(--text-dim)',
                                                fontSize: '0.95rem',
                                                lineHeight: '1.6',
                                                margin: 0
                                            }}>{t(stage.desc)}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {section.methods && (
                                <div className="magnetic-methods-grid" style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                                    gap: '1.5rem',
                                    marginTop: '2rem',
                                    marginBottom: '2rem'
                                }}>
                                    {section.methods.map((method, mIdx) => {
                                        const IconComponent = {
                                            Shield, Home, Crown, Users,
                                            Calendar, Trophy, Heart, Coins, Gift, Star, Sparkles, MessageSquare
                                        }[method.icon] || Shield;
                                        return (
                                            <div key={mIdx} className="method-card" style={{
                                                background: 'rgba(255, 255, 255, 0.01)',
                                                border: '1px solid var(--border)',
                                                borderRadius: '8px',
                                                padding: '1.5rem',
                                                transition: 'all 0.3s ease',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '1rem',
                                                position: 'relative',
                                                overflow: 'hidden'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.borderColor = 'var(--gold)';
                                                e.currentTarget.style.boxShadow = '0 0 25px rgba(212, 175, 55, 0.1)';
                                                e.currentTarget.style.transform = 'translateY(-2px)';
                                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.borderColor = 'var(--border)';
                                                e.currentTarget.style.boxShadow = 'none';
                                                e.currentTarget.style.transform = 'none';
                                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.01)';
                                            }}
                                            >
                                                <div style={{
                                                    width: '45px',
                                                    height: '45px',
                                                    borderRadius: '6px',
                                                    background: 'rgba(212, 175, 55, 0.1)',
                                                    border: '1px solid rgba(212, 175, 55, 0.2)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'var(--gold)',
                                                    transition: 'all 0.3s ease'
                                                }}>
                                                    <IconComponent size={22} />
                                                </div>
                                                <div>
                                                    <h4 style={{
                                                        margin: '0 0 0.5rem 0',
                                                        fontFamily: 'var(--font-label)',
                                                        fontSize: '1.2rem',
                                                        color: 'var(--text-primary)',
                                                        letterSpacing: '0.5px'
                                                    }}>{t(method.title)}</h4>
                                                    <p style={{
                                                        margin: 0,
                                                        fontSize: '0.95rem',
                                                        color: 'var(--text-dim)',
                                                        lineHeight: '1.6'
                                                    }}>{t(method.desc)}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {section.serverGroups && (
                                <div style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '1rem',
                                    marginTop: '1.5rem',
                                    marginBottom: '1.5rem'
                                }}>
                                    {section.serverGroups.map((group, gIdx) => (
                                        <div key={gIdx} style={{
                                            background: 'rgba(212, 175, 55, 0.05)',
                                            border: '1px solid rgba(212, 175, 55, 0.25)',
                                            borderRadius: '6px',
                                            padding: '0.8rem 1.5rem',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '1.1rem',
                                            color: 'var(--gold-bright)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--gold)';
                                            e.currentTarget.style.background = 'rgba(212, 175, 55, 0.1)';
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.25)';
                                            e.currentTarget.style.background = 'rgba(212, 175, 55, 0.05)';
                                            e.currentTarget.style.transform = 'none';
                                        }}
                                        >
                                            <span style={{ opacity: 0.6, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>SV</span>
                                            <strong>{group}</strong>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {section.effects && (
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                                    gap: '1.5rem',
                                    marginTop: '1.5rem',
                                    marginBottom: '1.5rem'
                                }}>
                                    {/* Reset Column */}
                                    <div style={{
                                        background: 'rgba(255, 91, 91, 0.02)',
                                        border: '1px solid rgba(255, 91, 91, 0.15)',
                                        borderRadius: '8px',
                                        padding: '1.5rem'
                                    }}>
                                        <h4 style={{
                                            color: '#ff5b5b',
                                            margin: '0 0 1.5rem 0',
                                            fontFamily: 'var(--font-label)',
                                            letterSpacing: '1px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            fontSize: '1.1rem',
                                            textTransform: 'uppercase'
                                        }}>
                                            <AlertTriangle size={18} /> {t('common.reset_data', 'RESET DATA')}
                                        </h4>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            {section.effects.reset.map((item, rIdx) => (
                                                <div key={rIdx} style={{
                                                    display: 'flex',
                                                    gap: '0.8rem',
                                                    alignItems: 'flex-start',
                                                    background: 'rgba(0,0,0,0.2)',
                                                    padding: '0.75rem 1rem',
                                                    borderRadius: '4px',
                                                    borderLeft: '3px solid #ff5b5b'
                                                }}>
                                                    <span style={{ color: 'var(--text-dim)', fontSize: '0.95rem', lineHeight: '1.5' }}>{t(item)}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Preserved Column */}
                                    <div style={{
                                        background: 'rgba(76, 217, 192, 0.02)',
                                        border: '1px solid rgba(76, 217, 192, 0.15)',
                                        borderRadius: '8px',
                                        padding: '1.5rem'
                                    }}>
                                        <h4 style={{
                                            color: 'var(--accent-teal)',
                                            margin: '0 0 1.5rem 0',
                                            fontFamily: 'var(--font-label)',
                                            letterSpacing: '1px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            fontSize: '1.1rem',
                                            textTransform: 'uppercase'
                                        }}>
                                            <CheckCircle size={18} /> {t('common.preserved_data', 'PRESERVED DATA')}
                                        </h4>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            {section.effects.preserved.map((item, pIdx) => (
                                                <div key={pIdx} style={{
                                                    display: 'flex',
                                                    gap: '0.8rem',
                                                    alignItems: 'flex-start',
                                                    background: 'rgba(0,0,0,0.2)',
                                                    padding: '0.75rem 1rem',
                                                    borderRadius: '4px',
                                                    borderLeft: '3px solid var(--accent-teal)'
                                                }}>
                                                    <span style={{ color: 'var(--text-dim)', fontSize: '0.95rem', lineHeight: '1.5' }}>{t(item)}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {section.combatTypes && (
                                <div className="magnetic-combat-grid" style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                                    gap: '1.5rem',
                                    marginTop: '2rem',
                                    marginBottom: '2rem'
                                }}>
                                    {section.combatTypes.map((type, cIdx) => {
                                        const IconComponent = { Swords, Users }[type.icon] || Swords;
                                        return (
                                            <div key={cIdx} className="combat-card" style={{
                                                background: 'rgba(255, 255, 255, 0.01)',
                                                border: '1px solid var(--border)',
                                                borderRadius: '8px',
                                                padding: '1.5rem',
                                                transition: 'all 0.3s ease',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '1rem',
                                                position: 'relative',
                                                overflow: 'hidden'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.borderColor = 'var(--gold)';
                                                e.currentTarget.style.boxShadow = '0 0 25px rgba(212, 175, 55, 0.1)';
                                                e.currentTarget.style.transform = 'translateY(-2px)';
                                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.borderColor = 'var(--border)';
                                                e.currentTarget.style.boxShadow = 'none';
                                                e.currentTarget.style.transform = 'none';
                                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.01)';
                                            }}
                                            >
                                                <div style={{
                                                    width: '45px',
                                                    height: '45px',
                                                    borderRadius: '6px',
                                                    background: 'rgba(212, 175, 55, 0.1)',
                                                    border: '1px solid rgba(212, 175, 55, 0.2)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'var(--gold)',
                                                    transition: 'all 0.3s ease'
                                                }}>
                                                    <IconComponent size={22} />
                                                </div>
                                                <div>
                                                    <h4 style={{
                                                        margin: '0 0 0.5rem 0',
                                                        fontFamily: 'var(--font-label)',
                                                        fontSize: '1.2rem',
                                                        color: 'var(--text-primary)',
                                                        letterSpacing: '0.5px'
                                                    }}>{t(type.title)}</h4>
                                                    <p style={{
                                                        margin: 0,
                                                        fontSize: '0.95rem',
                                                        color: 'var(--text-dim)',
                                                        lineHeight: '1.6'
                                                    }}>{t(type.desc)}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {section.image && (
                                <div style={{ margin: '2rem 0', textAlign: 'center' }}>
                                    <img
                                        src={section.image}
                                        loading="lazy"
                                        decoding="async"
                                        alt={section.header ? t(section.header) : "Guide Illustration"}
                                        style={{
                                            maxWidth: section.imageMaxWidth || (section.image.includes('MSR') ? '500px' : '100%'),
                                            width: '100%',
                                            height: 'auto',
                                            borderRadius: '8px',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
                                        }}
                                    />
                                    {section.disclaimer && (
                                        <p style={{
                                            marginTop: '0.75rem',
                                            fontSize: '0.85rem',
                                            color: 'var(--text-dim)',
                                            fontStyle: 'italic',
                                            opacity: 0.8
                                        }}>
                                            * {t(section.disclaimer)}
                                        </p>
                                    )}
                                </div>
                            )}

                            {section.images && (
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                                    gap: '1.5rem',
                                    margin: '2.5rem 0',
                                    alignItems: 'center'
                                }}>
                                    {section.images.map((imgSrc, imgIdx) => (
                                        <div key={imgIdx} style={{ textAlign: 'center' }}>
                                            <img
                                                src={imgSrc}
                                                loading="lazy"
                                                decoding="async"
                                                alt={section.header ? t(section.header) : "Guide Illustration"}
                                                style={{
                                                    maxWidth: '100%',
                                                    width: '100%',
                                                    height: 'auto',
                                                    borderRadius: '8px',
                                                    border: '1px solid rgba(255,255,255,0.1)',
                                                    boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
                                                }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {section.grid && (
                                <div style={{ marginBottom: '2.5rem', overflowX: 'auto' }}>
                                    <table style={{ fontFamily: 'var(--font-mono)', width: '100%', borderCollapse: 'collapse', fontSize: '1rem' }}>
                                        <thead>
                                            <tr style={{ background: 'var(--bg-void)' }}>
                                                {section.grid.headers.map((header, hIdx) => (
                                                    <th key={hIdx} style={{ padding: '16px', textAlign: 'left', color: "#FFFFFF", borderBottom: '1px solid var(--border)' }}>
                                                        {t(header)}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {section.grid.rows.map((row, rIdx) => (
                                                <tr key={rIdx} style={{ background: rIdx % 2 === 0 ? 'var(--bg-void)' : 'transparent' }}>
                                                    {row.map((cell, cIdx) => (
                                                        <td key={cIdx} style={{ padding: '16px', color: 'var(--text-primary)', borderBottom: '1px solid var(--border)', lineHeight: '1.5' }}>
                                                            {t(cell)}
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {section.features && (
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                                    gap: '1.5rem',
                                    marginTop: '1.5rem',
                                    marginBottom: '2rem'
                                }}>
                                    {section.features.map((feat, fIdx) => (
                                        <div key={fIdx} style={{
                                            background: 'rgba(255, 255, 255, 0.02)',
                                            border: '1px solid var(--border)',
                                            borderRadius: '6px',
                                            padding: '1.5rem',
                                            borderLeft: '3px solid var(--gold)'
                                        }}>
                                            <h4 style={{
                                                margin: '0 0 0.5rem 0',
                                                color: 'var(--gold)',
                                                fontFamily: 'var(--font-label)',
                                                fontSize: '1.15rem',
                                                letterSpacing: '0.5px'
                                            }}>
                                                {t(feat.title)}
                                            </h4>
                                            <p style={{
                                                margin: 0,
                                                color: 'var(--text-dim)',
                                                fontSize: '0.95rem',
                                                lineHeight: '1.6'
                                            }}>
                                                {t(feat.desc)}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {section.researchTrees && (
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                                    gap: '1.5rem',
                                    marginTop: '2rem',
                                    marginBottom: '2rem'
                                }}>
                                    {section.researchTrees.map((tree, tIdx) => {
                                        const isTeal = tree.badgeColor === 'teal';
                                        const accentColor = isTeal ? 'var(--accent-teal)' : '#c084fc';
                                        return (
                                            <div key={tIdx} style={{
                                                background: 'rgba(255, 255, 255, 0.02)',
                                                border: `1px solid ${isTeal ? 'rgba(76, 217, 192, 0.3)' : 'rgba(192, 132, 252, 0.3)'}`,
                                                borderRadius: '8px',
                                                padding: '1.8rem',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                justifyContent: 'space-between',
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
                                            }}>
                                                <div>
                                                    <div style={{ marginBottom: '0.75rem' }}>
                                                        <span style={{
                                                            background: isTeal ? 'rgba(76, 217, 192, 0.15)' : 'rgba(192, 132, 252, 0.15)',
                                                            color: accentColor,
                                                            border: `1px solid ${accentColor}`,
                                                            padding: '4px 10px',
                                                            borderRadius: '4px',
                                                            fontSize: '0.8rem',
                                                            fontFamily: 'var(--font-mono)',
                                                            fontWeight: 'bold',
                                                            textTransform: 'uppercase',
                                                            letterSpacing: '1px'
                                                        }}>
                                                            {t(tree.badge)}
                                                        </span>
                                                    </div>
                                                    <h4 style={{
                                                        margin: '0.5rem 0',
                                                        fontFamily: 'var(--font-label)',
                                                        fontSize: '1.35rem',
                                                        color: '#FFFFFF',
                                                        letterSpacing: '0.5px'
                                                    }}>
                                                        {t(tree.title)}
                                                    </h4>
                                                    {tree.requirement && (
                                                        <div style={{
                                                            fontSize: '0.9rem',
                                                            color: 'var(--gold)',
                                                            fontStyle: 'italic',
                                                            marginBottom: '1.2rem',
                                                            lineHeight: '1.5',
                                                            paddingBottom: '0.8rem',
                                                            borderBottom: '1px solid var(--border)'
                                                        }}>
                                                            {t(tree.requirement)}
                                                        </div>
                                                    )}
                                                    <ul style={{
                                                        margin: 0,
                                                        paddingLeft: '1.2rem',
                                                        color: 'var(--text-dim)',
                                                        fontSize: '0.95rem',
                                                        lineHeight: '1.7',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        gap: '0.5rem'
                                                    }}>
                                                        {tree.bullets.map((bulletKey, bIdx) => (
                                                            <li key={bIdx}>
                                                                <span style={{ color: 'var(--text-main)' }}>{t(bulletKey)}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {section.facilities && (
                                <div style={{ marginTop: '2rem', marginBottom: '2.5rem', overflowX: 'auto' }}>
                                    <table style={{
                                        width: '100%',
                                        borderCollapse: 'collapse',
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.95rem',
                                        background: 'rgba(255, 255, 255, 0.01)',
                                        border: '1px solid var(--border)',
                                        borderRadius: '6px'
                                    }}>
                                        <thead>
                                            <tr style={{ background: 'var(--bg-void)', borderBottom: '1px solid var(--border)' }}>
                                                {(section.facilityHeaders || ['tips.fusion_seed_tbl_col1', 'tips.fusion_seed_tbl_col2', 'tips.fusion_seed_tbl_col3']).map((h, hIdx) => (
                                                    <th key={hIdx} style={{ padding: '16px', textAlign: 'left', color: '#FFFFFF', width: hIdx === 0 ? '25%' : hIdx === 1 ? '22%' : '53%' }}>
                                                        {t(h)}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {section.facilities.map((fac, fIdx) => {
                                                const isCritical = fac.roleType === 'critical' || fac.roleType === 'red';
                                                const isProducer = fac.roleType === 'producer';
                                                const isCore = fac.roleType === 'core';
                                                const badgeBg = isCritical ? 'rgba(239, 68, 68, 0.15)' : isProducer ? 'rgba(76, 217, 192, 0.15)' : isCore ? 'rgba(56, 189, 248, 0.15)' : 'rgba(245, 158, 11, 0.15)';
                                                const badgeColor = isCritical ? '#ef4444' : isProducer ? 'var(--accent-teal)' : isCore ? '#38bdf8' : '#fbbf24';
                                                const badgeBorder = isCritical ? '#ef4444' : isProducer ? 'var(--accent-teal)' : isCore ? '#38bdf8' : '#fbbf24';
                                                return (
                                                    <tr key={fIdx} style={{
                                                        background: fIdx % 2 === 0 ? 'rgba(255, 255, 255, 0.02)' : 'transparent',
                                                        borderBottom: '1px solid var(--border)'
                                                    }}>
                                                        <td style={{ padding: '16px', color: '#FFFFFF', fontWeight: 'bold', fontFamily: 'var(--font-label)', fontSize: '1.05rem' }}>
                                                            {t(fac.name)}
                                                        </td>
                                                        <td style={{ padding: '16px' }}>
                                                            <span style={{
                                                                background: badgeBg,
                                                                color: badgeColor,
                                                                border: `1px solid ${badgeBorder}`,
                                                                padding: '4px 8px',
                                                                borderRadius: '3px',
                                                                fontSize: '0.75rem',
                                                                fontWeight: 'bold',
                                                                textTransform: 'uppercase',
                                                                letterSpacing: '0.5px',
                                                                whiteSpace: 'nowrap'
                                                            }}>
                                                                {t(fac.role)}
                                                            </span>
                                                        </td>
                                                        <td style={{ padding: '16px', color: 'var(--text-dim)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                                                            {t(fac.desc)}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {section.milestones && (
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                                    gap: '1.5rem',
                                    marginTop: '2rem',
                                    marginBottom: '2rem'
                                }}>
                                    {section.milestones.map((ms, mIdx) => {
                                        const isGreen = ms.badgeColor === 'green';
                                        const accentColor = isGreen ? '#4ade80' : '#c084fc';
                                        return (
                                            <div key={mIdx} style={{
                                                background: 'rgba(255, 255, 255, 0.02)',
                                                border: `1px solid ${isGreen ? 'rgba(74, 222, 128, 0.3)' : 'rgba(192, 132, 252, 0.3)'}`,
                                                borderRadius: '8px',
                                                padding: '1.8rem',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                justifyContent: 'space-between',
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
                                            }}>
                                                <div>
                                                    <div style={{ marginBottom: '0.75rem' }}>
                                                        <span style={{
                                                            background: isGreen ? 'rgba(74, 222, 128, 0.15)' : 'rgba(192, 132, 252, 0.15)',
                                                            color: accentColor,
                                                            border: `1px solid ${accentColor}`,
                                                            padding: '4px 10px',
                                                            borderRadius: '4px',
                                                            fontSize: '0.8rem',
                                                            fontFamily: 'var(--font-mono)',
                                                            fontWeight: 'bold',
                                                            textTransform: 'uppercase',
                                                            letterSpacing: '1px'
                                                        }}>
                                                            {t(ms.badge)}
                                                        </span>
                                                    </div>
                                                    <h4 style={{
                                                        margin: '0.5rem 0',
                                                        fontFamily: 'var(--font-label)',
                                                        fontSize: '1.35rem',
                                                        color: '#FFFFFF',
                                                        letterSpacing: '0.5px'
                                                    }}>
                                                        {t(ms.title)}
                                                    </h4>
                                                    {ms.subtitle && (
                                                        <p style={{
                                                            fontSize: '0.95rem',
                                                            color: 'var(--text-secondary)',
                                                            marginBottom: '1.2rem',
                                                            lineHeight: '1.5',
                                                            paddingBottom: '0.8rem',
                                                            borderBottom: '1px solid var(--border)'
                                                        }}>
                                                            {t(ms.subtitle)}
                                                        </p>
                                                    )}
                                                    <ul style={{
                                                        margin: 0,
                                                        paddingLeft: '1.2rem',
                                                        color: 'var(--text-dim)',
                                                        fontSize: '0.95rem',
                                                        lineHeight: '1.7',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        gap: '0.5rem'
                                                    }}>
                                                        {ms.bullets.map((bulletKey, bIdx) => (
                                                            <li key={bIdx}>
                                                                <span style={{ color: 'var(--text-main)' }}>{t(bulletKey)}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {section.workflow && (
                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '1rem',
                                    marginTop: '2rem',
                                    marginBottom: '2rem'
                                }}>
                                    {section.workflow.map((stepItem, sIdx) => (
                                        <div key={sIdx} style={{
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            gap: '1.25rem',
                                            background: 'rgba(255, 255, 255, 0.02)',
                                            border: '1px solid var(--border)',
                                            borderRadius: '6px',
                                            padding: '1.25rem 1.5rem',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--gold)';
                                            e.currentTarget.style.background = 'rgba(212, 175, 55, 0.03)';
                                            e.currentTarget.style.transform = 'translateX(4px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--border)';
                                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                                            e.currentTarget.style.transform = 'none';
                                        }}
                                        >
                                            <div style={{
                                                minWidth: '36px',
                                                height: '36px',
                                                borderRadius: '50%',
                                                background: 'rgba(212, 175, 55, 0.15)',
                                                border: '1px solid var(--gold)',
                                                color: 'var(--gold)',
                                                fontFamily: 'var(--font-mono)',
                                                fontWeight: 'bold',
                                                fontSize: '1.1rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                flexShrink: 0
                                            }}>
                                                {stepItem.step}
                                            </div>
                                            <div>
                                                <h4 style={{
                                                    margin: '0 0 0.35rem 0',
                                                    color: 'var(--gold-bright)',
                                                    fontFamily: 'var(--font-label)',
                                                    fontSize: '1.15rem',
                                                    letterSpacing: '0.5px'
                                                }}>
                                                    {t(stepItem.title)}
                                                </h4>
                                                <p style={{
                                                    margin: 0,
                                                    color: 'var(--text-dim)',
                                                    fontSize: '0.95rem',
                                                    lineHeight: '1.6'
                                                }}>
                                                    {t(stepItem.desc)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {section.cta && (
                                <div className="cta-panel" style={{
                                    background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, rgba(10, 10, 12, 0.95) 100%)',
                                    border: '1px solid var(--gold)',
                                    borderRadius: '8px',
                                    padding: '2.5rem',
                                    marginTop: '3rem',
                                    textAlign: 'center',
                                    boxShadow: '0 0 35px rgba(212, 175, 55, 0.1)',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '1.5rem'
                                }}>
                                    <div style={{
                                        position: 'absolute',
                                        top: '-20%',
                                        right: '-10%',
                                        fontSize: '12rem',
                                        fontFamily: 'var(--font-hero)',
                                        color: 'var(--gold)',
                                        opacity: 0.03,
                                        pointerEvents: 'none',
                                        fontWeight: 'bold'
                                    }}>
                                        1061
                                    </div>
                                    <h3 style={{
                                        fontFamily: 'var(--font-hero)',
                                        fontSize: 'clamp(1.4rem, 4vw, 2rem)',
                                        color: 'var(--gold-bright)',
                                        margin: 0,
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px'
                                    }}>
                                        {t(section.cta.title)}
                                    </h3>
                                    <p style={{
                                        color: 'var(--text-dim)',
                                        fontSize: '1.1rem',
                                        lineHeight: '1.7',
                                        maxWidth: '700px',
                                        margin: 0
                                    }}>
                                        {t(section.cta.desc)}
                                    </p>
                                    <a
                                        href={section.cta.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '0.8rem',
                                            background: 'var(--gold)',
                                            color: 'var(--bg-void)',
                                            border: '1px solid var(--gold)',
                                            fontFamily: 'var(--font-label)',
                                            fontWeight: 'bold',
                                            fontSize: '1rem',
                                            padding: '1rem 2.5rem',
                                            borderRadius: '4px',
                                            textDecoration: 'none',
                                            textTransform: 'uppercase',
                                            letterSpacing: '2px',
                                            transition: 'all 0.3s ease',
                                            boxShadow: '0 4px 15px rgba(212, 175, 55, 0.25)',
                                            marginTop: '0.5rem'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'transparent';
                                            e.currentTarget.style.color = 'var(--gold)';
                                            e.currentTarget.style.boxShadow = '0 0 25px rgba(212, 175, 55, 0.4)';
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'var(--gold)';
                                            e.currentTarget.style.color = 'var(--bg-void)';
                                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(212, 175, 55, 0.25)';
                                            e.currentTarget.style.transform = 'none';
                                        }}
                                    >
                                        {t(section.cta.buttonText)} <ArrowUpRight size={20} />
                                    </a>
                                </div>
                            )}

                            {section.note && (
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: '1rem',
                                    marginTop: '1.5rem',
                                    color: "#FFFFFF",
                                    background: 'var(--bg-void)',
                                    padding: '1.5rem',
                                    borderRadius: '2px',
                                    borderLeft: '4px solid var(--gold)'
                                }}>
                                    <Lightbulb size={28} style={{ flexShrink: 0, marginTop: '2px' }} />
                                    <span style={{ fontSize: '1.05rem', lineHeight: '1.6', fontStyle: 'italic', color: 'var(--text-dim)' }}>
                                        {t(section.note)}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                    {/* Author Credit */}
                    {selectedTip.credit && (
                        <div style={{
                            marginTop: '3rem',
                            borderTop: '1px solid var(--border)',
                            paddingTop: '1.5rem',
                            textAlign: 'right',
                            fontSize: '0.9rem',
                            color: 'var(--text-dim)',
                            fontStyle: 'italic'
                        }}>
                            {t(selectedTip.credit)}
                        </div>
                    )}
                </div>
                <CommentSection key={String(selectedTip.id)} type="guide" itemId={String(selectedTip.id)} />
            </div>
        );
    }

        // Filtered Research
    const filteredPersonalResearch = PERSONAL_RESEARCH.filter(r => selectedTechCat === 'ALL' || r.category === selectedTechCat);
    const filteredAllianceResearch = ALLIANCE_RESEARCH.filter(r => selectedTechCat === 'ALL' || r.category === selectedTechCat);

    // Filtered Codex Topics
    const filteredCodexTopics = CODEX_TOPICS.filter(topic => {
        const matchesCat = selectedCodexCat === 'ALL' || topic.category === selectedCodexCat;
        const matchesSearch = !codexSearch || 
            t(topic.titleKey).toLowerCase().includes(codexSearch.toLowerCase()) ||
            t(topic.summaryKey).toLowerCase().includes(codexSearch.toLowerCase()) ||
            topic.tags.some(tag => tag.toLowerCase().includes(codexSearch.toLowerCase()));
        return matchesCat && matchesSearch;
    });

    return (
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '4rem', paddingTop: '2rem' }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h2 style={{
                    fontFamily: 'var(--font-hero)',
                    fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
                    color: "#FFFFFF",
                    textTransform: 'uppercase',
                    letterSpacing: 'clamp(1px, 0.4vw, 2px)',
                    marginBottom: '0.5rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap'
                }}>
                    <BookOpen size={40} /> {t('navigation.guides')}
                </h2>
                <p style={{ color: 'var(--text-dim)', fontSize: 'clamp(0.9rem, 2.4vw, 1.1rem)' }}>
                    {t('seo.guides.description')}
                </p>
            </div>

            {/* Sub-tab Navigation */}
            <div className="sub-tabs-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', marginBottom: '2rem' }}>
                <button
                    className={`sub-tab-button ${activeGuideTab === 'guides' ? 'active' : ''}`}
                    onClick={() => setActiveGuideTab('guides')}
                >
                    <BookOpen size={16} style={{ marginRight: '6px' }} /> Strategic Manuals
                </button>
                <button
                    className={`sub-tab-button ${activeGuideTab === 'technologies' ? 'active' : ''}`}
                    onClick={() => { setActiveGuideTab('technologies'); setSelectedTechCat('ALL'); }}
                >
                    <Zap size={16} style={{ marginRight: '6px' }} /> {t('navigation.technologies')}
                </button>
                <button
                    className={`sub-tab-button ${activeGuideTab === 'codex' ? 'active' : ''}`}
                    onClick={() => setActiveGuideTab('codex')}
                >
                    <Sparkles size={16} style={{ marginRight: '6px' }} /> {t('navigation.codex')}
                </button>
            </div>

            {/* 1. STRATEGIC GUIDES CARDS */}
            {activeGuideTab === 'guides' && (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '1.5rem',
                    alignItems: 'stretch'
                }}>
                    {[...tips]
                        .filter(tip => tip.hasDetails && tip.category !== 'news')
                        .sort((a, b) => new Date(b.publishDate || 0) - new Date(a.publishDate || 0))
                        .map(tip => (
                            <TipCard
                                key={tip.id}
                                tip={{
                                    ...tip,
                                    onClick: () => tip.hasDetails && navigate(`/guides/${tip.id}`)
                                }}
                            />
                        ))}
                </div>
            )}

            {/* 2. TECHNOLOGIES & TECH TREES */}
            {activeGuideTab === 'technologies' && (
                <div className="reveal" style={{ marginBottom: '4rem' }}>
                    
                    {/* Header Banner */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--gold)' }}>
                        <h3 style={{ margin: '0 0 0.5rem', color: 'var(--gold-bright)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Zap size={24} /> {t('research.title')}
                        </h3>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                            {t('research.subtitle')}
                        </p>
                    </div>

                    {/* Personal vs Alliance Switcher */}
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
                        <button
                            type="button"
                            onClick={() => { setTechBranch('personal'); setSelectedTechCat('ALL'); }}
                            style={{
                                padding: '0.75rem 1.5rem',
                                borderRadius: '4px',
                                border: techBranch === 'personal' ? '2px solid var(--gold)' : '1px solid var(--border)',
                                background: techBranch === 'personal' ? 'rgba(201, 168, 76, 0.15)' : 'var(--bg-surface)',
                                color: techBranch === 'personal' ? 'var(--gold-bright)' : 'var(--text-dim)',
                                fontWeight: 'bold',
                                cursor: 'pointer'
                            }}
                        >
                            {t('research.tab_personal')}
                        </button>
                        <button
                            type="button"
                            onClick={() => { setTechBranch('alliance'); setSelectedTechCat('ALL'); }}
                            style={{
                                padding: '0.75rem 1.5rem',
                                borderRadius: '4px',
                                border: techBranch === 'alliance' ? '2px solid var(--accent-teal)' : '1px solid var(--border)',
                                background: techBranch === 'alliance' ? 'rgba(78, 205, 196, 0.15)' : 'var(--bg-surface)',
                                color: techBranch === 'alliance' ? 'var(--accent-teal)' : 'var(--text-dim)',
                                fontWeight: 'bold',
                                cursor: 'pointer'
                            }}
                        >
                            {t('research.tab_alliance')}
                        </button>
                    </div>

                    {/* Category Filter Pills */}
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem', justifyContent: 'center' }}>
                        <button
                            type="button"
                            onClick={() => setSelectedTechCat('ALL')}
                            style={{
                                padding: '0.4rem 0.8rem',
                                borderRadius: '4px',
                                border: selectedTechCat === 'ALL' ? '1px solid #fff' : '1px solid var(--border)',
                                background: selectedTechCat === 'ALL' ? 'var(--bg-void)' : 'transparent',
                                color: selectedTechCat === 'ALL' ? '#fff' : 'var(--text-dim)',
                                fontSize: '0.85rem',
                                cursor: 'pointer'
                            }}
                        >
                            All Branches
                        </button>
                        {Object.keys(techBranch === 'personal' ? PERSONAL_RESEARCH_CATEGORIES : ALLIANCE_RESEARCH_CATEGORIES).map(catKey => {
                            const catMeta = (techBranch === 'personal' ? PERSONAL_RESEARCH_CATEGORIES : ALLIANCE_RESEARCH_CATEGORIES)[catKey];
                            return (
                                <button
                                    key={catKey}
                                    type="button"
                                    onClick={() => setSelectedTechCat(catKey)}
                                    style={{
                                        padding: '0.4rem 0.8rem',
                                        borderRadius: '4px',
                                        border: selectedTechCat === catKey ? `1px solid ${catMeta.color}` : '1px solid var(--border)',
                                        background: selectedTechCat === catKey ? 'var(--bg-surface)' : 'transparent',
                                        color: selectedTechCat === catKey ? catMeta.color : 'var(--text-dim)',
                                        fontSize: '0.85rem',
                                        cursor: 'pointer',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    {t(catMeta.labelKey)}
                                </button>
                            );
                        })}
                    </div>

                    {/* Research Tech Cards Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
                        {(techBranch === 'personal' ? filteredPersonalResearch : filteredAllianceResearch).map(item => {
                            const catMap = techBranch === 'personal' ? PERSONAL_RESEARCH_CATEGORIES : ALLIANCE_RESEARCH_CATEGORIES;
                            const catMeta = catMap[item.category] || catMap.GENERAL;

                            return (
                                <div
                                    key={item.id}
                                    className="card"
                                    style={{
                                        padding: '1.2rem',
                                        background: 'var(--bg-void)',
                                        border: `1px solid ${catMeta.color}`,
                                        borderLeft: `4px solid ${catMeta.color}`
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                        <span style={{ fontSize: '0.8rem', color: catMeta.color, fontWeight: 'bold' }}>
                                            #{item.num} · {t(catMeta.labelKey)}
                                        </span>
                                        <span style={{ fontSize: '0.75rem', padding: '1px 6px', borderRadius: '3px', background: 'var(--bg-surface)', color: 'var(--text-dim)' }}>
                                            {item.tiers} {t('research.tiers_label')} (I-{item.tiers === 6 ? 'VI' : (item.tiers === 5 ? 'V' : (item.tiers === 3 ? 'III' : 'I'))})
                                        </span>
                                    </div>

                                    <h4 style={{ margin: '0 0 0.4rem', fontSize: '1.15rem', color: '#fff' }}>
                                        {t(item.nameKey)}
                                    </h4>

                                    <div style={{ fontSize: '0.85rem', color: 'var(--accent-teal)', fontWeight: 'bold', marginBottom: '0.4rem' }}>
                                        ★ {t(item.effectKey)}
                                    </div>

                                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4' }}>
                                        {t(item.descKey)}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* 3. GAME MECHANICS CODEX (148+ TOPICS) */}
            {activeGuideTab === 'codex' && (
                <div className="reveal" style={{ marginBottom: '4rem' }}>
                    
                    {/* Header Banner */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem', borderLeft: '4px solid #ef4444' }}>
                        <h3 style={{ margin: '0 0 0.5rem', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Sparkles size={24} /> {t('codex.title')}
                        </h3>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                            {t('codex.subtitle')}
                        </p>
                    </div>

                    {/* Search & Category filter */}
                    <div style={{
                        background: 'var(--bg-surface)',
                        padding: '1.25rem',
                        borderRadius: '4px',
                        border: '1px solid var(--border)',
                        marginBottom: '1.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem'
                    }}>
                        {/* Search Input */}
                        <div style={{ position: 'relative', width: '100%' }}>
                            <Search size={18} style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '12px', color: 'var(--text-dim)' }} />
                            <input
                                type="text"
                                value={codexSearch}
                                onChange={(e) => setCodexSearch(e.target.value)}
                                placeholder={t('codex.search_placeholder')}
                                style={{
                                    width: '100%',
                                    boxSizing: 'border-box',
                                    padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                                    borderRadius: '4px',
                                    background: 'var(--bg-void)',
                                    border: '1px solid var(--border)',
                                    color: '#fff',
                                    fontSize: '0.95rem',
                                    outline: 'none'
                                }}
                            />
                        </div>

                        {/* Category Pills */}
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                            <button
                                type="button"
                                onClick={() => setSelectedCodexCat('ALL')}
                                style={{
                                    padding: '0.45rem 0.9rem',
                                    borderRadius: '4px',
                                    border: selectedCodexCat === 'ALL' ? '1px solid var(--gold)' : '1px solid var(--border)',
                                    background: selectedCodexCat === 'ALL' ? 'rgba(201, 168, 76, 0.15)' : 'var(--bg-void)',
                                    color: selectedCodexCat === 'ALL' ? 'var(--gold-bright)' : 'var(--text-dim)',
                                    fontSize: '0.85rem',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                {t('codex.filter_all_cats')}
                            </button>
                            {Object.keys(CODEX_CATEGORIES).map(catKey => {
                                const catMeta = CODEX_CATEGORIES[catKey];
                                return (
                                    <button
                                        key={catKey}
                                        type="button"
                                        onClick={() => setSelectedCodexCat(catKey)}
                                        style={{
                                            padding: '0.45rem 0.9rem',
                                            borderRadius: '4px',
                                            border: selectedCodexCat === catKey ? `1px solid ${catMeta.color}` : '1px solid var(--border)',
                                            background: selectedCodexCat === catKey ? 'var(--bg-surface)' : 'var(--bg-void)',
                                            color: selectedCodexCat === catKey ? catMeta.color : 'var(--text-dim)',
                                            fontSize: '0.85rem',
                                            cursor: 'pointer',
                                            fontWeight: 'bold',
                                            transition: 'all 0.2s ease'
                                        }}
                                    >
                                        {t(catMeta.labelKey)}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Codex Articles List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {filteredCodexTopics.map(topic => {
                            const isExpanded = expandedTopicId === topic.id;
                            const catMeta = CODEX_CATEGORIES[topic.category] || CODEX_CATEGORIES.COMBAT;

                            return (
                                <div
                                    key={topic.id}
                                    className="card"
                                    style={{
                                        padding: '1.2rem',
                                        background: 'var(--bg-void)',
                                        border: `1px solid ${catMeta.color}`,
                                        borderLeft: `4px solid ${catMeta.color}`,
                                        cursor: 'pointer'
                                    }}
                                    onClick={() => setExpandedTopicId(isExpanded ? null : topic.id)}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                                            <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '4px', background: catMeta.color, color: '#000', fontWeight: 'bold' }}>
                                                {topic.badge}
                                            </span>
                                            <h4 style={{ margin: 0, fontSize: '1.15rem', color: '#fff' }}>
                                                {t(topic.titleKey)}
                                            </h4>
                                        </div>
                                        <div style={{ color: 'var(--text-dim)' }}>
                                            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                        </div>
                                    </div>

                                    <p style={{ margin: '0.5rem 0 0', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                                        {t(topic.summaryKey)}
                                    </p>

                                    {isExpanded && (
                                        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', background: 'var(--bg-surface)', padding: '1rem', borderRadius: '4px' }}>
                                            <p style={{ margin: 0, color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: '1.6', whiteSpace: 'pre-line' }}>
                                                {t(topic.detailsKey)}
                                            </p>

                                            {/* Tags and Deep Link Bar */}
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.08)', flexWrap: 'wrap', gap: '0.75rem' }}>
                                                {/* Tags */}
                                                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                                                    {topic.tags && topic.tags.map(tag => (
                                                        <button
                                                            key={tag}
                                                            type="button"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setCodexSearch(tag);
                                                            }}
                                                            style={{
                                                                background: 'rgba(255,255,255,0.06)',
                                                                border: '1px solid rgba(255,255,255,0.1)',
                                                                color: 'var(--text-dim)',
                                                                fontSize: '0.75rem',
                                                                padding: '2px 8px',
                                                                borderRadius: '3px',
                                                                cursor: 'pointer'
                                                            }}
                                                        >
                                                            #{tag}
                                                        </button>
                                                    ))}
                                                </div>

                                                {/* Deep Link CTA */}
                                                {topic.deepLink && (
                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            if (topic.deepLink.tab) {
                                                                navigate(`${topic.deepLink.path}?tab=${topic.deepLink.tab}`);
                                                            } else {
                                                                navigate(topic.deepLink.path);
                                                            }
                                                        }}
                                                        style={{
                                                            display: 'inline-flex',
                                                            alignItems: 'center',
                                                            gap: '0.4rem',
                                                            background: 'var(--gold)',
                                                            color: 'var(--bg-void)',
                                                            padding: '0.45rem 0.9rem',
                                                            borderRadius: '4px',
                                                            border: 'none',
                                                            fontWeight: 'bold',
                                                            fontSize: '0.85rem',
                                                            cursor: 'pointer',
                                                            transition: 'all 0.2s ease'
                                                        }}
                                                    >
                                                        <span>{t(topic.deepLink.labelKey)}</span>
                                                        <ArrowUpRight size={15} />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
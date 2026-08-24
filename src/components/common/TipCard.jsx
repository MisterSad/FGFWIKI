import React from 'react';
import { Lightbulb, Star, BookOpen, Swords, Rocket, Users, Calendar, Trophy, Coins, Hammer, Home, Crown, Globe, Gamepad2, Newspaper } from 'lucide-react';

const CATEGORY_ICONS = {
    beginner: BookOpen,
    combat: Swords,
    meta_ships: Rocket,
    ground: Users,
    events: Calendar,
    tier_list: Trophy,
    economy: Coins,
    builder: Hammer,
    gameplay: Gamepad2,
    vip: Crown,
    migration: Globe,
    news: Newspaper
};

import { useTranslation } from 'react-i18next';

export default function TipCard({ tip }) {
    const { t, i18n } = useTranslation();
    const IconComponent = CATEGORY_ICONS[tip.category] || Lightbulb;

    return (
        <div className="card reveal" style={{
            display: 'flex',
            flexDirection: 'column',
            padding: 'clamp(1rem, 4vw, 2rem)',
            height: '100%',
            boxSizing: 'border-box',
            cursor: tip.hasDetails ? 'pointer' : 'default'
        }}
            onClick={tip.hasDetails ? tip.onClick : undefined}
        >
            <div className="scan-line"></div>

            {/* Corner Ribbon */}
            {(tip.isExclusive || tip.isNew || tip.isUpdate) && (
                <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '80px',
                    height: '80px',
                    overflow: 'hidden',
                    zIndex: 10,
                    pointerEvents: 'none'
                }}>
                    <div style={{
                        position: 'absolute',
                        top: '18px',
                        right: '-18px',
                        width: '100px',
                        background: 'var(--gold)',
                        color: 'var(--bg-void)',
                        textAlign: 'center',
                        fontSize: '0.65rem',
                        fontWeight: '800',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        transform: 'rotate(45deg)',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        padding: '4px 0',
                        fontFamily: 'var(--font-label)'
                    }}>
                        {tip.isExclusive ? t('common.exclusive') : (tip.isUpdate ? t('common.update', 'Update') : t('common.new'))}
                    </div>
                </div>
            )}

            {/* Ornaments for important cards */}
            {tip.highlight && (
                <>
                    <div className="corner-tl"></div>
                    <div className="corner-br"></div>
                </>
            )}

            {/* Decorative Icon Background */}
            <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                opacity: 0.05,
                transform: 'rotate(15deg)',
                pointerEvents: 'none',
                color: "#FFFFFF"
            }}>
                <IconComponent size={140} strokeWidth={1} />
            </div>

            <div style={{ flex: 1, position: 'relative', zIndex: 2 }}>
                <h3 style={{
                    color: 'var(--text-primary)',
                    marginTop: 0,
                    marginBottom: '1rem',
                    borderBottom: '1px solid var(--border)',
                    paddingBottom: '0.8rem',
                    display: 'block' // Ensure full width border
                }}>
                    {t(tip.title)}
                </h3>

                <p style={{
                    color: 'var(--text-secondary)',
                    margin: 0
                }}>
                    {t(tip.content)}
                </p>
            </div>

            <div style={{
                marginTop: 'auto',
                paddingTop: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                position: 'relative',
                zIndex: 2
            }}>
                {tip.publishDate ? (
                    <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        color: 'var(--text-dim)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem'
                    }}>
                        <Calendar size={13} style={{ color: 'var(--gold)' }} />
                        {new Date(tip.publishDate).toLocaleDateString(i18n.language || 'en', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                        })}
                    </span>
                ) : <span />}

                {tip.hasDetails && (
                    <div style={{
                        color: "#FFFFFF",
                        fontFamily: 'var(--font-label)',
                        fontSize: '0.85rem',
                        textTransform: 'uppercase',
                        letterSpacing: '2px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        opacity: 0.85
                    }}>
                        {t(tip.category === 'news' ? 'common.read_news' : 'hero.cta', 'DETAILS')}
                        <span style={{ fontSize: '1.1em', color: 'var(--gold)' }}>→</span>
                    </div>
                )}
            </div>
        </div>
    );
}

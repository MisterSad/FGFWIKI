import React, { useState } from 'react';
import { useSearchParams } from 'react-router';
import { shipDecks } from '../../data/gameData';
import { STYLES, COMBAT_SHIPS, FLAGSHIP_COMPONENTS, COMPONENT_QUALITIES } from '../../data/combatShipsData';
import TeamDisplay from '../common/TeamDisplay';
import { Rocket, Shield, Crosshair, Zap, Star, Brain, Layers, Sparkles, Compass, ShieldAlert, CheckCircle2, ArrowRight } from 'lucide-react';
import { useTranslation, Trans } from 'react-i18next';

export default function FlagshipGuide() {
    const { t } = useTranslation();
    const [searchParams, setSearchParams] = useSearchParams();
    const activeTab = searchParams.get('tab') || 'guide';

    // Ship hangar filters
    const [selectedHangarStyle, setSelectedHangarStyle] = useState('ALL');

    const setActiveTab = (tab) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set('tab', tab);
        setSearchParams(newParams);
    };

    const filteredHangarShips = COMBAT_SHIPS.filter(s => {
        return selectedHangarStyle === 'ALL' || s.style === selectedHangarStyle;
    });

    return (
        <div className="container" style={{ maxWidth: '1100px', margin: '0 auto', color: 'var(--text-main)' }}>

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
                    <Rocket size={40} /> {t('flagships.title')}
                </h2>
                <p style={{ color: 'var(--text-dim)', fontSize: 'clamp(0.9rem, 2.4vw, 1.1rem)' }}>
                    {t('flagships.subtitle')}
                </p>
            </div>

            {/* Sub-tab switcher */}
            <div className="sub-tabs-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', marginBottom: '2rem' }}>
                <button
                    className={`sub-tab-button ${activeTab === 'guide' ? 'active' : ''}`}
                    onClick={() => setActiveTab('guide')}
                >
                    <Rocket size={16} style={{ marginRight: '6px' }} /> {t('navigation.flagships')}
                </button>
                <button
                    className={`sub-tab-button ${activeTab === 'hangar' ? 'active' : ''}`}
                    onClick={() => setActiveTab('hangar')}
                >
                    <Crosshair size={16} style={{ marginRight: '6px' }} /> {t('navigation.hangar')} ({COMBAT_SHIPS.length})
                </button>
                <button
                    className={`sub-tab-button ${activeTab === 'components' ? 'active' : ''}`}
                    onClick={() => setActiveTab('components')}
                >
                    <Zap size={16} style={{ marginRight: '6px' }} /> {t('navigation.components')}
                </button>
                <button
                    className={`sub-tab-button ${activeTab === 'decks' ? 'active' : ''}`}
                    onClick={() => setActiveTab('decks')}
                >
                    <Layers size={16} style={{ marginRight: '6px' }} /> {t('navigation.flagship_decks')}
                </button>
            </div>

            {/* 1. FLAGSHIPS GUIDE */}
            {activeTab === 'guide' && (
                <>
                    {/* Fundamentals */}
                    <section className="card reveal" style={{ padding: 'clamp(1rem, 4vw, 2rem)', marginBottom: 'clamp(2rem, 5vw, 3rem)', borderLeft: '4px solid var(--gold)' }}>
                        <h3 style={{ fontFamily: 'var(--font-hero)', textTransform: 'uppercase', fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '1.5rem', marginTop: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Shield size={28} /> <span className="label-text">{t('flagships.fundamentals')}</span>
                        </h3>

                        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                            <div>
                                <h4 style={{ color: "#FFFFFF", marginBottom: '0.5rem' }}>{t('flagships.vessels_vs_energy')}</h4>
                                <p style={{ lineHeight: '1.6', color: 'var(--text-dim)' }}>
                                    <Trans i18nKey="flagships.vessels_vs_energy_desc" components={{ 1: <strong />, 3: <strong /> }} />
                                </p>
                            </div>
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                            <h4 className="label-text" style={{ color: "#FFFFFF", marginBottom: '1rem' }}>{t('flagships.promotion_costs')}</h4>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ fontFamily: 'var(--font-mono)', width: '100%', borderCollapse: 'collapse', color: 'var(--text-dim)' }}>
                                    <thead>
                                        <tr style={{ background: 'var(--bg-void)', borderBottom: '1px solid var(--border)' }}>
                                            <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-primary)' }}>{t('flagships.rank')}</th>
                                            <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-primary)' }}>{t('flagships.blueprints_required')}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { rank: 1, cost: 100 },
                                            { rank: 2, cost: 200 },
                                            { rank: 3, cost: 400 },
                                            { rank: 4, cost: 600 },
                                            { rank: 5, cost: 800 },
                                            { rank: 6, cost: 1200 }
                                        ].map((row, idx) => (
                                            <tr key={idx} style={{ background: idx % 2 === 0 ? 'var(--bg-surface)' : 'transparent', borderBottom: '1px solid var(--border)' }}>
                                                <td style={{ padding: '0.8rem 1rem', color: 'var(--text-primary)' }}>{t('flagships.rank')} {row.rank}</td>
                                                <td style={{ padding: '0.8rem 1rem', color: 'var(--accent-teal)' }}>{row.cost}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>

                    {/* Ship Analysis Grid */}
                    <h3 className="reveal" style={{ transitionDelay: '0.1s', fontFamily: 'var(--font-hero)', textTransform: 'uppercase', fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Zap size={28} /> <span className="label-text">{t('flagships.ship_analysis')}</span>
                    </h3>

                    <div style={{ display: 'grid', gap: '2rem', marginBottom: '4rem' }}>

                        {/* GRAM */}
                        <div className="card reveal" style={{ transitionDelay: '0.2s', background: 'var(--bg-void)', borderRadius: '2px', overflow: 'hidden', border: '1px solid var(--gold)', borderLeft: '4px solid var(--gold)' }}>
                            <div style={{ padding: '1.5rem', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}>
                                <h4 className="label-text" style={{ margin: 0, fontSize: '1.5rem', color: "#FFFFFF", display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {t('flagships.gram.title')}
                                </h4>
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{t('flagships.gram.subtitle')}</span>
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <p style={{ color: 'var(--text-dim)', marginBottom: '1rem' }}>
                                    <strong style={{ color: 'var(--text-primary)' }}>Strengths:</strong> <Trans i18nKey="flagships.gram.strengths" components={{ 1: <strong /> }} />
                                </p>
                                <h5 className="label-text" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{t('flagships.gram.strategy_title')}</h5>
                                <ul style={{ color: 'var(--text-dim)', paddingLeft: '1.2rem', marginBottom: '1rem' }}>
                                    <li><Trans i18nKey="flagships.gram.strategy_early" components={{ 0: <strong /> }} /></li>
                                    <li><Trans i18nKey="flagships.gram.strategy_late" components={{ 0: <strong /> }} /></li>
                                    <li><Trans i18nKey="flagships.gram.strategy_use" components={{ 0: <strong /> }} /></li>
                                </ul>
                                <h5 className="label-text" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{t('flagships.gram.abilities_title')}</h5>
                                <ul style={{ color: 'var(--text-dim)', paddingLeft: '1.2rem' }}>
                                    <li><Trans i18nKey="flagships.gram.ability1" components={{ 0: <strong style={{ color: "#FFFFFF" }} /> }} /></li>
                                    <li><Trans i18nKey="flagships.gram.ability2" components={{ 0: <strong style={{ color: "#FFFFFF" }} /> }} /></li>
                                </ul>
                            </div>
                        </div>

                        {/* OPPORTUNITY */}
                        <div className="card reveal" style={{ transitionDelay: '0.3s', background: 'var(--bg-void)', borderRadius: '2px', overflow: 'hidden', border: '1px solid var(--accent-teal)', borderLeft: '4px solid var(--accent-teal)' }}>
                            <div style={{ padding: '1.5rem', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}>
                                <h4 className="label-text" style={{ margin: 0, fontSize: '1.5rem', color: 'var(--accent-teal)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {t('flagships.opportunity.title')}
                                </h4>
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{t('flagships.opportunity.subtitle')}</span>
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <p style={{ color: 'var(--text-dim)', marginBottom: '1rem' }}>
                                    <strong style={{ color: 'var(--text-primary)' }}>Strengths:</strong> <Trans i18nKey="flagships.opportunity.strengths" components={{ 1: <strong /> }} />
                                </p>
                                <div style={{ background: 'var(--bg-surface)', padding: '1rem', borderRadius: '2px', marginBottom: '1rem', borderLeft: '3px solid var(--accent-teal)' }}>
                                    <Trans i18nKey="flagships.opportunity.strategic_note" components={{ 0: <strong style={{ color: 'var(--accent-teal)' }} /> }} />
                                </div>
                                <h5 className="label-text" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{t('flagships.opportunity.strategy_title')}</h5>
                                <ul style={{ color: 'var(--text-dim)', paddingLeft: '1.2rem', marginBottom: '1rem' }}>
                                    <li><Trans i18nKey="flagships.opportunity.strategy_early" components={{ 0: <strong /> }} /></li>
                                    <li><Trans i18nKey="flagships.opportunity.strategy_late" components={{ 0: <strong /> }} /></li>
                                    <li><Trans i18nKey="flagships.opportunity.strategy_use" components={{ 0: <strong /> }} /></li>
                                </ul>
                                <h5 className="label-text" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{t('flagships.opportunity.abilities_title')}</h5>
                                <ul style={{ color: 'var(--text-dim)', paddingLeft: '1.2rem' }}>
                                    <li><Trans i18nKey="flagships.opportunity.ability1" components={{ 0: <strong style={{ color: 'var(--accent-teal)' }} /> }} /></li>
                                    <li><Trans i18nKey="flagships.opportunity.ability2" components={{ 0: <strong style={{ color: 'var(--accent-teal)' }} /> }} /></li>
                                </ul>
                            </div>
                        </div>

                        {/* DEMERZEL */}
                        <div className="card reveal" style={{ transitionDelay: '0.4s', background: 'var(--bg-void)', borderRadius: '2px', overflow: 'hidden', border: '1px solid var(--accent-blue)', borderLeft: '4px solid var(--accent-blue)' }}>
                            <div style={{ padding: '1.5rem', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}>
                                <h4 className="label-text" style={{ margin: 0, fontSize: '1.5rem', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {t('flagships.demerzel.title')}
                                </h4>
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{t('flagships.demerzel.subtitle')}</span>
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <p style={{ color: 'var(--text-dim)', marginBottom: '1rem' }}>
                                    <strong style={{ color: 'var(--text-primary)' }}>Strengths:</strong> <Trans i18nKey="flagships.demerzel.strengths" components={{ 1: <strong /> }} />
                                </p>
                                <div style={{ background: 'var(--bg-surface)', padding: '1rem', borderRadius: '2px', marginBottom: '1rem', borderLeft: '3px solid var(--accent-blue)' }}>
                                    <Trans i18nKey="flagships.demerzel.strategic_note" components={{ 0: <strong style={{ color: 'var(--accent-blue)' }} /> }} />
                                </div>
                                <h5 className="label-text" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{t('flagships.demerzel.strategy_title')}</h5>
                                <ul style={{ color: 'var(--text-dim)', paddingLeft: '1.2rem', marginBottom: '1rem' }}>
                                    <li><Trans i18nKey="flagships.demerzel.strategy_early" components={{ 0: <strong /> }} /></li>
                                    <li><Trans i18nKey="flagships.demerzel.strategy_late" components={{ 0: <strong /> }} /></li>
                                    <li><Trans i18nKey="flagships.demerzel.strategy_use" components={{ 0: <strong /> }} /></li>
                                </ul>
                                <h5 className="label-text" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{t('flagships.demerzel.abilities_title')}</h5>
                                <ul style={{ color: 'var(--text-dim)', paddingLeft: '1.2rem' }}>
                                    <li><Trans i18nKey="flagships.demerzel.ability1" components={{ 0: <strong style={{ color: 'var(--accent-blue)' }} /> }} /></li>
                                    <li><Trans i18nKey="flagships.demerzel.ability2" components={{ 0: <strong style={{ color: 'var(--accent-blue)' }} /> }} /></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* 2. HANGAR (12 COMBAT SHIPS & STYLE ADVANTAGE TRIANGLE) */}
            {activeTab === 'hangar' && (
                <div className="reveal" style={{ marginBottom: '4rem' }}>
                    
                    {/* Style Triangle Banner */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', borderLeft: '4px solid var(--gold)', background: 'linear-gradient(135deg, rgba(201,168,76,0.06) 0%, rgba(78,205,196,0.06) 100%)' }}>
                        <h3 style={{ margin: '0 0 0.5rem', color: 'var(--gold-bright)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Crosshair size={24} /> {t('ships.triangle_title')}
                        </h3>
                        <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                            {t('ships.triangle_desc')}
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                            <div style={{ background: 'var(--bg-void)', padding: '0.8rem', borderRadius: '4px', border: '1px solid #f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <strong style={{ color: '#f59e0b' }}>KINETIC</strong>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>
                                    deals +5% to <ArrowRight size={14} /> <strong style={{ color: 'var(--accent-blue)' }}>ION</strong>
                                </span>
                            </div>
                            <div style={{ background: 'var(--bg-void)', padding: '0.8rem', borderRadius: '4px', border: '1px solid var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <strong style={{ color: 'var(--accent-blue)' }}>ION</strong>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>
                                    deals +5% to <ArrowRight size={14} /> <strong style={{ color: 'var(--accent-teal)' }}>BEAM</strong>
                                </span>
                            </div>
                            <div style={{ background: 'var(--bg-void)', padding: '0.8rem', borderRadius: '4px', border: '1px solid var(--accent-teal)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <strong style={{ color: 'var(--accent-teal)' }}>BEAM</strong>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>
                                    deals +5% to <ArrowRight size={14} /> <strong style={{ color: '#f59e0b' }}>KINETIC</strong>
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Style Filters */}
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                        {['ALL', 'KINETIC', 'BEAM', 'ION'].map(stKey => (
                            <button
                                key={stKey}
                                type="button"
                                onClick={() => setSelectedHangarStyle(stKey)}
                                style={{
                                    padding: '0.6rem 1.2rem',
                                    borderRadius: '4px',
                                    border: selectedHangarStyle === stKey ? '1px solid var(--gold)' : '1px solid var(--border)',
                                    background: selectedHangarStyle === stKey ? 'rgba(201,168,76,0.15)' : 'var(--bg-surface)',
                                    color: selectedHangarStyle === stKey ? 'var(--gold-bright)' : 'var(--text-secondary)',
                                    fontWeight: 'bold',
                                    cursor: 'pointer'
                                }}
                            >
                                {stKey === 'ALL' ? 'All Styles' : t(STYLES[stKey]?.labelKey || stKey)}
                            </button>
                        ))}
                    </div>

                    {/* Ships Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.2rem' }}>
                        {filteredHangarShips.map(ship => {
                            const stMeta = STYLES[ship.style];

                            return (
                                <div
                                    key={ship.id}
                                    className="card"
                                    style={{
                                        padding: '1.2rem',
                                        background: 'var(--bg-void)',
                                        border: `1px solid ${stMeta.color}`,
                                        borderLeft: `4px solid ${stMeta.color}`,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between'
                                    }}
                                >
                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                            <span style={{ fontSize: '0.8rem', padding: '2px 8px', borderRadius: '4px', background: stMeta.color, color: '#000', fontWeight: 'bold' }}>
                                                {ship.tier} {ship.isVariant ? '(Variant)' : ''}
                                            </span>
                                            <span style={{ fontSize: '0.8rem', color: stMeta.color, fontWeight: 'bold' }}>
                                                {t(stMeta.labelKey)}
                                            </span>
                                        </div>

                                        <h4 style={{ margin: '0 0 0.4rem', fontSize: '1.2rem', color: '#fff' }}>
                                            {t(ship.nameKey)}
                                        </h4>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '0.75rem' }}>
                                            {t(ship.roleKey)}
                                        </div>

                                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4' }}>
                                            {t(ship.descKey)}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* 3. COMPONENTS, SET BONUS & ENERGY RESONANCE */}
            {activeTab === 'components' && (
                <div className="reveal" style={{ marginBottom: '4rem' }}>
                    
                    {/* Suit Bonus & Resonance Banner */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', borderLeft: '4px solid var(--accent-teal)' }}>
                        <h3 style={{ margin: '0 0 0.5rem', color: 'var(--accent-teal)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Zap size={24} /> {t('flagships.resonance_title')}
                        </h3>
                        <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                            {t('flagships.resonance_desc')}
                        </p>

                        <div style={{ background: 'var(--bg-void)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--border)' }}>
                            <h4 style={{ margin: '0 0 0.4rem', color: 'var(--gold-bright)', fontSize: '1rem' }}>
                                <Sparkles size={16} style={{ display: 'inline', marginRight: '6px' }} /> {t('flagships.suit_bonus_title')}
                            </h4>
                            <p style={{ margin: 0, color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                                {t('flagships.suit_bonus_desc')}
                            </p>
                        </div>
                    </div>

                    {/* 5 Component Slots */}
                    <h3 style={{ color: '#fff', fontSize: '1.4rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Shield size={20} /> The 5 Flagship Component Slots
                    </h3>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
                        {FLAGSHIP_COMPONENTS.map((comp, idx) => (
                            <div key={comp.id} className="card" style={{ padding: '1.2rem', borderLeft: '4px solid var(--gold)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    <span style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(201,168,76,0.2)', color: 'var(--gold-bright)', fontSize: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        {idx + 1}
                                    </span>
                                    <h4 style={{ margin: 0, color: '#fff', fontSize: '1.1rem' }}>
                                        {t(comp.nameKey)}
                                    </h4>
                                </div>
                                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                    {t(comp.roleKey)}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Component Qualities */}
                    <h3 style={{ color: '#fff', fontSize: '1.4rem', marginBottom: '1rem' }}>
                        Component Qualities & Power Boosts
                    </h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                        {COMPONENT_QUALITIES.map(q => (
                            <div key={q.id} className="card" style={{ padding: '0.8rem 1.2rem', borderLeft: `4px solid ${q.color}`, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: q.color }} />
                                <strong style={{ color: q.color, fontSize: '0.95rem' }}>{t(q.labelKey)}</strong>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 4. FLEET DECKS */}
            {activeTab === 'decks' && (
                <div className="reveal" style={{ marginBottom: '4rem' }}>
                    <div className="card" style={{ padding: 'clamp(1rem, 3vw, 2rem)', marginBottom: '2rem', borderLeft: '4px solid var(--gold)' }}>
                        <h3 style={{ fontFamily: 'var(--font-hero)', color: 'var(--gold-bright)', margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Layers size={24} /> {t('flagship_decks.title')}
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                            {t('flagship_decks.desc')}
                        </p>
                    </div>

                    <div style={{ display: 'grid', gap: '2rem' }}>
                        {shipDecks.map((deck, idx) => (
                            <TeamDisplay key={idx} team={deck} />
                        ))}
                    </div>
                </div>
            )}

        </div>
    );
}

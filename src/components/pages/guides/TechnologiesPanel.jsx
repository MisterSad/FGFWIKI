import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Zap } from 'lucide-react';
import {
    PERSONAL_RESEARCH,
    PERSONAL_RESEARCH_CATEGORIES,
    ALLIANCE_RESEARCH,
    ALLIANCE_RESEARCH_CATEGORIES
} from '../../../data/researchData';

/**
 * Personal and alliance technology trees. Owns its own branch and category
 * filters so switching them re-renders this panel alone, not the whole page.
 */
export default function TechnologiesPanel() {
    const { t } = useTranslation();
    const [techBranch, setTechBranch] = useState('personal'); // 'personal' | 'alliance'
    const [selectedTechCat, setSelectedTechCat] = useState('ALL');

    const filteredPersonalResearch = PERSONAL_RESEARCH.filter(r => selectedTechCat === 'ALL' || r.category === selectedTechCat);
    const filteredAllianceResearch = ALLIANCE_RESEARCH.filter(r => selectedTechCat === 'ALL' || r.category === selectedTechCat);

    return (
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
    );
}

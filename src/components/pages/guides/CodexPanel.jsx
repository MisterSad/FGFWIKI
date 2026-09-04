import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Sparkles, ArrowUpRight, Search, ChevronDown, ChevronUp } from 'lucide-react';
import { CODEX_CATEGORIES, CODEX_TOPICS } from '../../../data/gameCodexData';

/**
 * Game mechanics codex. Owns its search, category filter and expanded topic so
 * that typing in the search box no longer re-renders the entire Guides tree.
 */
export default function CodexPanel() {
    const { t } = useTranslation();
    const navigate = useNavigate(); // codex entries deep-link into other pages
    const [codexSearch, setCodexSearch] = useState('');
    const [selectedCodexCat, setSelectedCodexCat] = useState('ALL');
    const [expandedTopicId, setExpandedTopicId] = useState(null);

    const filteredCodexTopics = CODEX_TOPICS.filter(topic => {
        const matchesCat = selectedCodexCat === 'ALL' || topic.category === selectedCodexCat;
        const matchesSearch = !codexSearch ||
            t(topic.titleKey).toLowerCase().includes(codexSearch.toLowerCase()) ||
            t(topic.summaryKey).toLowerCase().includes(codexSearch.toLowerCase()) ||
            topic.tags.some(tag => tag.toLowerCase().includes(codexSearch.toLowerCase()));
        return matchesCat && matchesSearch;
    });

    return (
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
    );
}

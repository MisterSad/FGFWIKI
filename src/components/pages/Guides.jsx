import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { tips } from '../../data/gameData';
import TipCard from '../common/TipCard';
import { BookOpen, Sparkles, Zap } from 'lucide-react';
import GuideDetail from './guides/GuideDetail';
import TechnologiesPanel from './guides/TechnologiesPanel';
import CodexPanel from './guides/CodexPanel';

/**
 * Guides index: routes between the single-guide article view and the three
 * tabbed sections. Each tab owns its own state in its own component, so this
 * orchestrator only tracks which one is visible.
 */
export default function Guides() {
    const { t } = useTranslation();
    const { guideId } = useParams();
    const navigate = useNavigate();

    const [activeGuideTab, setActiveGuideTab] = useState('guides'); // 'guides' | 'technologies' | 'codex'

    const selectedTip = guideId ? tips.find(tip => String(tip.id) === guideId && tip.category !== 'news') : null;

    const closeModal = () => navigate('/guides');

    if (selectedTip && selectedTip.hasDetails) {
        return <GuideDetail tip={selectedTip} onBack={closeModal} />;
    }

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
                    onClick={() => setActiveGuideTab('technologies')}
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

            {activeGuideTab === 'technologies' && <TechnologiesPanel />}

            {activeGuideTab === 'codex' && <CodexPanel />}
        </div>
    );
}

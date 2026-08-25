import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { groundTeams } from '../../data/gameData';
import { CREW_MEMBERS, CREW_RARITIES, CREW_TYPES, CREW_ROLES } from '../../data/crewData';
import { WEAPON_SERIES, WEAPON_EXP_MODULES } from '../../data/weaponsData';
import { CHAMPIONS_DETAIL } from '../../data/championsDetailData';
import TeamDisplay from '../common/TeamDisplay';
import { Trophy, Star, Shield, Zap, Crosshair, Users, Sparkles, Hammer, Wrench, Utensils, Boxes, FlaskConical, TrendingUp, Cpu, Droplets, Brain, Swords, Crown, Search, X, ChevronRight, Check } from 'lucide-react';
import { useTranslation, Trans } from 'react-i18next';

// Helper component for Tier List Layout
const getTierColor = (tier) => {
    switch (tier) {
        case 'S+': return '#ff4d4d'; // Bright Red S+
        case 'S': return '#ff8c00';  // Orange
        case 'A+': return '#ffd700'; // Gold
        case 'A': return '#adff2f';  // Green-Yellow
        case 'B+': return '#00bfff'; // Light Blue
        case 'B': return '#1e90ff';  // Dodger Blue
        default: return 'var(--text-dim)';
    }
};

const ChampionTierEntry = ({ champion, onSelect }) => {
    const [imageError, setImageError] = useState(false);

    return (
        <div 
            className="champion-tier-entry" 
            onClick={() => onSelect && onSelect(champion.name)}
            style={{ cursor: onSelect ? 'pointer' : 'default' }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect && onSelect(champion.name); } }}
        >
            {/* Left: Image + Tier Badge */}
            <div className="champion-tier-entry__avatar">
                <div style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: 'var(--bg-surface)',
                    border: `2px solid ${getTierColor(champion.tier)}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                }}>
                    {!imageError ? (
                        <img
                            src={`/images/${champion.name}.webp`}
                            loading="lazy"
                            decoding="async"
                            alt={champion.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={() => setImageError(true)}
                        />
                    ) : (
                        <Users size={32} color="var(--text-secondary)" />
                    )}
                </div>
                {/* Tier Badge */}
                <div style={{
                    position: 'absolute',
                    bottom: '-6px',
                    right: '-6px',
                    background: getTierColor(champion.tier),
                    color: '#fff',
                    fontWeight: '900',
                    fontSize: '0.8rem',
                    padding: '2px 7px',
                    borderRadius: '10px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.5)',
                    border: '1px solid rgba(255,255,255,0.2)'
                }}>
                    {champion.tier}
                </div>
            </div>

            <div className="champion-tier-entry__name">
                <h4 style={{ margin: 0, color: 'var(--text-primary)', fontSize: 'clamp(1rem, 3vw, 1.3rem)' }}>
                    {champion.name}
                </h4>
            </div>

            <div className="champion-tier-entry__desc">
                <span style={{ color: 'var(--text-dim)', fontStyle: 'italic', fontSize: 'clamp(0.9rem, 2.4vw, 1.15rem)', lineHeight: '1.5' }}>
                    {champion.descKey ? <Trans i18nKey={champion.descKey} /> : null}
                </span>
            </div>
        </div>
    );
};

const tierListData = [
    {
        id: 'kinetic',
        titleKey: 'champions.kinetic',
        icon: Crosshair,
        color: "#FFFFFF",
        champions: [
            { name: 'Zora Dominii', tier: 'S+', descKey: 'champions.desc.zora' },
            { name: 'Killer Bee', tier: 'S+', descKey: 'champions.desc.killer_bee' },
            { name: 'Eva von Trier', tier: 'S', descKey: 'champions.desc.eva' },
            { name: 'Cocoon', tier: 'A', descKey: 'champions.desc.cocoon' },
            { name: 'Riian Dessos', tier: 'A', descKey: 'champions.desc.riian' },
            { name: 'Lani Verita', tier: 'B+', descKey: 'champions.desc.lani' }
        ]
    },
    {
        id: 'beam',
        titleKey: 'champions.beam',
        icon: Zap,
        color: 'var(--accent-teal)',
        champions: [
            { name: 'Evan Rogers', tier: 'S+', descKey: 'champions.desc.evan' },
            { name: 'Aliya', tier: 'A+', descKey: 'champions.desc.aliya' },
            { name: 'Doug Rockwell', tier: 'A', descKey: 'champions.desc.doug' },
            { name: 'Klara', tier: 'A', descKey: 'champions.desc.klara' },
            { name: 'Lucius Pullo', tier: 'B+', descKey: 'champions.desc.lucius' }
        ]
    },
    {
        id: 'ion',
        titleKey: 'champions.ion',
        icon: Star,
        color: 'var(--accent-blue)',
        champions: [
            { name: 'Ajita', tier: 'S+', descKey: 'champions.desc.ajita' },
            { name: 'Lily', tier: 'S', descKey: 'champions.desc.lily' },
            { name: 'Jodie Beart', tier: 'A+', descKey: 'champions.desc.jodi' },
            { name: 'Kama Moai', tier: 'A', descKey: 'champions.desc.kama' },
            { name: 'Phade', tier: 'B', descKey: 'champions.desc.phade' }
        ]
    }
];

export default function ChampionsGuide() {
    const { t } = useTranslation();
    const [searchParams, setSearchParams] = useSearchParams();
    const activeTab = searchParams.get('tab') || 'space';

    // Crew filter states
    const [crewTypeFilter, setCrewTypeFilter] = useState('ALL');
    const [crewRarityFilter, setCrewRarityFilter] = useState('ALL');
    const [crewSearch, setCrewSearch] = useState('');

    // Selected champion for modal
    const [selectedChampionDetail, setSelectedChampionDetail] = useState(null);

    const setActiveTab = (tab) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set('tab', tab);
        setSearchParams(newParams);
    };

    const handleSelectChampionByName = (champName) => {
        const found = CHAMPIONS_DETAIL.find(c => !c.unreleased && (c.name.toLowerCase() === champName.toLowerCase() || champName.toLowerCase().includes(c.name.toLowerCase().split(' ')[0])));
        if (found) setSelectedChampionDetail(found);
    };

    const filteredCrew = useMemo(() => {
        return CREW_MEMBERS.filter(member => {
            const matchesType = crewTypeFilter === 'ALL' || member.type === crewTypeFilter;
            const matchesRarity = crewRarityFilter === 'ALL' || member.rarity === crewRarityFilter;
            const matchesSearch = !crewSearch || 
                member.name.toLowerCase().includes(crewSearch.toLowerCase()) ||
                (member.shortName && member.shortName.toLowerCase().includes(crewSearch.toLowerCase())) ||
                member.role.toLowerCase().includes(crewSearch.toLowerCase());
            return matchesType && matchesRarity && matchesSearch;
        });
    }, [crewTypeFilter, crewRarityFilter, crewSearch]);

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
                    <Trophy size={40} /> {t('navigation.champions')}
                </h2>
                <p style={{ color: 'var(--text-dim)', fontSize: 'clamp(0.9rem, 2.4vw, 1.1rem)' }}>
                    {t('seo.champions.description')}
                </p>
            </div>

            {/* Sub-tab switcher */}
            <div className="sub-tabs-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', marginBottom: '2rem' }}>
                <button
                    className={`sub-tab-button ${activeTab === 'space' ? 'active' : ''}`}
                    onClick={() => setActiveTab('space')}
                >
                    {t('champions.fundamentals')}
                </button>
                <button
                    className={`sub-tab-button ${activeTab === 'ground' ? 'active' : ''}`}
                    onClick={() => setActiveTab('ground')}
                >
                    {t('ground_guide.title')}
                </button>
                <button
                    className={`sub-tab-button ${activeTab === 'crew' ? 'active' : ''}`}
                    onClick={() => setActiveTab('crew')}
                >
                    <Users size={16} style={{ marginRight: '6px' }} /> {t('navigation.crew')} ({CREW_MEMBERS.length})
                </button>
                <button
                    className={`sub-tab-button ${activeTab === 'weapons' ? 'active' : ''}`}
                    onClick={() => setActiveTab('weapons')}
                >
                    <Crosshair size={16} style={{ marginRight: '6px' }} /> {t('navigation.weapons')}
                </button>
            </div>

            {/* 1. SPACE TIER LIST */}
            {activeTab === 'space' && (
                <>
                    {/* Introduction & Fundamentals */}
                    <div className="card reveal" style={{ padding: 'clamp(1rem, 3vw, 1.5rem)', marginBottom: '2rem', borderLeft: '4px solid var(--gold)' }}>
                        <h2 style={{ fontFamily: 'var(--font-hero)', textTransform: 'uppercase', fontSize: 'clamp(1.1rem, 3vw, 1.5rem)', color: 'var(--gold-bright)', marginBottom: '1rem', marginTop: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Shield size={24} /> {t('champions.fundamentals')}
                        </h2>
                        <div style={{
                            background: 'var(--bg-void)',
                            border: '1px solid var(--border)',
                            borderRadius: '2px',
                            padding: 'clamp(1rem, 4vw, 2rem)',
                            textAlign: 'center',
                            boxShadow: 'none'
                        }}>
                            <h4 style={{ color: "#FFFFFF", marginBottom: '1rem', fontSize: '1.4rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
                                {t('champions.synergy_title')}
                            </h4>
                            <p style={{ fontSize: '1.2rem', lineHeight: '1.6', color: 'var(--text-primary)', margin: 0, maxWidth: '800px', marginInline: 'auto' }}>
                                <Trans i18nKey="champions.synergy_desc" components={{ 1: <strong style={{ color: "#FFFFFF", borderBottom: '1px solid var(--gold)' }} /> }} />
                            </p>
                        </div>
                    </div>

                    {/* Guide by Damage Type (Tier List) */}
                    {tierListData.map((category, idx) => (
                        <div key={category.id} className="reveal" style={{ transitionDelay: `${0.1 + idx * 0.1}s`, marginBottom: '4rem' }}>
                            <h3 style={{ fontFamily: 'var(--font-hero)', fontSize: '1.8rem', color: category.color, marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <category.icon size={28} /> <span className="label-text">{t(category.titleKey)}</span>
                            </h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {category.champions.map((champ, cIdx) => (
                                    <ChampionTierEntry key={cIdx} champion={champ} onSelect={handleSelectChampionByName} />
                                ))}
                            </div>
                        </div>
                    ))}

                    {/* Stat Analysis */}
                    <div className="reveal" style={{ transitionDelay: '0.4s', marginBottom: '4rem' }}>
                        <h3 style={{ fontFamily: 'var(--font-hero)', fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                            <Shield size={24} /> <span className="label-text">{t('champions.stats_title')}</span>
                        </h3>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ fontFamily: 'var(--font-mono)', width: '100%', borderCollapse: 'collapse', color: 'var(--text-dim)' }}>
                                <thead>
                                    <tr style={{ background: 'var(--bg-void)', borderBottom: '1px solid var(--border)' }}>
                                        <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-primary)' }}>Type</th>
                                        <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-primary)' }}>Champion</th>
                                        <th style={{ padding: '1rem', textAlign: 'left', color: "#FFFFFF" }}>Key Stat</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { name: 'Zora Dominii', type: 'Kinetic', stat: 'INT' },
                                        { name: 'Eva von Trier', type: 'Kinetic', stat: 'INT' },
                                        { name: 'Killer Bee', type: 'Kinetic', stat: 'ATK' },
                                        { name: 'Cocoon', type: 'Kinetic', stat: 'DEF' },
                                        { name: 'Riian Dessos', type: 'Kinetic', stat: 'INT / ATK' },
                                        { name: 'Lani Verita', type: 'Kinetic', stat: 'ATK' },
                                        { name: 'Evan Rogers', type: 'Beam', stat: 'ATK' },
                                        { name: 'Aliya', type: 'Beam', stat: 'INT' },
                                        { name: 'Doug Rockwell', type: 'Beam', stat: 'DEF' },
                                        { name: 'Klara', type: 'Beam', stat: 'INT' },
                                        { name: 'Lucius Pullo', type: 'Beam', stat: 'DEF' },
                                        { name: 'Ajita', type: 'Ion', stat: 'ATK' },
                                        { name: 'Lily', type: 'Ion', stat: 'ATK' },
                                        { name: 'Jodie Beart', type: 'Ion', stat: 'INT' },
                                        { name: 'Kama Moai', type: 'Ion', stat: 'DEF / ATK' },
                                        { name: 'Phade', type: 'Ion', stat: 'DEF' }
                                    ].map((row, idx) => (
                                        <tr key={idx} style={{ borderBottom: '1px solid var(--border)', background: idx % 2 === 0 ? 'var(--bg-surface)' : 'transparent' }}>
                                            <td className="label-text" style={{ padding: '1rem', color: "#FFFFFF" }}>{row.type}</td>
                                            <td style={{ padding: '1rem', color: 'var(--text-primary)', fontWeight: 'bold' }}>{row.name}</td>
                                            <td style={{ padding: '1rem' }}>{row.stat}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}

            {/* 2. GROUND TEAMS */}
            {activeTab === 'ground' && (
                <div className="reveal" style={{ marginBottom: '4rem' }}>
                    <div className="card" style={{ padding: 'clamp(1rem, 3vw, 2rem)', marginBottom: '2rem', borderLeft: '4px solid var(--gold)' }}>
                        <h3 style={{ fontFamily: 'var(--font-hero)', color: 'var(--gold-bright)', margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Shield size={24} /> {t('ground_guide.title')}
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                            {t('ground_guide.desc')}
                        </p>
                    </div>

                    <div style={{ display: 'grid', gap: '2rem' }}>
                        {groundTeams.map((team, idx) => (
                            <TeamDisplay key={idx} team={team} />
                        ))}
                    </div>
                </div>
            )}

            {/* 3. CREW DIRECTORY (51 MEMBERS) */}
            {activeTab === 'crew' && (
                <div className="reveal" style={{ marginBottom: '4rem' }}>
                    
                    {/* Intro Card */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--accent-teal)' }}>
                        <h3 style={{ margin: '0 0 0.5rem', color: 'var(--accent-teal)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Users size={24} /> {t('crew.title')}
                        </h3>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                            {t('crew.subtitle')}
                        </p>
                    </div>

                    {/* Filters bar */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem', background: 'var(--bg-surface)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--border)' }}>
                        
                        {/* Search Input */}
                        <div style={{ position: 'relative', flex: '1 1 200px' }}>
                            <Search size={16} style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '10px', color: 'var(--text-dim)' }} />
                            <input
                                type="text"
                                value={crewSearch}
                                onChange={(e) => setCrewSearch(e.target.value)}
                                placeholder={t('crew.search_placeholder')}
                                style={{
                                    width: '100%',
                                    padding: '0.6rem 0.6rem 0.6rem 2.2rem',
                                    borderRadius: '4px',
                                    background: 'var(--bg-void)',
                                    border: '1px solid var(--border)',
                                    color: '#fff',
                                    fontSize: '0.9rem'
                                }}
                            />
                        </div>

                        {/* Type Filter */}
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {['ALL', 'PIONEER', 'HEROIC'].map(tp => (
                                <button
                                    key={tp}
                                    type="button"
                                    onClick={() => setCrewTypeFilter(tp)}
                                    style={{
                                        padding: '0.5rem 0.8rem',
                                        borderRadius: '4px',
                                        border: crewTypeFilter === tp ? '1px solid var(--gold)' : '1px solid var(--border)',
                                        background: crewTypeFilter === tp ? 'rgba(201, 168, 76, 0.15)' : 'var(--bg-void)',
                                        color: crewTypeFilter === tp ? 'var(--gold-bright)' : 'var(--text-dim)',
                                        fontSize: '0.85rem',
                                        cursor: 'pointer',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    {tp === 'ALL' ? t('crew.filter_all_types') : (tp === 'PIONEER' ? t('crew.type_pioneer') : t('crew.type_heroic'))}
                                </button>
                            ))}
                        </div>

                        {/* Rarity Filter */}
                        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                            {['ALL', 'ELITE', 'EPIC', 'LEGENDARY', 'MYTHIC'].map(rar => (
                                <button
                                    key={rar}
                                    type="button"
                                    onClick={() => setCrewRarityFilter(rar)}
                                    style={{
                                        padding: '0.5rem 0.7rem',
                                        borderRadius: '4px',
                                        border: crewRarityFilter === rar ? `1px solid ${CREW_RARITIES[rar]?.color || 'var(--gold)'}` : '1px solid var(--border)',
                                        background: crewRarityFilter === rar ? (CREW_RARITIES[rar]?.bg || 'rgba(201, 168, 76, 0.15)') : 'var(--bg-void)',
                                        color: crewRarityFilter === rar ? (CREW_RARITIES[rar]?.color || '#fff') : 'var(--text-dim)',
                                        fontSize: '0.85rem',
                                        cursor: 'pointer',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    {rar === 'ALL' ? t('crew.filter_all_rarities') : t(CREW_RARITIES[rar].labelKey)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Crew Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                        {filteredCrew.map(member => {
                            const rarMeta = CREW_RARITIES[member.rarity];
                            const roleMeta = CREW_ROLES[member.role] || CREW_ROLES.SPECIAL;

                            return (
                                <div
                                    key={member.id}
                                    className="card"
                                    style={{
                                        padding: '1.2rem',
                                        background: 'var(--bg-void)',
                                        border: `1px solid ${rarMeta.border}`,
                                        borderLeft: `4px solid ${rarMeta.border}`,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between'
                                    }}
                                >
                                    <div>
                                        {/* Top Meta */}
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                                            <span style={{ fontSize: '0.8rem', padding: '2px 8px', borderRadius: '4px', background: rarMeta.bg, color: rarMeta.color, fontWeight: 'bold' }}>
                                                {t(rarMeta.labelKey)}
                                            </span>
                                            <span style={{ fontSize: '0.8rem', color: member.type === 'PIONEER' ? 'var(--accent-teal)' : '#c084fc', fontWeight: 'bold' }}>
                                                {member.type === 'PIONEER' ? '⚙️ ' + t('crew.type_pioneer') : '⚔️ ' + t('crew.type_heroic')}
                                            </span>
                                        </div>

                                        {/* Name & Role */}
                                        <h4 style={{ margin: '0 0 0.25rem', fontSize: '1.15rem', color: '#fff' }}>
                                            {member.name}
                                        </h4>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '1rem' }}>
                                            <strong>{t('crew.stationing_label')}:</strong> {t(roleMeta.labelKey)} ({t(roleMeta.roomKey)})
                                        </div>

                                        {/* Skill info */}
                                        <div style={{ background: 'var(--bg-surface)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border)' }}>
                                            <div style={{ fontWeight: 'bold', fontSize: '0.85rem', color: rarMeta.color, marginBottom: '0.25rem' }}>
                                                {t(member.skillNameKey)}
                                            </div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                                                {t(member.skillDescKey)}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* 4. WEAPONS (ARMORY) */}
            {activeTab === 'weapons' && (
                <div className="reveal" style={{ marginBottom: '4rem' }}>
                    
                    {/* Intro Card */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', borderLeft: '4px solid #f97316' }}>
                        <h3 style={{ margin: '0 0 0.5rem', color: '#f97316', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Crosshair size={24} /> {t('weapons.title')}
                        </h3>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                            {t('weapons.subtitle')}
                        </p>
                    </div>

                    {/* EXP Modules Info */}
                    <h4 style={{ color: 'var(--gold-bright)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Sparkles size={20} /> {t('weapons.exp_modules_title')}
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
                        {WEAPON_EXP_MODULES.map(mod => (
                            <div key={mod.id} className="card" style={{ padding: '1rem', borderLeft: `4px solid ${mod.color}` }}>
                                <div style={{ fontWeight: 'bold', color: mod.color, marginBottom: '0.3rem', fontSize: '0.95rem' }}>
                                    {t(mod.nameKey)}
                                </div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                    {t(mod.descKey)}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Weapon Series */}
                    {WEAPON_SERIES.map(series => (
                        <div key={series.id} style={{ marginBottom: '2.5rem' }}>
                            <h4 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '0.4rem' }}>
                                {t(series.nameKey)}
                            </h4>
                            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                {t(series.descKey)}
                            </p>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.75rem' }}>
                                {series.weapons.map(w => (
                                    <div key={w.id} className="card" style={{ padding: '0.8rem', background: 'var(--bg-void)', border: '1px solid var(--border)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                                            <span style={{ fontWeight: 'bold', fontSize: '0.9rem', color: '#fff' }}>Code {w.id}</span>
                                            <span style={{ fontSize: '0.75rem', padding: '1px 6px', borderRadius: '3px', background: 'rgba(201, 168, 76, 0.2)', color: 'var(--gold)' }}>{w.tier}</span>
                                        </div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                            {t(w.nameKey)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Champion Detail Modal */}
            {selectedChampionDetail && (
                <div 
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'rgba(0, 0, 0, 0.85)',
                        backdropFilter: 'blur(8px)',
                        zIndex: 1000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '1rem'
                    }}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="champ-modal-title"
                >
                    <div 
                        className="glass-panel"
                        style={{
                            maxWidth: '700px',
                            width: '100%',
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            padding: '2rem',
                            border: '1px solid var(--gold)',
                            position: 'relative'
                        }}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedChampionDetail(null)}
                            style={{
                                position: 'absolute',
                                top: '1rem',
                                right: '1rem',
                                background: 'transparent',
                                border: 'none',
                                color: 'var(--text-dim)',
                                cursor: 'pointer'
                            }}
                            aria-label="Close dialog"
                        >
                            <X size={24} />
                        </button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <h3 id="champ-modal-title" style={{ margin: 0, color: 'var(--gold-bright)', fontSize: '1.6rem' }}>
                                {selectedChampionDetail.name}
                            </h3>
                            <span style={{ fontSize: '0.8rem', padding: '2px 8px', borderRadius: '4px', background: 'var(--bg-surface)', color: 'var(--accent-teal)', fontWeight: 'bold' }}>
                                {selectedChampionDetail.style} · {selectedChampionDetail.keyStat}
                            </span>
                        </div>

                        {/* TPS Kit */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ color: 'var(--accent-teal)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Crosshair size={18} /> TPS Action Kit
                            </h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.75rem' }}>
                                <div style={{ background: 'var(--bg-surface)', padding: '0.75rem', borderRadius: '4px' }}>
                                    <strong style={{ color: '#fff', fontSize: '0.85rem' }}>Active Skill:</strong>
                                    <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>{t(selectedChampionDetail.tps.skill)}</div>
                                </div>
                                <div style={{ background: 'var(--bg-surface)', padding: '0.75rem', borderRadius: '4px' }}>
                                    <strong style={{ color: 'var(--gold)', fontSize: '0.85rem' }}>Ultimate:</strong>
                                    <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>{t(selectedChampionDetail.tps.ultimate)}</div>
                                </div>
                                <div style={{ background: 'var(--bg-surface)', padding: '0.75rem', borderRadius: '4px' }}>
                                    <strong style={{ color: '#fff', fontSize: '0.85rem' }}>Passive:</strong>
                                    <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>{t(selectedChampionDetail.tps.passive)}</div>
                                </div>
                                <div style={{ background: 'var(--bg-surface)', padding: '0.75rem', borderRadius: '4px' }}>
                                    <strong style={{ color: '#fff', fontSize: '0.85rem' }}>Tactical Dash:</strong>
                                    <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>{t(selectedChampionDetail.tps.dash)}</div>
                                </div>
                            </div>
                        </div>

                        {/* SLG Fleet Talents */}
                        <div>
                            <h4 style={{ color: '#c084fc', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Shield size={18} /> SLG Strategic Fleet Talents
                            </h4>
                            <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '0.9rem' }}>
                                {selectedChampionDetail.slg.map((slgKey, sIdx) => (
                                    <li key={sIdx}>{t(slgKey)}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

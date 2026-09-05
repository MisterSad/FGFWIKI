import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Rocket, Trophy, Shield, Zap, Crosshair, Star, AlertCircle, RefreshCw, CheckCircle2, ChevronRight } from 'lucide-react';
import { STYLES, COMBAT_SHIPS, FLAGSHIP_COMPONENTS } from '../../data/combatShipsData';
import { CHAMPIONS_DETAIL } from '../../data/championsDetailData';
import { useAuth } from '../../context/AuthContext';
import { saveUserToolData, loadUserToolData } from '../../services/firebaseUtils';
import { getStoredToolData, setStoredToolData } from '../../lib/toolPersistence';
import { ToolSaveBadge } from './ToolUI';

export default function FleetBuilder() {
  const { t } = useTranslation();
  const { currentUser } = useAuth();

  const [selectedFlagship, setSelectedFlagship] = useState(() => {
    const saved = getStoredToolData('fleetBuilder');
    return saved?.selectedFlagship || 'gram';
  });
  const [flagshipStyle, setFlagshipStyle] = useState(() => {
    const saved = getStoredToolData('fleetBuilder');
    return saved?.flagshipStyle || 'KINETIC';
  });
  const [selectedChampions, setSelectedChampions] = useState(() => {
    const saved = getStoredToolData('fleetBuilder');
    return Array.isArray(saved?.selectedChampions) ? saved.selectedChampions : ['zora-domini', 'eva-von-trier', 'killer-bee'];
  });
  const [shipType, setShipType] = useState(() => {
    const saved = getStoredToolData('fleetBuilder');
    return saved?.shipType || 'KINETIC';
  });
  const [shipTier, setShipTier] = useState(() => {
    const saved = getStoredToolData('fleetBuilder');
    return saved?.shipTier || 'T3';
  });
  const [isLoaded, setIsLoaded] = useState(false);

  // Sync data from Firebase
  useEffect(() => {
    let isCancelled = false;
    if (currentUser) {
      loadUserToolData(currentUser.uid, 'fleetBuilder').then((data) => {
        if (!isCancelled && data) {
          if (data.selectedFlagship) setSelectedFlagship(data.selectedFlagship);
          if (data.flagshipStyle) setFlagshipStyle(data.flagshipStyle);
          if (Array.isArray(data.selectedChampions)) setSelectedChampions(data.selectedChampions);
          if (data.shipType) setShipType(data.shipType);
          if (data.shipTier) setShipTier(data.shipTier);
          setStoredToolData('fleetBuilder', data);
        }
        if (!isCancelled) setIsLoaded(true);
      }).catch(() => {
        if (!isCancelled) setIsLoaded(true);
      });
    } else {
      setIsLoaded(true);
    }
    return () => {
      isCancelled = true;
    };
  }, [currentUser]);

  // Save data: immediate to localStorage, debounced to Firebase, flush on unmount
  useEffect(() => {
    if (!isLoaded) return;

    const payload = { selectedFlagship, flagshipStyle, selectedChampions, shipType, shipTier };
    setStoredToolData('fleetBuilder', payload);

    if (!currentUser) return;
    const timeoutId = setTimeout(() => {
      saveUserToolData(currentUser.uid, 'fleetBuilder', payload);
    }, 1000);

    return () => {
      clearTimeout(timeoutId);
      if (currentUser) {
        saveUserToolData(currentUser.uid, 'fleetBuilder', payload);
      }
    };
  }, [selectedFlagship, flagshipStyle, selectedChampions, shipType, shipTier, currentUser, isLoaded]);

  const FLAGSHIPS = [
    { id: 'gram', nameKey: 'flagships.gram.title', role: 'flagships.gram.subtitle' },
    { id: 'opportunity', nameKey: 'flagships.opportunity.title', role: 'flagships.opportunity.subtitle' },
    { id: 'demerzel', nameKey: 'flagships.demerzel.title', role: 'flagships.demerzel.subtitle' }
  ];

  const handleToggleChampion = (champId) => {
    if (selectedChampions.includes(champId)) {
      setSelectedChampions(selectedChampions.filter(id => id !== champId));
    } else {
      if (selectedChampions.length < 3) {
        setSelectedChampions([...selectedChampions, champId]);
      } else {
        setSelectedChampions([selectedChampions[1], selectedChampions[2], champId]);
      }
    }
  };

  // Synergy calculation
  const synergyCount = useMemo(() => {
    return selectedChampions.reduce((acc, champId) => {
      const c = CHAMPIONS_DETAIL.find(item => item.id === champId);
      return (c && c.style === flagshipStyle) ? acc + 1 : acc;
    }, 0);
  }, [selectedChampions, flagshipStyle]);

  const activeShip = useMemo(() => {
    return COMBAT_SHIPS.find(s => s.style === shipType && s.tier === shipTier && !s.isVariant) || COMBAT_SHIPS[0];
  }, [shipType, shipTier]);

  const currentStyleData = STYLES[flagshipStyle];

  return (
    <div className="fleet-builder-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* 1. Interactive Config Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        
        {/* Flagship & Style */}
        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--gold)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '0 0 1rem' }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-bright)', fontSize: '1.2rem' }}>
              <Rocket size={20} /> {t('fleet_builder.step1_flagship')}
            </h3>
            <ToolSaveBadge currentUser={currentUser} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {FLAGSHIPS.map(f => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSelectedFlagship(f.id)}
                style={{
                  padding: '0.75rem 0.5rem',
                  borderRadius: '4px',
                  border: selectedFlagship === f.id ? '2px solid var(--gold)' : '1px solid var(--border)',
                  background: selectedFlagship === f.id ? 'rgba(201, 168, 76, 0.15)' : 'var(--bg-void)',
                  color: selectedFlagship === f.id ? 'var(--gold-bright)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontWeight: selectedFlagship === f.id ? 700 : 500,
                  fontSize: '0.9rem',
                  textAlign: 'center'
                }}
              >
                {t(f.nameKey)}
              </button>
            ))}
          </div>

          <label style={{ display: 'block', color: 'var(--text-dim)', fontSize: '0.85rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {t('fleet_builder.flagship_weapon_style')}
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
            {Object.keys(STYLES).map(stKey => {
              const st = STYLES[stKey];
              const isSelected = flagshipStyle === stKey;
              return (
                <button
                  key={stKey}
                  type="button"
                  onClick={() => { setFlagshipStyle(stKey); setShipType(stKey); }}
                  style={{
                    padding: '0.6rem',
                    borderRadius: '4px',
                    border: isSelected ? `2px solid ${st.color}` : '1px solid var(--border)',
                    background: isSelected ? 'var(--bg-surface)' : 'var(--bg-void)',
                    color: isSelected ? st.color : 'var(--text-dim)',
                    cursor: 'pointer',
                    fontWeight: isSelected ? 700 : 500,
                    fontSize: '0.85rem'
                  }}
                >
                  {t(st.labelKey)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Combat Craft Escort */}
        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-teal)' }}>
          <h3 style={{ margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-teal)', fontSize: '1.2rem' }}>
            <Crosshair size={20} /> {t('fleet_builder.step2_escorts')}
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.35rem', marginBottom: '1.5rem' }}>
            {['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map(tier => (
              <button
                key={tier}
                type="button"
                onClick={() => setShipTier(tier)}
                style={{
                  padding: '0.6rem 0.2rem',
                  borderRadius: '4px',
                  border: shipTier === tier ? '2px solid var(--accent-teal)' : '1px solid var(--border)',
                  background: shipTier === tier ? 'rgba(78, 205, 196, 0.15)' : 'var(--bg-void)',
                  color: shipTier === tier ? 'var(--accent-teal)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '0.85rem',
                  textAlign: 'center'
                }}
              >
                {tier}
              </button>
            ))}
          </div>

          <div style={{ background: 'var(--bg-void)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1rem' }}>
                {t(activeShip.nameKey)}
              </span>
              <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '10px', background: STYLES[activeShip.style].color, color: '#000', fontWeight: 'bold' }}>
                {activeShip.tier} {t(STYLES[activeShip.style].labelKey)}
              </span>
            </div>
            <p style={{ margin: 0, color: 'var(--text-dim)', fontSize: '0.85rem', fontStyle: 'italic' }}>
              {t(activeShip.descKey)}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Champions Selection (Max 3) */}
      <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #a855f7' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#c084fc', fontSize: '1.2rem' }}>
            <Trophy size={20} /> {t('fleet_builder.step3_champions')} ({selectedChampions.length}/3)
          </h3>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
            {t('fleet_builder.champion_order_hint')}
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.75rem' }}>
          {CHAMPIONS_DETAIL.filter(champ => !champ.unreleased).map(champ => {
            const isSelected = selectedChampions.includes(champ.id);
            const isMatchingStyle = champ.style === flagshipStyle;
            const orderIndex = selectedChampions.indexOf(champ.id);

            return (
              <button
                key={champ.id}
                type="button"
                onClick={() => handleToggleChampion(champ.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.6rem 0.8rem',
                  borderRadius: '4px',
                  border: isSelected ? '2px solid #a855f7' : '1px solid var(--border)',
                  background: isSelected ? 'rgba(168, 85, 247, 0.15)' : 'var(--bg-void)',
                  color: isSelected ? '#fff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  position: 'relative',
                  transition: 'all 0.2s ease'
                }}
              >
                {isSelected && (
                  <div style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-6px',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: '#a855f7',
                    color: '#fff',
                    fontSize: '11px',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {orderIndex + 1}
                  </div>
                )}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: isSelected ? '#fff' : 'var(--text-primary)' }}>
                    {champ.name}
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', fontSize: '0.75rem', marginTop: '2px', alignItems: 'center' }}>
                    <span style={{ color: STYLES[champ.style]?.color || 'var(--text-dim)', fontWeight: 'bold' }}>
                      {champ.style}
                    </span>
                    {isMatchingStyle && (
                      <span style={{ color: 'var(--accent-teal)', fontSize: '10px', fontWeight: 'bold' }}>✓ SYNERGY</span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Live Synergy & Fleet Tactical Report */}
      <div className="card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(78,205,196,0.08) 100%)', border: '1px solid var(--gold)' }}>
        <h3 style={{ margin: '0 0 1.5rem', color: 'var(--gold-bright)', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Zap size={22} /> {t('fleet_builder.tactical_report_title')}
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          
          {/* Style Synergy */}
          <div style={{ background: 'var(--bg-void)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
              {t('fleet_builder.synergy_rate')}
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: synergyCount === 3 ? 'var(--accent-teal)' : (synergyCount > 0 ? 'var(--gold-bright)' : '#ef4444') }}>
              {synergyCount} / 3 {t('fleet_builder.champions_matching')}
            </div>
            <p style={{ margin: '0.5rem 0 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              {synergyCount === 3
                ? t('fleet_builder.synergy_max_desc')
                : (synergyCount > 0 ? t('fleet_builder.synergy_partial_desc') : t('fleet_builder.synergy_none_desc'))}
            </p>
          </div>

          {/* Advantage Triangle Check */}
          <div style={{ background: 'var(--bg-void)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
              {t('fleet_builder.combat_matchups')}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem' }}>
              <div style={{ color: 'var(--accent-teal)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={16} /> <strong>+5% {t('fleet_builder.bonus_against')}:</strong> {t(STYLES[currentStyleData.beats.toUpperCase()].labelKey)}
              </div>
              <div style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <AlertCircle size={16} /> <strong>-5% {t('fleet_builder.weak_against')}:</strong> {t(STYLES[currentStyleData.weakTo.toUpperCase()].labelKey)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

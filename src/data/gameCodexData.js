// 148+ Official Game Mechanics and Help Topics structured by category for instant searching and learning

export const CODEX_CATEGORIES = {
  COMBAT: { id: 'combat', labelKey: 'codex.cat_combat', icon: 'Swords', color: '#ef4444' },
  ALLIANCE: { id: 'alliance', labelKey: 'codex.cat_alliance', icon: 'Crown', color: 'var(--gold, #C9A84C)' },
  COMMERCE: { id: 'commerce', labelKey: 'codex.cat_commerce', icon: 'TrendingUp', color: 'var(--accent-teal, #4ECDC4)' },
  CREW_NEXUS: { id: 'crew_nexus', labelKey: 'codex.cat_crew_nexus', icon: 'Brain', color: '#a855f7' },
  BASE_DEVELOPMENT: { id: 'base_development', labelKey: 'codex.cat_base', icon: 'Hammer', color: '#3b82f6' },
  PROGRESSION: { id: 'progression', labelKey: 'codex.cat_progression', icon: 'Trophy', color: '#f59e0b' },
};

export const CODEX_TOPICS = [
  // ── 1. COMBAT SPATIAL & DÉGÂTS ──
  {
    id: 'battle-command-points',
    category: 'COMBAT',
    titleKey: 'codex.topics.command_points_title',
    summaryKey: 'codex.topics.command_points_summary',
    detailsKey: 'codex.topics.command_points_details',
    badge: 'SLG',
    tags: ['command', 'damage', 'points', 'advantage', 'flotte']
  },
  {
    id: 'battle-light-vs-heavy-hurt',
    category: 'COMBAT',
    titleKey: 'codex.topics.hurt_types_title',
    summaryKey: 'codex.topics.hurt_types_summary',
    detailsKey: 'codex.topics.hurt_types_details',
    badge: 'Crucial',
    tags: ['damage', 'repairs', 'modules', 'recovery', 'dégâts']
  },
  {
    id: 'battle-reborn-truce',
    category: 'COMBAT',
    titleKey: 'codex.topics.reborn_truce_title',
    summaryKey: 'codex.topics.reborn_truce_summary',
    detailsKey: 'codex.topics.reborn_truce_details',
    badge: 'Survival',
    tags: ['home port', 'respawn', 'immunity', 'interstellar refuge', 'survie']
  },
  {
    id: 'battle-counter-attacks',
    category: 'COMBAT',
    titleKey: 'codex.topics.counterattack_title',
    summaryKey: 'codex.topics.counterattack_summary',
    detailsKey: 'codex.topics.counterattack_details',
    badge: 'Combat',
    tags: ['counter', 'energy', 'slg', 'contre-attaque']
  },
  {
    id: 'battle-styles-triangle',
    category: 'COMBAT',
    titleKey: 'codex.topics.style_triangle_title',
    summaryKey: 'codex.topics.style_triangle_summary',
    detailsKey: 'codex.topics.style_triangle_details',
    badge: '+5% Bonus',
    tags: ['kinetic', 'beam', 'ion', 'counters', 'triangle']
  },

  // ── 2. GUILDE DU COMMERCE & GUERRE ──
  {
    id: 'alliance-founding-entry',
    category: 'ALLIANCE',
    titleKey: 'codex.topics.alliance_create_title',
    summaryKey: 'codex.topics.alliance_create_summary',
    detailsKey: 'codex.topics.alliance_create_details',
    badge: 'Core Lvl 8',
    tags: ['guild', 'create', 'credits', 'president']
  },
  {
    id: 'alliance-assists-vouchers',
    category: 'ALLIANCE',
    titleKey: 'codex.topics.alliance_help_title',
    summaryKey: 'codex.topics.alliance_help_summary',
    detailsKey: 'codex.topics.alliance_help_details',
    badge: 'Economy',
    tags: ['help', 'speedup', 'vouchers', 'liaison office']
  },
  {
    id: 'alliance-territory-ports',
    category: 'ALLIANCE',
    titleKey: 'codex.topics.alliance_territory_title',
    summaryKey: 'codex.topics.alliance_territory_summary',
    detailsKey: 'codex.topics.alliance_territory_details',
    badge: 'Warfare',
    tags: ['starport', 'fortress', 'territory', 'buffs', 'rallies']
  },
  {
    id: 'alliance-trade-defense',
    category: 'ALLIANCE',
    titleKey: 'codex.topics.alliance_trade_defense_title',
    summaryKey: 'codex.topics.alliance_trade_defense_summary',
    detailsKey: 'codex.topics.alliance_trade_defense_details',
    badge: 'Event',
    tags: ['alliance boss', 'trade route', 'rewards']
  },

  // ── 3. COMMERCE, EXPÉDITIONS & PIRATERIE ──
  {
    id: 'trade-cargo-expeditions',
    category: 'COMMERCE',
    titleKey: 'codex.topics.trade_expeditions_title',
    summaryKey: 'codex.topics.trade_expeditions_summary',
    detailsKey: 'codex.topics.trade_expeditions_details',
    badge: 'Daily',
    tags: ['cargo', 'distance', 'urgent orders', 'payload']
  },
  {
    id: 'trade-piracy-vs-investment',
    category: 'COMMERCE',
    titleKey: 'codex.topics.trade_piracy_invest_title',
    summaryKey: 'codex.topics.trade_piracy_invest_summary',
    detailsKey: 'codex.topics.trade_piracy_invest_details',
    badge: 'PVP & Co-op',
    tags: ['pirate', 'steal', 'invest', 'dividends', 'allies']
  },
  {
    id: 'trade-group-recovery',
    category: 'COMMERCE',
    titleKey: 'codex.topics.trade_group_recovery_title',
    summaryKey: 'codex.topics.trade_group_recovery_summary',
    detailsKey: 'codex.topics.trade_group_recovery_details',
    badge: '5+ Bonus',
    tags: ['salvage', 'shipwreck', 'surprise reward']
  },

  // ── 4. ÉQUIPAGE & NEXUS DE CALCUL ──
  {
    id: 'crew-pioneer-vs-heroic',
    category: 'CREW_NEXUS',
    titleKey: 'codex.topics.crew_distinction_title',
    summaryKey: 'codex.topics.crew_distinction_summary',
    detailsKey: 'codex.topics.crew_distinction_details',
    badge: '51 Members',
    tags: ['pioneers', 'heroics', 'production', 'nexus', 'beacons']
  },
  {
    id: 'crew-computing-nexus-stages',
    category: 'CREW_NEXUS',
    titleKey: 'codex.topics.nexus_system_title',
    summaryKey: 'codex.topics.nexus_system_summary',
    detailsKey: 'codex.topics.nexus_system_details',
    badge: '10 Stages',
    tags: ['nexus', 'echoes', 'comp mods', 'advisers', 'tactics']
  },

  // ── 5. DÉVELOPPEMENT DU VAISSEAU-MÈRE ──
  {
    id: 'base-energy-core-priority',
    category: 'BASE_DEVELOPMENT',
    titleKey: 'codex.topics.energy_core_title',
    summaryKey: 'codex.topics.energy_core_summary',
    detailsKey: 'codex.topics.energy_core_details',
    badge: 'Absolute Top Priority',
    tags: ['core', 'reactor', 'cap', 'formations', 'bottleneck']
  },
  {
    id: 'base-facilities-production',
    category: 'BASE_DEVELOPMENT',
    titleKey: 'codex.topics.production_rooms_title',
    summaryKey: 'codex.topics.production_rooms_summary',
    detailsKey: 'codex.topics.production_rooms_details',
    badge: 'Economy',
    tags: ['smelting', 'food', 'water', 'shipyards', 'hangar']
  },

  // ── 6. PROGRESSION, RÉPUTATION & ASCENDANCE ──
  {
    id: 'prog-reputation-5-stages',
    category: 'PROGRESSION',
    titleKey: 'codex.topics.reputation_stages_title',
    summaryKey: 'codex.topics.reputation_stages_summary',
    detailsKey: 'codex.topics.reputation_stages_details',
    badge: '5 Ranks',
    tags: ['reputation', 'korell legend', 'ascendancy fleet', 'chapters']
  },
  {
    id: 'prog-ascendancy-radiation',
    category: 'PROGRESSION',
    titleKey: 'codex.topics.ascendancy_lore_title',
    summaryKey: 'codex.topics.ascendancy_lore_summary',
    detailsKey: 'codex.topics.ascendancy_lore_details',
    badge: 'Lore & PvE',
    tags: ['ascendancy', 'tribute ships', 'shrines', 'primary radiation']
  }
];

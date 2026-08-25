// 21 Combat Ships classified by Weapon Style and Tier (T1 to T7)
// Style Advantage Triangle: Kinetic > Ion > Beam > Kinetic (+5% counter bonus damage)

export const STYLES = {
  KINETIC: {
    id: 'kinetic',
    labelKey: 'common.kinetic',
    color: '#f59e0b',
    beats: 'ion',
    weakTo: 'beam',
    shipyardKey: 'buildings.kinetic_shipyard',
    descKey: 'styles.kinetic_desc'
  },
  BEAM: {
    id: 'beam',
    labelKey: 'common.beam',
    color: 'var(--accent-teal, #4ECDC4)',
    beats: 'kinetic',
    weakTo: 'ion',
    shipyardKey: 'buildings.beam_shipyard',
    descKey: 'styles.beam_desc'
  },
  ION: {
    id: 'ion',
    labelKey: 'common.ion',
    color: 'var(--accent-blue, #60A5FA)',
    beats: 'beam',
    weakTo: 'kinetic',
    shipyardKey: 'buildings.ion_shipyard',
    descKey: 'styles.ion_desc'
  }
};

export const COMBAT_SHIPS = [
  // ── 1. BEAM (Faisceau) ──
  {
    id: 'beam-t1-spindle-k93',
    name: 'Spindle K93',
    nameKey: 'ships.spindle_k93',
    style: 'BEAM',
    tier: 'T1',
    isVariant: false,
    roleKey: 'ships.role_beam_t1',
    descKey: 'ships.spindle_k93_desc'
  },
  {
    id: 'beam-t2-gazer-g21',
    name: 'Gazer G21',
    nameKey: 'ships.gazer_g21',
    style: 'BEAM',
    tier: 'T2',
    isVariant: false,
    roleKey: 'ships.role_beam_t2',
    descKey: 'ships.gazer_g21_desc'
  },
  {
    id: 'beam-t3-solar-flare-t32',
    name: 'Solar Flare T32',
    nameKey: 'ships.solar_flare_t32',
    style: 'BEAM',
    tier: 'T3',
    isVariant: false,
    roleKey: 'ships.role_beam_t3',
    descKey: 'ships.solar_flare_t32_desc'
  },
  {
    id: 'beam-t4-sunspot-zu',
    name: 'Sunspot ZU',
    nameKey: 'ships.sunspot_zu',
    style: 'BEAM',
    tier: 'T4',
    isVariant: false,
    roleKey: 'ships.role_beam_t4',
    descKey: 'ships.sunspot_zu_desc'
  },
  {
    id: 'beam-t5-scarab',
    name: 'Scarab',
    nameKey: 'ships.scarab',
    style: 'BEAM',
    tier: 'T5',
    isVariant: false,
    roleKey: 'ships.role_beam_t5',
    descKey: 'ships.scarab_desc'
  },
  {
    id: 'beam-t6-star-fountain',
    name: 'Star Fountain',
    nameKey: 'ships.star_fountain',
    style: 'BEAM',
    tier: 'T6',
    isVariant: false,
    roleKey: 'ships.role_beam_t6',
    descKey: 'ships.star_fountain_desc'
  },
  {
    id: 'beam-t7-justicar',
    name: 'Justicar',
    nameKey: 'ships.justicar',
    style: 'BEAM',
    tier: 'T7',
    isVariant: false,
    roleKey: 'ships.role_beam_t7',
    descKey: 'ships.justicar_desc'
  },

  // ── 2. ION (Ionique) ──
  {
    id: 'ion-t1-double-edged-sword',
    name: 'Double-edged Sword',
    nameKey: 'ships.double_edged_sword',
    style: 'ION',
    tier: 'T1',
    isVariant: false,
    roleKey: 'ships.role_ion_t1',
    descKey: 'ships.double_edged_sword_desc'
  },
  {
    id: 'ion-t2-garrison',
    name: 'Garrison',
    nameKey: 'ships.garrison',
    style: 'ION',
    tier: 'T2',
    isVariant: false,
    roleKey: 'ships.role_ion_t2',
    descKey: 'ships.garrison_desc'
  },
  {
    id: 'ion-t3-raven',
    name: 'Raven',
    nameKey: 'ships.raven',
    style: 'ION',
    tier: 'T3',
    isVariant: false,
    roleKey: 'ships.role_ion_t3',
    descKey: 'ships.raven_desc'
  },
  {
    id: 'ion-t4-nyx-96',
    name: 'Nyx 96',
    nameKey: 'ships.nyx_96',
    style: 'ION',
    tier: 'T4',
    isVariant: false,
    roleKey: 'ships.role_ion_t4',
    descKey: 'ships.nyx_96_desc'
  },
  {
    id: 'ion-t5-erebus-67',
    name: 'Erebus 67',
    nameKey: 'ships.erebus_67',
    style: 'ION',
    tier: 'T5',
    isVariant: false,
    roleKey: 'ships.role_ion_t5',
    descKey: 'ships.erebus_67_desc'
  },
  {
    id: 'ion-t6-judgment',
    name: 'Judgment',
    nameKey: 'ships.judgment',
    style: 'ION',
    tier: 'T6',
    isVariant: false,
    roleKey: 'ships.role_ion_t6',
    descKey: 'ships.judgment_desc'
  },
  {
    id: 'ion-t7-hermit',
    name: 'Hermit',
    nameKey: 'ships.hermit',
    style: 'ION',
    tier: 'T7',
    isVariant: false,
    roleKey: 'ships.role_ion_t7',
    descKey: 'ships.hermit_desc'
  },

  // ── 3. KINETIC (Cinétique) ──
  {
    id: 'kinetic-t1-maia',
    name: 'Maia',
    nameKey: 'ships.maia',
    style: 'KINETIC',
    tier: 'T1',
    isVariant: false,
    roleKey: 'ships.role_kinetic_t1',
    descKey: 'ships.maia_desc'
  },
  {
    id: 'kinetic-t2-beggar',
    name: 'Beggar',
    nameKey: 'ships.beggar',
    style: 'KINETIC',
    tier: 'T2',
    isVariant: false,
    roleKey: 'ships.role_kinetic_t2',
    descKey: 'ships.beggar_desc'
  },
  {
    id: 'kinetic-t3-flagellant-56',
    name: 'Flagellant 56',
    nameKey: 'ships.flagellant_56',
    style: 'KINETIC',
    tier: 'T3',
    isVariant: false,
    roleKey: 'ships.role_kinetic_t3',
    descKey: 'ships.flagellant_56_desc'
  },
  {
    id: 'kinetic-t4-army-ant-gi',
    name: 'Army Ant GI',
    nameKey: 'ships.army_ant_gi',
    style: 'KINETIC',
    tier: 'T4',
    isVariant: false,
    roleKey: 'ships.role_kinetic_t4',
    descKey: 'ships.army_ant_gi_desc'
  },
  {
    id: 'kinetic-t5-misfortune',
    name: 'Misfortune',
    nameKey: 'ships.misfortune',
    style: 'KINETIC',
    tier: 'T5',
    isVariant: false,
    roleKey: 'ships.role_kinetic_t5',
    descKey: 'ships.misfortune_desc'
  },
  {
    id: 'kinetic-t6-fortune',
    name: 'Fortune',
    nameKey: 'ships.fortune',
    style: 'KINETIC',
    tier: 'T6',
    isVariant: false,
    roleKey: 'ships.role_kinetic_t6',
    descKey: 'ships.fortune_desc'
  },
  {
    id: 'kinetic-t7-warframe',
    name: 'Warframe',
    nameKey: 'ships.warframe',
    style: 'KINETIC',
    tier: 'T7',
    isVariant: false,
    roleKey: 'ships.role_kinetic_t7',
    descKey: 'ships.warframe_desc'
  }
];

export const FLAGSHIP_COMPONENTS = [
  { id: 'base', nameKey: 'flagships.comp_base', roleKey: 'flagships.comp_base_role', icon: 'Shield' },
  { id: 'arsenal', nameKey: 'flagships.comp_arsenal', roleKey: 'flagships.comp_arsenal_role', icon: 'Crosshair' },
  { id: 'navigation', nameKey: 'flagships.comp_navigation', roleKey: 'flagships.comp_navigation_role', icon: 'Compass' },
  { id: 'armor', nameKey: 'flagships.comp_armor', roleKey: 'flagships.comp_armor_role', icon: 'ShieldAlert' },
  { id: 'energy', nameKey: 'flagships.comp_energy', roleKey: 'flagships.comp_energy_role', icon: 'Zap' }
];

export const COMPONENT_QUALITIES = [
  { id: 'common', labelKey: 'flagships.qual_common', color: '#9ca3af' },
  { id: 'uncommon', labelKey: 'flagships.qual_uncommon', color: '#22c55e' },
  { id: 'rare', labelKey: 'flagships.qual_rare', color: '#3b82f6' },
  { id: 'epic', labelKey: 'flagships.qual_epic', color: '#a855f7' },
  { id: 'legendary', labelKey: 'flagships.qual_legendary', color: '#f97316' }
];

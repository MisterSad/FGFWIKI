// 12 Combat Ships classified by Weapon Style and Tier (T1 to T3)
// Style Advantage Triangle: Kinetic > Ion > Beam > Kinetic (+5% counter bonus damage)

export const STYLES = {
  KINETIC: {
    id: 'kinetic',
    labelKey: 'styles.kinetic',
    color: '#f59e0b',
    beats: 'ion',
    weakTo: 'beam',
    shipyardKey: 'buildings.kinetic_shipyard',
    descKey: 'styles.kinetic_desc'
  },
  BEAM: {
    id: 'beam',
    labelKey: 'styles.beam',
    color: 'var(--accent-teal, #4ECDC4)',
    beats: 'kinetic',
    weakTo: 'ion',
    shipyardKey: 'buildings.beam_shipyard',
    descKey: 'styles.beam_desc'
  },
  ION: {
    id: 'ion',
    labelKey: 'styles.ion',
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
    id: 'beam-t1-verdict',
    name: 'Verdict',
    nameKey: 'ships.verdict',
    style: 'BEAM',
    tier: 'T1',
    isVariant: false,
    roleKey: 'ships.role_beam_standard',
    descKey: 'ships.verdict_desc'
  },
  {
    id: 'beam-t1-piercer',
    name: 'Energy Piercer',
    nameKey: 'ships.energy_piercer',
    style: 'BEAM',
    tier: 'T1',
    isVariant: true,
    roleKey: 'ships.role_beam_variant',
    descKey: 'ships.energy_piercer_desc'
  },
  {
    id: 'beam-t2-lightfield',
    name: 'Incremental Light Field',
    nameKey: 'ships.incremental_light_field',
    style: 'BEAM',
    tier: 'T2',
    isVariant: false,
    roleKey: 'ships.role_beam_inter',
    descKey: 'ships.incremental_light_field_desc'
  },
  {
    id: 'beam-t3-convergence',
    name: 'Beam Convergence',
    nameKey: 'ships.beam_convergence',
    style: 'BEAM',
    tier: 'T3',
    isVariant: false,
    roleKey: 'ships.role_beam_advanced',
    descKey: 'ships.beam_convergence_desc'
  },

  // ── 2. ION (Ionique) ──
  {
    id: 'ion-t1-hardrock',
    name: 'Hard Rock',
    nameKey: 'ships.hard_rock',
    style: 'ION',
    tier: 'T1',
    isVariant: false,
    roleKey: 'ships.role_ion_standard',
    descKey: 'ships.hard_rock_desc'
  },
  {
    id: 'ion-t1-targetedbeam',
    name: 'Targeted Beam',
    nameKey: 'ships.targeted_beam',
    style: 'ION',
    tier: 'T1',
    isVariant: true,
    roleKey: 'ships.role_ion_variant',
    descKey: 'ships.targeted_beam_desc'
  },
  {
    id: 'ion-t2-corrugated',
    name: 'Corrugated Structure',
    nameKey: 'ships.corrugated_structure',
    style: 'ION',
    tier: 'T2',
    isVariant: false,
    roleKey: 'ships.role_ion_inter',
    descKey: 'ships.corrugated_structure_desc'
  },
  {
    id: 'ion-t3-ionicconfig',
    name: 'Ionic Configuration',
    nameKey: 'ships.ionic_configuration',
    style: 'ION',
    tier: 'T3',
    isVariant: false,
    roleKey: 'ships.role_ion_advanced',
    descKey: 'ships.ionic_configuration_desc'
  },

  // ── 3. KINETIC (Cinétique) ──
  {
    id: 'kinetic-t1-ballistic',
    name: 'Ballistic Missile Attack',
    nameKey: 'ships.ballistic_missile_attack',
    style: 'KINETIC',
    tier: 'T1',
    isVariant: false,
    roleKey: 'ships.role_kinetic_standard',
    descKey: 'ships.ballistic_missile_attack_desc'
  },
  {
    id: 'kinetic-t1-ionbane',
    name: 'Ion Bane',
    nameKey: 'ships.ion_bane',
    style: 'KINETIC',
    tier: 'T1',
    isVariant: true,
    roleKey: 'ships.role_kinetic_variant',
    descKey: 'ships.ion_bane_desc'
  },
  {
    id: 'kinetic-t2-solidstate',
    name: 'Solid-state Conduction',
    nameKey: 'ships.solid_state_conduction',
    style: 'KINETIC',
    tier: 'T2',
    isVariant: false,
    roleKey: 'ships.role_kinetic_inter',
    descKey: 'ships.solid_state_conduction_desc'
  },
  {
    id: 'kinetic-t3-topology',
    name: 'Dynamical Topology',
    nameKey: 'ships.dynamical_topology',
    style: 'KINETIC',
    tier: 'T3',
    isVariant: false,
    roleKey: 'ships.role_kinetic_advanced',
    descKey: 'ships.dynamical_topology_desc'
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

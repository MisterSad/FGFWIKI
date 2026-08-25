// 17 Personal Technologies (6 tiers I to VI) and 25 Alliance Technologies

export const PERSONAL_RESEARCH_CATEGORIES = {
  GENERAL: { id: 'general', labelKey: 'research.cat_general', color: 'var(--gold, #C9A84C)' },
  KINETIC: { id: 'kinetic', labelKey: 'research.cat_kinetic', color: '#f59e0b' },
  BEAM: { id: 'beam', labelKey: 'research.cat_beam', color: 'var(--accent-teal, #4ECDC4)' },
  ION: { id: 'ion', labelKey: 'research.cat_ion', color: 'var(--accent-blue, #60A5FA)' },
  SHIPYARD: { id: 'shipyard', labelKey: 'research.cat_shipyard', color: '#ec4899' },
  COMMAND: { id: 'command', labelKey: 'research.cat_command', color: '#a855f7' }
};

export const PERSONAL_RESEARCH = [
  {
    id: 'pr-hull',
    num: 1,
    category: 'GENERAL',
    nameKey: 'research.pr_hull',
    effectKey: 'research.pr_hull_effect',
    descKey: 'research.pr_hull_desc',
    tiers: 6
  },
  {
    id: 'pr-firepower',
    num: 2,
    category: 'GENERAL',
    nameKey: 'research.pr_firepower',
    effectKey: 'research.pr_firepower_effect',
    descKey: 'research.pr_firepower_desc',
    tiers: 6
  },
  {
    id: 'pr-armor',
    num: 3,
    category: 'GENERAL',
    nameKey: 'research.pr_armor',
    effectKey: 'research.pr_armor_effect',
    descKey: 'research.pr_armor_desc',
    tiers: 6
  },
  {
    id: 'pr-intelligence',
    num: 4,
    category: 'GENERAL',
    nameKey: 'research.pr_intelligence',
    effectKey: 'research.pr_intelligence_effect',
    descKey: 'research.pr_intelligence_desc',
    tiers: 6
  },
  {
    id: 'pr-kinetic-power',
    num: 5,
    category: 'KINETIC',
    nameKey: 'research.pr_kinetic_power',
    effectKey: 'research.pr_kinetic_power_effect',
    descKey: 'research.pr_kinetic_power_desc',
    tiers: 6
  },
  {
    id: 'pr-kinetic-armor',
    num: 6,
    category: 'KINETIC',
    nameKey: 'research.pr_kinetic_armor',
    effectKey: 'research.pr_kinetic_armor_effect',
    descKey: 'research.pr_kinetic_armor_desc',
    tiers: 6
  },
  {
    id: 'pr-kinetic-int',
    num: 7,
    category: 'KINETIC',
    nameKey: 'research.pr_kinetic_int',
    effectKey: 'research.pr_kinetic_int_effect',
    descKey: 'research.pr_kinetic_int_desc',
    tiers: 6
  },
  {
    id: 'pr-beam-power',
    num: 8,
    category: 'BEAM',
    nameKey: 'research.pr_beam_power',
    effectKey: 'research.pr_beam_power_effect',
    descKey: 'research.pr_beam_power_desc',
    tiers: 6
  },
  {
    id: 'pr-beam-armor',
    num: 9,
    category: 'BEAM',
    nameKey: 'research.pr_beam_armor',
    effectKey: 'research.pr_beam_armor_effect',
    descKey: 'research.pr_beam_armor_desc',
    tiers: 6
  },
  {
    id: 'pr-beam-int',
    num: 10,
    category: 'BEAM',
    nameKey: 'research.pr_beam_int',
    effectKey: 'research.pr_beam_int_effect',
    descKey: 'research.pr_beam_int_desc',
    tiers: 6
  },
  {
    id: 'pr-ion-power',
    num: 11,
    category: 'ION',
    nameKey: 'research.pr_ion_power',
    effectKey: 'research.pr_ion_power_effect',
    descKey: 'research.pr_ion_power_desc',
    tiers: 6
  },
  {
    id: 'pr-ion-armor',
    num: 12,
    category: 'ION',
    nameKey: 'research.pr_ion_armor',
    effectKey: 'research.pr_ion_armor_effect',
    descKey: 'research.pr_ion_armor_desc',
    tiers: 6
  },
  {
    id: 'pr-ion-int',
    num: 13,
    category: 'ION',
    nameKey: 'research.pr_ion_int',
    effectKey: 'research.pr_ion_int_effect',
    descKey: 'research.pr_ion_int_desc',
    tiers: 6
  },
  {
    id: 'pr-sy-kinetic',
    num: 14,
    category: 'SHIPYARD',
    nameKey: 'research.pr_sy_kinetic',
    effectKey: 'research.pr_sy_kinetic_effect',
    descKey: 'research.pr_sy_kinetic_desc',
    tiers: 6
  },
  {
    id: 'pr-sy-beam',
    num: 15,
    category: 'SHIPYARD',
    nameKey: 'research.pr_sy_beam',
    effectKey: 'research.pr_sy_beam_effect',
    descKey: 'research.pr_sy_beam_desc',
    tiers: 6
  },
  {
    id: 'pr-sy-ion',
    num: 16,
    category: 'SHIPYARD',
    nameKey: 'research.pr_sy_ion',
    effectKey: 'research.pr_sy_ion_effect',
    descKey: 'research.pr_sy_ion_desc',
    tiers: 6
  },
  {
    id: 'pr-command',
    num: 17,
    category: 'COMMAND',
    nameKey: 'research.pr_command',
    effectKey: 'research.pr_command_effect',
    descKey: 'research.pr_command_desc',
    tiers: 6
  }
];

export const ALLIANCE_RESEARCH_CATEGORIES = {
  GENERAL: { id: 'general', labelKey: 'research.ar_cat_general', color: 'var(--gold, #C9A84C)' },
  KINETIC: { id: 'kinetic', labelKey: 'research.cat_kinetic', color: '#f59e0b' },
  BEAM: { id: 'beam', labelKey: 'research.cat_beam', color: 'var(--accent-teal, #4ECDC4)' },
  ION: { id: 'ion', labelKey: 'research.cat_ion', color: 'var(--accent-blue, #60A5FA)' },
  RAID: { id: 'raid', labelKey: 'research.ar_cat_raid', color: '#f43f5e' },
  PORT: { id: 'port', labelKey: 'research.ar_cat_port', color: '#8b5cf6' },
  WAR: { id: 'war', labelKey: 'research.ar_cat_war', color: '#ef4444' }
};

export const ALLIANCE_RESEARCH = [
  { id: 'ar-call-to-action', num: 1, category: 'GENERAL', nameKey: 'research.ar_call_to_action', effectKey: 'research.ar_call_to_action_effect', descKey: 'research.ar_call_to_action_desc', tiers: 5 },
  { id: 'ar-lightning-offense', num: 2, category: 'GENERAL', nameKey: 'research.ar_lightning_offense', effectKey: 'research.ar_lightning_offense_effect', descKey: 'research.ar_lightning_offense_desc', tiers: 3 },
  { id: 'ar-mil-science-101', num: 3, category: 'GENERAL', nameKey: 'research.ar_mil_science_101', effectKey: 'research.ar_mil_science_101_effect', descKey: 'research.ar_mil_science_101_desc', tiers: 3 },
  { id: 'ar-mat-science-101', num: 4, category: 'GENERAL', nameKey: 'research.ar_mat_science_101', effectKey: 'research.ar_mat_science_101_effect', descKey: 'research.ar_mat_science_101_desc', tiers: 3 },
  { id: 'ar-sys-science-101', num: 5, category: 'GENERAL', nameKey: 'research.ar_sys_science_101', effectKey: 'research.ar_sys_science_101_effect', descKey: 'research.ar_sys_science_101_desc', tiers: 3 },

  { id: 'ar-mil-kinetic', num: 6, category: 'KINETIC', nameKey: 'research.ar_mil_kinetic', effectKey: 'research.ar_mil_kinetic_effect', descKey: 'research.ar_mil_kinetic_desc', tiers: 3 },
  { id: 'ar-mat-kinetic', num: 7, category: 'KINETIC', nameKey: 'research.ar_mat_kinetic', effectKey: 'research.ar_mat_kinetic_effect', descKey: 'research.ar_mat_kinetic_desc', tiers: 3 },
  { id: 'ar-sys-kinetic', num: 8, category: 'KINETIC', nameKey: 'research.ar_sys_kinetic', effectKey: 'research.ar_sys_kinetic_effect', descKey: 'research.ar_sys_kinetic_desc', tiers: 3 },

  { id: 'ar-mil-beam', num: 9, category: 'BEAM', nameKey: 'research.ar_mil_beam', effectKey: 'research.ar_mil_beam_effect', descKey: 'research.ar_mil_beam_desc', tiers: 3 },
  { id: 'ar-mat-beam', num: 10, category: 'BEAM', nameKey: 'research.ar_mat_beam', effectKey: 'research.ar_mat_beam_effect', descKey: 'research.ar_mat_beam_desc', tiers: 3 },
  { id: 'ar-sys-beam', num: 11, category: 'BEAM', nameKey: 'research.ar_sys_beam', effectKey: 'research.ar_sys_beam_effect', descKey: 'research.ar_sys_beam_desc', tiers: 3 },

  { id: 'ar-mil-ion', num: 12, category: 'ION', nameKey: 'research.ar_mil_ion', effectKey: 'research.ar_mil_ion_effect', descKey: 'research.ar_mil_ion_desc', tiers: 3 },
  { id: 'ar-mat-ion', num: 13, category: 'ION', nameKey: 'research.ar_mat_ion', effectKey: 'research.ar_mat_ion_effect', descKey: 'research.ar_mat_ion_desc', tiers: 3 },
  { id: 'ar-sys-ion', num: 14, category: 'ION', nameKey: 'research.ar_sys_ion', effectKey: 'research.ar_sys_ion_effect', descKey: 'research.ar_sys_ion_desc', tiers: 3 },

  { id: 'ar-collab-combat', num: 15, category: 'RAID', nameKey: 'research.ar_collab_combat', effectKey: 'research.ar_collab_combat_effect', descKey: 'research.ar_collab_combat_desc', tiers: 3 },
  { id: 'ar-defense-matrix', num: 16, category: 'RAID', nameKey: 'research.ar_defense_matrix', effectKey: 'research.ar_defense_matrix_effect', descKey: 'research.ar_defense_matrix_desc', tiers: 3 },
  { id: 'ar-intel-link', num: 17, category: 'RAID', nameKey: 'research.ar_intel_link', effectKey: 'research.ar_intel_link_effect', descKey: 'research.ar_intel_link_desc', tiers: 3 },

  { id: 'ar-quant-shield', num: 18, category: 'PORT', nameKey: 'research.ar_quant_shield', effectKey: 'research.ar_quant_shield_effect', descKey: 'research.ar_quant_shield_desc', tiers: 3 },
  { id: 'ar-quant-projectile', num: 19, category: 'PORT', nameKey: 'research.ar_quant_projectile', effectKey: 'research.ar_quant_projectile_effect', descKey: 'research.ar_quant_projectile_desc', tiers: 3 },

  { id: 'ar-mobilization-power', num: 20, category: 'WAR', nameKey: 'research.ar_mobilization_power', effectKey: 'research.ar_mobilization_power_effect', descKey: 'research.ar_mobilization_power_desc', tiers: 3 },
  { id: 'ar-war-readiness', num: 21, category: 'WAR', nameKey: 'research.ar_war_readiness', effectKey: 'research.ar_war_readiness_effect', descKey: 'research.ar_war_readiness_desc', tiers: 3 },
  { id: 'ar-united-fleet', num: 22, category: 'WAR', nameKey: 'research.ar_united_fleet', effectKey: 'research.ar_united_fleet_effect', descKey: 'research.ar_united_fleet_desc', tiers: 1 },
  { id: 'ar-defensive-counter', num: 23, category: 'PORT', nameKey: 'research.ar_defensive_counter', effectKey: 'research.ar_defensive_counter_effect', descKey: 'research.ar_defensive_counter_desc', tiers: 1 },
  { id: 'ar-fortified-def', num: 24, category: 'PORT', nameKey: 'research.ar_fortified_def', effectKey: 'research.ar_fortified_def_effect', descKey: 'research.ar_fortified_def_desc', tiers: 1 },
  { id: 'ar-intelligent-coord', num: 25, category: 'PORT', nameKey: 'research.ar_intelligent_coord', effectKey: 'research.ar_intelligent_coord_effect', descKey: 'research.ar_intelligent_coord_desc', tiers: 1 }
];

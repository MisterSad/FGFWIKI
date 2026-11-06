// Complete Database of 51 Crew Members extracted from official game localization and code.
// Dual type classification: Pioneer (Economy - assigned to facilities) & Heroic (Combat - assigned to Computing Nexus).

// `gameQuality` maps each wiki rarity to the game's own QualityType ladder
// (see GAME_QUALITY in gameTaxonomy.js). The game codes rarity by color
// (White→Red); the wiki uses named tiers. MYTHIC sits in the game's top
// RED slot even though the wiki renders it gold.
export const CREW_RARITIES = {
  ELITE: { id: 'elite', labelKey: 'crew.rarity_elite', color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)', border: '#3b82f6', gameQuality: 'BLUE' },
  EPIC: { id: 'epic', labelKey: 'crew.rarity_epic', color: '#a855f7', bg: 'rgba(168, 85, 247, 0.15)', border: '#a855f7', gameQuality: 'PURPLE' },
  LEGENDARY: { id: 'legendary', labelKey: 'crew.rarity_legendary', color: '#f97316', bg: 'rgba(249, 115, 22, 0.15)', border: '#f97316', gameQuality: 'ORANGE' },
  MYTHIC: { id: 'mythic', labelKey: 'crew.rarity_mythic', color: '#eab308', bg: 'rgba(234, 179, 8, 0.15)', border: '#eab308', gameQuality: 'RED' },
};

export const CREW_TYPES = {
  PIONEER: { id: 'pioneer', labelKey: 'crew.type_pioneer', descKey: 'crew.type_pioneer_desc' },
  HEROIC: { id: 'heroic', labelKey: 'crew.type_heroic', descKey: 'crew.type_heroic_desc' },
};

export const CREW_ROLES = {
  // Pioneer roles
  BUILD: { id: 'build', labelKey: 'crew.role_build', icon: 'Hammer', roomKey: 'buildings.cat_infrastructure' },
  FIX: { id: 'fix', labelKey: 'crew.role_fix', icon: 'Wrench', roomKey: 'buildings.repair_cabin' },
  FOOD: { id: 'food', labelKey: 'crew.role_food', icon: 'Utensils', roomKey: 'buildings.food_processing' },
  METAL: { id: 'metal', labelKey: 'crew.role_metal', icon: 'Boxes', roomKey: 'buildings.smelting_room' },
  RESEARCH: { id: 'research', labelKey: 'crew.role_research', icon: 'FlaskConical', roomKey: 'buildings.research_center' },
  TRADE: { id: 'trade', labelKey: 'crew.role_trade', icon: 'TrendingUp', roomKey: 'buildings.traders_network' },
  TRAIN: { id: 'train', labelKey: 'crew.role_train', icon: 'Cpu', roomKey: 'buildings.cat_shipyards' },
  WATER: { id: 'water', labelKey: 'crew.role_water', icon: 'Droplets', roomKey: 'buildings.water_circulation' },
  // Heroic roles
  ADVISER: { id: 'adviser', labelKey: 'crew.role_adviser', icon: 'Brain', roomKey: 'nexus.title' },
  GUARD: { id: 'guard', labelKey: 'crew.role_guard', icon: 'Shield', roomKey: 'nexus.title' },
  WARRIOR: { id: 'warrior', labelKey: 'crew.role_warrior', icon: 'Swords', roomKey: 'nexus.title' },
  WISDOM: { id: 'wisdom', labelKey: 'crew.role_wisdom', icon: 'Sparkles', roomKey: 'nexus.title' },
  SPECIAL: { id: 'special', labelKey: 'crew.role_special', icon: 'Crown', roomKey: 'nexus.title' },
};

export const CREW_MEMBERS = [
  // ── 1. ELITE (15 members) ──
  { id: 'elite-lowre', name: 'Lowre', rarity: 'ELITE', type: 'HEROIC', role: 'ADVISER', skillNameKey: 'crew.skills.heroic_precision', skillDescKey: 'crew.skills.heroic_precision_desc' },
  { id: 'elite-nathan', name: 'Nathan Core', shortName: 'Nathan', rarity: 'ELITE', type: 'PIONEER', role: 'BUILD', skillNameKey: 'crew.skills.overclock_protocol', skillDescKey: 'crew.skills.overclock_protocol_desc' },
  { id: 'elite-isabel', name: 'Isabel Tide', shortName: 'Isabel', rarity: 'ELITE', type: 'PIONEER', role: 'BUILD', skillNameKey: 'crew.skills.overclock_protocol', skillDescKey: 'crew.skills.overclock_protocol_desc' },
  { id: 'elite-zahra', name: 'Zahra Timbuktu', shortName: 'Zahra', rarity: 'ELITE', type: 'PIONEER', role: 'FIX', skillNameKey: 'crew.skills.martial_rebirth', skillDescKey: 'crew.skills.martial_rebirth_desc' },
  { id: 'elite-rael', name: 'Rael Avalon', shortName: 'Rael', rarity: 'ELITE', type: 'PIONEER', role: 'FOOD', skillNameKey: 'crew.skills.primordial_bloom', skillDescKey: 'crew.skills.primordial_bloom_desc' },
  { id: 'elite-shae', name: 'Shae Un Shae', shortName: 'Shae', rarity: 'ELITE', type: 'HEROIC', role: 'GUARD', skillNameKey: 'crew.skills.damage_reduction', skillDescKey: 'crew.skills.damage_reduction_desc' },
  { id: 'elite-ethan', name: 'Ethan Barkk', shortName: 'Ethan', rarity: 'ELITE', type: 'PIONEER', role: 'METAL', skillNameKey: 'crew.skills.hyperforge', skillDescKey: 'crew.skills.hyperforge_desc' },
  { id: 'elite-grace', name: 'Grace Nova', shortName: 'Grace', rarity: 'ELITE', type: 'PIONEER', role: 'RESEARCH', skillNameKey: 'crew.skills.mind_leap', skillDescKey: 'crew.skills.mind_leap_desc' },
  { id: 'elite-oberon', name: 'Oberon Quark', shortName: 'Oberon', rarity: 'ELITE', type: 'PIONEER', role: 'TRADE', skillNameKey: 'crew.skills.armored_cargo', skillDescKey: 'crew.skills.armored_cargo_desc' },
  { id: 'elite-oliver', name: 'Oliver Flux', shortName: 'Oliver', rarity: 'ELITE', type: 'PIONEER', role: 'TRAIN', skillNameKey: 'crew.skills.assembly_reboot', skillDescKey: 'crew.skills.assembly_reboot_desc' },
  { id: 'elite-amina', name: 'Amina Sky', shortName: 'Amina', rarity: 'ELITE', type: 'PIONEER', role: 'TRAIN', skillNameKey: 'crew.skills.assembly_reboot', skillDescKey: 'crew.skills.assembly_reboot_desc' },
  { id: 'elite-chayton', name: 'Chayton Ridge', shortName: 'Chayton', rarity: 'ELITE', type: 'PIONEER', role: 'TRAIN', skillNameKey: 'crew.skills.assembly_reboot', skillDescKey: 'crew.skills.assembly_reboot_desc' },
  { id: 'elite-xandem', name: 'Xandem', shortName: 'Xandem', rarity: 'ELITE', type: 'HEROIC', role: 'WARRIOR', skillNameKey: 'crew.skills.damage_bonus', skillDescKey: 'crew.skills.damage_bonus_desc' },
  { id: 'elite-emily', name: 'Emily Sol', shortName: 'Emily', rarity: 'ELITE', type: 'PIONEER', role: 'WATER', skillNameKey: 'crew.skills.cosmic_condensation', skillDescKey: 'crew.skills.cosmic_condensation_desc' },
  { id: 'elite-azura', name: 'Azura Odili', shortName: 'Azura', rarity: 'ELITE', type: 'HEROIC', role: 'WISDOM', skillNameKey: 'crew.skills.counterattack_boost', skillDescKey: 'crew.skills.counterattack_boost_desc' },

  // ── 2. EPIC (18 members) ──
  { id: 'epic-rittah', name: 'Mother Rittah', shortName: 'Rittah', rarity: 'EPIC', type: 'HEROIC', role: 'ADVISER', skillNameKey: 'crew.skills.heroic_precision', skillDescKey: 'crew.skills.heroic_precision_desc' },
  { id: 'epic-priest', name: 'High Priest', shortName: 'Priest', rarity: 'EPIC', type: 'HEROIC', role: 'ADVISER', skillNameKey: 'crew.skills.heroic_precision', skillDescKey: 'crew.skills.heroic_precision_desc' },
  { id: 'epic-malik', name: 'Malik Star', shortName: 'Malik', rarity: 'EPIC', type: 'PIONEER', role: 'BUILD', skillNameKey: 'crew.skills.overclock_protocol', skillDescKey: 'crew.skills.overclock_protocol_desc' },
  { id: 'epic-lyra', name: 'Lyra Torrent', shortName: 'Lyra', rarity: 'EPIC', type: 'PIONEER', role: 'BUILD', skillNameKey: 'crew.skills.overclock_protocol', skillDescKey: 'crew.skills.overclock_protocol_desc' },
  { id: 'epic-morgana', name: 'Morgana Tensor', shortName: 'Morgana', rarity: 'EPIC', type: 'PIONEER', role: 'FIX', skillNameKey: 'crew.skills.martial_rebirth', skillDescKey: 'crew.skills.martial_rebirth_desc' },
  { id: 'epic-hiro', name: 'Hiro Nova', shortName: 'Hiro', rarity: 'EPIC', type: 'PIONEER', role: 'FOOD', skillNameKey: 'crew.skills.primordial_bloom', skillDescKey: 'crew.skills.primordial_bloom_desc' },
  { id: 'epic-jaegger', name: 'Jaegger', shortName: 'Jaegger', rarity: 'EPIC', type: 'HEROIC', role: 'GUARD', skillNameKey: 'crew.skills.damage_reduction', skillDescKey: 'crew.skills.damage_reduction_desc' },
  { id: 'epic-kray', name: 'Kray Dorwin', shortName: 'Kray', rarity: 'EPIC', type: 'HEROIC', role: 'GUARD', skillNameKey: 'crew.skills.damage_reduction', skillDescKey: 'crew.skills.damage_reduction_desc' },
  { id: 'epic-kiona', name: 'Kiona Valron', shortName: 'Kiona', rarity: 'EPIC', type: 'PIONEER', role: 'METAL', skillNameKey: 'crew.skills.hyperforge', skillDescKey: 'crew.skills.hyperforge_desc' },
  { id: 'epic-tariq', name: 'Tariq Pulse', shortName: 'Tariq', rarity: 'EPIC', type: 'PIONEER', role: 'RESEARCH', skillNameKey: 'crew.skills.mind_leap', skillDescKey: 'crew.skills.mind_leap_desc' },
  { id: 'epic-yon', name: 'Yon Kaelnth', shortName: 'Yon', rarity: 'EPIC', type: 'PIONEER', role: 'TRADE', skillNameKey: 'crew.skills.armored_cargo', skillDescKey: 'crew.skills.armored_cargo_desc' },
  { id: 'epic-ravi', name: 'Ravi Chan', shortName: 'Ravi', rarity: 'EPIC', type: 'PIONEER', role: 'TRAIN', skillNameKey: 'crew.skills.assembly_reboot', skillDescKey: 'crew.skills.assembly_reboot_desc' },
  { id: 'epic-saundra', name: 'Saundra Vaux', shortName: 'Saundra', rarity: 'EPIC', type: 'PIONEER', role: 'TRAIN', skillNameKey: 'crew.skills.assembly_reboot', skillDescKey: 'crew.skills.assembly_reboot_desc' },
  { id: 'epic-adam', name: 'Adam Syza', shortName: 'Adam', rarity: 'EPIC', type: 'PIONEER', role: 'TRAIN', skillNameKey: 'crew.skills.assembly_reboot', skillDescKey: 'crew.skills.assembly_reboot_desc' },
  { id: 'epic-ducem', name: 'Ducem Barr', shortName: 'Ducem', rarity: 'EPIC', type: 'HEROIC', role: 'WARRIOR', skillNameKey: 'crew.skills.damage_bonus', skillDescKey: 'crew.skills.damage_bonus_desc' },
  { id: 'epic-sef', name: 'Sef Sermak', shortName: 'Sef', rarity: 'EPIC', type: 'HEROIC', role: 'WARRIOR', skillNameKey: 'crew.skills.damage_bonus', skillDescKey: 'crew.skills.damage_bonus_desc' },
  { id: 'epic-sakura', name: 'Sakura Hoshi', shortName: 'Sakura', rarity: 'EPIC', type: 'PIONEER', role: 'WATER', skillNameKey: 'crew.skills.cosmic_condensation', skillDescKey: 'crew.skills.cosmic_condensation_desc' },
  { id: 'epic-lors', name: 'Lors Avakim', shortName: 'Lors', rarity: 'EPIC', type: 'HEROIC', role: 'WISDOM', skillNameKey: 'crew.skills.counterattack_boost', skillDescKey: 'crew.skills.counterattack_boost_desc' },
  { id: 'epic-jiam', name: 'Jiam Quarver', shortName: 'Jiam', rarity: 'EPIC', type: 'HEROIC', role: 'WISDOM', skillNameKey: 'crew.skills.counterattack_boost', skillDescKey: 'crew.skills.counterattack_boost_desc' },

  // ── 3. LEGENDARY (16 members) ──
  { id: 'leg-poly', name: 'Poly Verisof', shortName: 'Poly', rarity: 'LEGENDARY', type: 'HEROIC', role: 'ADVISER', skillNameKey: 'crew.skills.heroic_precision', skillDescKey: 'crew.skills.heroic_precision_desc' },
  { id: 'leg-cassian', name: 'Cassian Vector', shortName: 'Cassian', rarity: 'LEGENDARY', type: 'PIONEER', role: 'BUILD', skillNameKey: 'crew.skills.overclock_protocol', skillDescKey: 'crew.skills.overclock_protocol_desc' },
  { id: 'leg-nia', name: 'Nia Dawn', shortName: 'Nia', rarity: 'LEGENDARY', type: 'PIONEER', role: 'BUILD', skillNameKey: 'crew.skills.overclock_protocol', skillDescKey: 'crew.skills.overclock_protocol_desc' },
  { id: 'leg-seraphina', name: 'Seraphina Quanta', shortName: 'Seraphina', rarity: 'LEGENDARY', type: 'PIONEER', role: 'FIX', skillNameKey: 'crew.skills.martial_rebirth', skillDescKey: 'crew.skills.martial_rebirth_desc' },
  { id: 'leg-kofi', name: 'Kofi Anansi', shortName: 'Kofi', rarity: 'LEGENDARY', type: 'PIONEER', role: 'FOOD', skillNameKey: 'crew.skills.primordial_bloom', skillDescKey: 'crew.skills.primordial_bloom_desc' },
  { id: 'leg-zephyr', name: 'Zephyr Halima', shortName: 'Zephyr', rarity: 'LEGENDARY', type: 'HEROIC', role: 'GUARD', skillNameKey: 'crew.skills.damage_reduction', skillDescKey: 'crew.skills.damage_reduction_desc' },
  { id: 'leg-sulitan', name: 'Sulitan', shortName: 'Sulitan', rarity: 'LEGENDARY', type: 'PIONEER', role: 'METAL', skillNameKey: 'crew.skills.hyperforge', skillDescKey: 'crew.skills.hyperforge_desc' },
  { id: 'leg-mei', name: 'Mei Vega', shortName: 'Mei', rarity: 'LEGENDARY', type: 'PIONEER', role: 'RESEARCH', skillNameKey: 'crew.skills.mind_leap', skillDescKey: 'crew.skills.mind_leap_desc' },
  { id: 'leg-enzo', name: 'Enzo Nebula', shortName: 'Enzo', rarity: 'LEGENDARY', type: 'PIONEER', role: 'TRADE', skillNameKey: 'crew.skills.armored_cargo', skillDescKey: 'crew.skills.armored_cargo_desc' },
  { id: 'leg-robb', name: 'Robb Arkyn', shortName: 'Robb', rarity: 'LEGENDARY', type: 'PIONEER', role: 'TRAIN', skillNameKey: 'crew.skills.assembly_reboot', skillDescKey: 'crew.skills.assembly_reboot_desc' },
  { id: 'leg-taesha', name: 'Taesha Atria', shortName: 'Taesha', rarity: 'LEGENDARY', type: 'PIONEER', role: 'TRAIN', skillNameKey: 'crew.skills.assembly_reboot', skillDescKey: 'crew.skills.assembly_reboot_desc' },
  { id: 'leg-zayah', name: 'Zayah', shortName: 'Zayah', rarity: 'LEGENDARY', type: 'PIONEER', role: 'TRAIN', skillNameKey: 'crew.skills.assembly_reboot', skillDescKey: 'crew.skills.assembly_reboot_desc' },
  { id: 'leg-phara', name: 'Phara Keaen', shortName: 'Phara', rarity: 'LEGENDARY', type: 'HEROIC', role: 'WARRIOR', skillNameKey: 'crew.skills.damage_bonus', skillDescKey: 'crew.skills.damage_bonus_desc' },
  { id: 'leg-elena', name: 'Elena Cruz', shortName: 'Elena', rarity: 'LEGENDARY', type: 'PIONEER', role: 'WATER', skillNameKey: 'crew.skills.cosmic_condensation', skillDescKey: 'crew.skills.cosmic_condensation_desc' },
  { id: 'leg-linge', name: 'Linge Chen', shortName: 'Linge', rarity: 'LEGENDARY', type: 'HEROIC', role: 'WISDOM', skillNameKey: 'crew.skills.counterattack_boost', skillDescKey: 'crew.skills.counterattack_boost_desc' },

  // ── 4. MYTHIC (2 Foundation Asimov iconic figures) ──
  { id: 'mythic-raych', name: 'Raych Seldon', shortName: 'Raych', rarity: 'MYTHIC', type: 'HEROIC', role: 'SPECIAL', skillNameKey: 'crew.skills.seldon_dynasty', skillDescKey: 'crew.skills.seldon_dynasty_desc' },
  { id: 'mythic-salvor', name: 'Salvor Hardin', shortName: 'Salvor', rarity: 'MYTHIC', type: 'HEROIC', role: 'SPECIAL', skillNameKey: 'crew.skills.mayor_resolution', skillDescKey: 'crew.skills.mayor_resolution_desc' },
];

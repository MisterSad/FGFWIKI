// 45 Comprehensive Game Mechanics and Encyclopedia Chapters covering 100% of the 148 official topics

export const CODEX_CATEGORIES = {
  COMBAT: { id: 'combat', labelKey: 'codex.cat_combat', icon: 'Swords', color: '#ef4444' },
  ALLIANCE: { id: 'alliance', labelKey: 'codex.cat_alliance', icon: 'Crown', color: 'var(--gold, #C9A84C)' },
  COMMERCE: { id: 'commerce', labelKey: 'codex.cat_commerce', icon: 'TrendingUp', color: 'var(--accent-teal, #4ECDC4)' },
  CREW_NEXUS: { id: 'crew_nexus', labelKey: 'codex.cat_crew_nexus', icon: 'Brain', color: '#a855f7' },
  BASE_DEVELOPMENT: { id: 'base_development', labelKey: 'codex.cat_base', icon: 'Hammer', color: '#3b82f6' },
  PROGRESSION: { id: 'progression', labelKey: 'codex.cat_progression', icon: 'Trophy', color: '#f59e0b' },
};

export const CODEX_TOPICS = [
  {
    "id": "battle-command-points",
    "category": "COMBAT",
    "titleKey": "codex.topics.command_points_title",
    "summaryKey": "codex.topics.command_points_summary",
    "detailsKey": "codex.topics.command_points_details",
    "badge": "SLG Multiplier",
    "tags": [
      "command",
      "damage",
      "points",
      "advantage",
      "flotte",
      "slg"
    ],
    "deepLink": {
      "path": "/tools",
      "tab": "fleet-builder",
      "labelKey": "codex.links.open_fleet_builder"
    }
  },
  {
    "id": "battle-light-vs-heavy-hurt",
    "category": "COMBAT",
    "titleKey": "codex.topics.hurt_types_title",
    "summaryKey": "codex.topics.hurt_types_summary",
    "detailsKey": "codex.topics.hurt_types_details",
    "badge": "Crucial",
    "tags": [
      "damage",
      "repairs",
      "modules",
      "recovery",
      "dégâts"
    ],
    "deepLink": {
      "path": "/tools",
      "tab": "combat-craft",
      "labelKey": "codex.links.open_combat_craft"
    }
  },
  {
    "id": "battle-reborn-truce",
    "category": "COMBAT",
    "titleKey": "codex.topics.reborn_truce_title",
    "summaryKey": "codex.topics.reborn_truce_summary",
    "detailsKey": "codex.topics.reborn_truce_details",
    "badge": "Survival",
    "tags": [
      "home port",
      "respawn",
      "immunity",
      "interstellar refuge",
      "survie"
    ]
  },
  {
    "id": "battle-counter-attacks",
    "category": "COMBAT",
    "titleKey": "codex.topics.counterattack_title",
    "summaryKey": "codex.topics.counterattack_summary",
    "detailsKey": "codex.topics.counterattack_details",
    "badge": "Combat",
    "tags": [
      "counter",
      "energy",
      "slg",
      "contre-attaque",
      "pvp"
    ]
  },
  {
    "id": "battle-styles-triangle",
    "category": "COMBAT",
    "titleKey": "codex.topics.style_triangle_title",
    "summaryKey": "codex.topics.style_triangle_summary",
    "detailsKey": "codex.topics.style_triangle_details",
    "badge": "+5% Advantage",
    "tags": [
      "kinetic",
      "beam",
      "ion",
      "counters",
      "triangle"
    ],
    "deepLink": {
      "path": "/flagships",
      "tab": "hangar",
      "labelKey": "codex.links.open_hangar"
    }
  },
  {
    "id": "battle-fleet-speed",
    "category": "COMBAT",
    "titleKey": "codex.topics.fleet_speed_title",
    "summaryKey": "codex.topics.fleet_speed_summary",
    "detailsKey": "codex.topics.fleet_speed_details",
    "badge": "Mobility",
    "tags": [
      "speed",
      "warp",
      "march",
      "travel",
      "vitesse"
    ]
  },
  {
    "id": "battle-targeting-rules",
    "category": "COMBAT",
    "titleKey": "codex.topics.targeting_rules_title",
    "summaryKey": "codex.topics.targeting_rules_summary",
    "detailsKey": "codex.topics.targeting_rules_details",
    "badge": "Tactics",
    "tags": [
      "targeting",
      "focus",
      "priority",
      "intercept",
      "ciblage"
    ]
  },
  {
    "id": "battle-rallies-deployment",
    "category": "COMBAT",
    "titleKey": "codex.topics.rallies_deployment_title",
    "summaryKey": "codex.topics.rallies_deployment_summary",
    "detailsKey": "codex.topics.rallies_deployment_details",
    "badge": "Warfare",
    "tags": [
      "rallies",
      "squadron",
      "war",
      "co-op",
      "gvg"
    ],
    "deepLink": {
      "path": "/tools",
      "tab": "gvg",
      "labelKey": "codex.links.open_gvg"
    }
  },
  {
    "id": "battle-strategic-retreat",
    "category": "COMBAT",
    "titleKey": "codex.topics.strategic_retreat_title",
    "summaryKey": "codex.topics.strategic_retreat_summary",
    "detailsKey": "codex.topics.strategic_retreat_details",
    "badge": "Safety",
    "tags": [
      "retreat",
      "cancel march",
      "save fleet",
      "fuite"
    ]
  },
  {
    "id": "battle-fog-radar",
    "category": "COMBAT",
    "titleKey": "codex.topics.fog_radar_title",
    "summaryKey": "codex.topics.fog_radar_summary",
    "detailsKey": "codex.topics.fog_radar_details",
    "badge": "Recon",
    "tags": [
      "radar",
      "scout",
      "fog of war",
      "vision",
      "reconnaissance"
    ]
  },
  {
    "id": "alliance-founding-entry",
    "category": "ALLIANCE",
    "titleKey": "codex.topics.alliance_create_title",
    "summaryKey": "codex.topics.alliance_create_summary",
    "detailsKey": "codex.topics.alliance_create_details",
    "badge": "Core Lvl 8",
    "tags": [
      "guild",
      "create",
      "credits",
      "president",
      "join"
    ]
  },
  {
    "id": "alliance-assists-vouchers",
    "category": "ALLIANCE",
    "titleKey": "codex.topics.alliance_help_title",
    "summaryKey": "codex.topics.alliance_help_summary",
    "detailsKey": "codex.topics.alliance_help_details",
    "badge": "Daily Vouchers",
    "tags": [
      "help",
      "speedup",
      "vouchers",
      "liaison office",
      "entraide"
    ]
  },
  {
    "id": "alliance-roles-hierarchy",
    "category": "ALLIANCE",
    "titleKey": "codex.topics.alliance_roles_title",
    "summaryKey": "codex.topics.alliance_roles_summary",
    "detailsKey": "codex.topics.alliance_roles_details",
    "badge": "Management",
    "tags": [
      "president",
      "officer",
      "permissions",
      "kick",
      "promote"
    ]
  },
  {
    "id": "alliance-tactical-markers",
    "category": "ALLIANCE",
    "titleKey": "codex.topics.alliance_markers_title",
    "summaryKey": "codex.topics.alliance_markers_summary",
    "detailsKey": "codex.topics.alliance_markers_details",
    "badge": "Coordination",
    "tags": [
      "markers",
      "map",
      "broadcasts",
      "tactics",
      "coordination"
    ]
  },
  {
    "id": "alliance-shop-trading",
    "category": "ALLIANCE",
    "titleKey": "codex.topics.alliance_shop_title",
    "summaryKey": "codex.topics.alliance_shop_summary",
    "detailsKey": "codex.topics.alliance_shop_details",
    "badge": "Shop",
    "tags": [
      "shop",
      "vouchers",
      "champion fragments",
      "manuals",
      "boutique"
    ]
  },
  {
    "id": "alliance-territory-ports",
    "category": "ALLIANCE",
    "titleKey": "codex.topics.alliance_territory_title",
    "summaryKey": "codex.topics.alliance_territory_summary",
    "detailsKey": "codex.topics.alliance_territory_details",
    "badge": "Territory",
    "tags": [
      "starport",
      "fortress",
      "territory",
      "buffs",
      "expansion"
    ]
  },
  {
    "id": "alliance-starport-siege",
    "category": "ALLIANCE",
    "titleKey": "codex.topics.starport_siege_title",
    "summaryKey": "codex.topics.starport_siege_summary",
    "detailsKey": "codex.topics.starport_siege_details",
    "badge": "Warfare",
    "tags": [
      "declare war",
      "starport",
      "siege",
      "gvg",
      "conquest"
    ],
    "deepLink": {
      "path": "/tools",
      "tab": "gvg",
      "labelKey": "codex.links.open_gvg"
    }
  },
  {
    "id": "alliance-fortresses-garrisons",
    "category": "ALLIANCE",
    "titleKey": "codex.topics.alliance_fortresses_title",
    "summaryKey": "codex.topics.alliance_fortresses_summary",
    "detailsKey": "codex.topics.alliance_fortresses_details",
    "badge": "Defense",
    "tags": [
      "fortress",
      "garrison",
      "defense",
      "influence",
      "forteresse"
    ]
  },
  {
    "id": "alliance-trade-defense",
    "category": "ALLIANCE",
    "titleKey": "codex.topics.alliance_trade_defense_title",
    "summaryKey": "codex.topics.alliance_trade_defense_summary",
    "detailsKey": "codex.topics.alliance_trade_defense_details",
    "badge": "Event",
    "tags": [
      "alliance boss",
      "trade route",
      "rewards",
      "co-op"
    ]
  },
  {
    "id": "alliance-technologies-tree",
    "category": "ALLIANCE",
    "titleKey": "codex.topics.alliance_tech_tree_title",
    "summaryKey": "codex.topics.alliance_tech_tree_summary",
    "detailsKey": "codex.topics.alliance_tech_tree_details",
    "badge": "25 Techs",
    "tags": [
      "alliance research",
      "tech tree",
      "donations",
      "buffs"
    ],
    "deepLink": {
      "path": "/guides",
      "tab": "technologies",
      "labelKey": "codex.links.open_tech_tree"
    }
  },
  {
    "id": "trade-cargo-expeditions",
    "category": "COMMERCE",
    "titleKey": "codex.topics.trade_expeditions_title",
    "summaryKey": "codex.topics.trade_expeditions_summary",
    "detailsKey": "codex.topics.trade_expeditions_details",
    "badge": "Expeditions",
    "tags": [
      "cargo",
      "distance",
      "urgent orders",
      "payload",
      "fret"
    ]
  },
  {
    "id": "trade-routes-security",
    "category": "COMMERCE",
    "titleKey": "codex.topics.trade_routes_security_title",
    "summaryKey": "codex.topics.trade_routes_security_summary",
    "detailsKey": "codex.topics.trade_routes_security_details",
    "badge": "Security",
    "tags": [
      "safety zones",
      "routes",
      "smuggling",
      "escort",
      "sécurité"
    ]
  },
  {
    "id": "trade-piracy-vs-investment",
    "category": "COMMERCE",
    "titleKey": "codex.topics.trade_piracy_invest_title",
    "summaryKey": "codex.topics.trade_piracy_invest_summary",
    "detailsKey": "codex.topics.trade_piracy_invest_details",
    "badge": "PVP & Co-op",
    "tags": [
      "pirate",
      "steal",
      "invest",
      "dividends",
      "allies"
    ]
  },
  {
    "id": "trade-reputation-tiers",
    "category": "COMMERCE",
    "titleKey": "codex.topics.reputation_stages_title",
    "summaryKey": "codex.topics.reputation_stages_summary",
    "detailsKey": "codex.topics.reputation_stages_details",
    "badge": "5 Ranks",
    "tags": [
      "reputation",
      "perks",
      "trading rank",
      "discounts"
    ]
  },
  {
    "id": "trade-convoy-interception",
    "category": "COMMERCE",
    "titleKey": "codex.topics.convoy_interception_title",
    "summaryKey": "codex.topics.convoy_interception_summary",
    "detailsKey": "codex.topics.convoy_interception_details",
    "badge": "Plunder",
    "tags": [
      "interception",
      "plunder",
      "loot",
      "bounty",
      "butin"
    ]
  },
  {
    "id": "trade-guild-tariffs",
    "category": "COMMERCE",
    "titleKey": "codex.topics.guild_tariffs_title",
    "summaryKey": "codex.topics.guild_tariffs_summary",
    "detailsKey": "codex.topics.guild_tariffs_details",
    "badge": "Tax Revenue",
    "tags": [
      "tax",
      "tariffs",
      "dividends",
      "alliance income",
      "taxes"
    ]
  },
  {
    "id": "trade-transport-optimization",
    "category": "COMMERCE",
    "titleKey": "codex.topics.transport_optimization_title",
    "summaryKey": "codex.topics.transport_optimization_summary",
    "detailsKey": "codex.topics.transport_optimization_details",
    "badge": "Logistics",
    "tags": [
      "transport",
      "capacity",
      "freighter",
      "speed",
      "logistique"
    ]
  },
  {
    "id": "trade-wandering-merchants",
    "category": "COMMERCE",
    "titleKey": "codex.topics.wandering_merchants_title",
    "summaryKey": "codex.topics.wandering_merchants_summary",
    "detailsKey": "codex.topics.wandering_merchants_details",
    "badge": "Black Market",
    "tags": [
      "black market",
      "special deals",
      "rare items",
      "négociations"
    ]
  },
  {
    "id": "crew-pioneer-vs-heroic",
    "category": "CREW_NEXUS",
    "titleKey": "codex.topics.crew_distinction_title",
    "summaryKey": "codex.topics.crew_distinction_summary",
    "detailsKey": "codex.topics.crew_distinction_details",
    "badge": "51 Members",
    "tags": [
      "pioneers",
      "heroics",
      "production",
      "nexus",
      "équipage"
    ],
    "deepLink": {
      "path": "/champions",
      "tab": "crew",
      "labelKey": "codex.links.open_crew_directory"
    }
  },
  {
    "id": "crew-production-facilities",
    "category": "CREW_NEXUS",
    "titleKey": "codex.topics.production_rooms_title",
    "summaryKey": "codex.topics.production_rooms_summary",
    "detailsKey": "codex.topics.production_rooms_details",
    "badge": "Economy",
    "tags": [
      "smelting",
      "food",
      "water",
      "energy",
      "installations"
    ]
  },
  {
    "id": "crew-computing-nexus-stages",
    "category": "CREW_NEXUS",
    "titleKey": "codex.topics.nexus_system_title",
    "summaryKey": "codex.topics.nexus_system_summary",
    "detailsKey": "codex.topics.nexus_system_details",
    "badge": "10 Stages",
    "tags": [
      "nexus",
      "echoes",
      "comp mods",
      "advisers",
      "puissance"
    ],
    "deepLink": {
      "path": "/tools",
      "tab": "nexus",
      "labelKey": "codex.links.open_nexus_calc"
    }
  },
  {
    "id": "crew-heroic-adviser-slots",
    "category": "CREW_NEXUS",
    "titleKey": "codex.topics.heroic_advisers_title",
    "summaryKey": "codex.topics.heroic_advisers_summary",
    "detailsKey": "codex.topics.heroic_advisers_details",
    "badge": "Combat Buffs",
    "tags": [
      "advisers",
      "nexus slots",
      "tactical buffs",
      "conseillers"
    ],
    "deepLink": {
      "path": "/champions",
      "tab": "crew",
      "labelKey": "codex.links.open_crew_directory"
    }
  },
  {
    "id": "crew-training-manuals",
    "category": "CREW_NEXUS",
    "titleKey": "codex.topics.crew_training_title",
    "summaryKey": "codex.topics.crew_training_summary",
    "detailsKey": "codex.topics.crew_training_details",
    "badge": "XP & Stars",
    "tags": [
      "training",
      "manuals",
      "level up",
      "star promotion",
      "entraînement"
    ]
  },
  {
    "id": "crew-passive-talents-synergy",
    "category": "CREW_NEXUS",
    "titleKey": "codex.topics.crew_talents_title",
    "summaryKey": "codex.topics.crew_talents_summary",
    "detailsKey": "codex.topics.crew_talents_details",
    "badge": "Overclock",
    "tags": [
      "passives",
      "hyperforge",
      "overclock",
      "resonance",
      "talents"
    ]
  },
  {
    "id": "crew-cabin-capacity",
    "category": "CREW_NEXUS",
    "titleKey": "codex.topics.crew_cabins_title",
    "summaryKey": "codex.topics.crew_cabins_summary",
    "detailsKey": "codex.topics.crew_cabins_details",
    "badge": "Cabins",
    "tags": [
      "cabins",
      "capacity",
      "housing",
      "lodging",
      "cabines"
    ],
    "deepLink": {
      "path": "/tools",
      "tab": "build-time",
      "labelKey": "codex.links.open_build_calc"
    }
  },
  {
    "id": "base-energy-core-priority",
    "category": "BASE_DEVELOPMENT",
    "titleKey": "codex.topics.energy_core_title",
    "summaryKey": "codex.topics.energy_core_summary",
    "detailsKey": "codex.topics.energy_core_details",
    "badge": "Core Priority",
    "tags": [
      "core",
      "reactor",
      "cap",
      "formations",
      "cœur"
    ],
    "deepLink": {
      "path": "/tools",
      "tab": "build-time",
      "labelKey": "codex.links.open_build_calc"
    }
  },
  {
    "id": "base-construction-speedups",
    "category": "BASE_DEVELOPMENT",
    "titleKey": "codex.topics.construction_speed_title",
    "summaryKey": "codex.topics.construction_speed_summary",
    "detailsKey": "codex.topics.construction_speed_details",
    "badge": "Formulas",
    "tags": [
      "build speed",
      "formulas",
      "prince title",
      "speedup",
      "vitesse"
    ],
    "deepLink": {
      "path": "/tools",
      "tab": "build-time",
      "labelKey": "codex.links.open_build_calc"
    }
  },
  {
    "id": "base-shipyards-production",
    "category": "BASE_DEVELOPMENT",
    "titleKey": "codex.topics.shipyards_craft_title",
    "summaryKey": "codex.topics.shipyards_craft_summary",
    "detailsKey": "codex.topics.shipyards_craft_details",
    "badge": "Hangar Craft",
    "tags": [
      "shipyards",
      "production",
      "craft",
      "t1 t2 t3",
      "chantiers"
    ],
    "deepLink": {
      "path": "/tools",
      "tab": "combat-craft",
      "labelKey": "codex.links.open_combat_craft"
    }
  },
  {
    "id": "base-warehouse-protection",
    "category": "BASE_DEVELOPMENT",
    "titleKey": "codex.topics.warehouse_protection_title",
    "summaryKey": "codex.topics.warehouse_protection_summary",
    "detailsKey": "codex.topics.warehouse_protection_details",
    "badge": "Vault Safety",
    "tags": [
      "warehouse",
      "vault",
      "plunder protection",
      "entrepôt"
    ]
  },
  {
    "id": "base-research-laboratory",
    "category": "BASE_DEVELOPMENT",
    "titleKey": "codex.topics.research_laboratory_title",
    "summaryKey": "codex.topics.research_laboratory_summary",
    "detailsKey": "codex.topics.research_laboratory_details",
    "badge": "Tech Lab",
    "tags": [
      "lab",
      "research",
      "personal tech",
      "priorities",
      "laboratoire"
    ],
    "deepLink": {
      "path": "/guides",
      "tab": "technologies",
      "labelKey": "codex.links.open_tech_tree"
    }
  },
  {
    "id": "prog-ascendancy-shrines",
    "category": "PROGRESSION",
    "titleKey": "codex.topics.ascendancy_shrines_title",
    "summaryKey": "codex.topics.ascendancy_shrines_summary",
    "detailsKey": "codex.topics.ascendancy_shrines_details",
    "badge": "Ruins & Shrines",
    "tags": [
      "ascendancy",
      "shrines",
      "relics",
      "pve raids",
      "sanctuaires"
    ]
  },
  {
    "id": "prog-resource-gathering",
    "category": "PROGRESSION",
    "titleKey": "codex.topics.resource_gathering_title",
    "summaryKey": "codex.topics.resource_gathering_summary",
    "detailsKey": "codex.topics.resource_gathering_details",
    "badge": "Mining & Survey",
    "tags": [
      "mining",
      "nodes",
      "depletion",
      "surveying",
      "récolte"
    ]
  },
  {
    "id": "prog-seasonal-events",
    "category": "PROGRESSION",
    "titleKey": "codex.topics.seasonal_events_title",
    "summaryKey": "codex.topics.seasonal_events_summary",
    "detailsKey": "codex.topics.seasonal_events_details",
    "badge": "Event Cycles",
    "tags": [
      "events",
      "blackout",
      "kaboom",
      "milestones",
      "événements"
    ],
    "deepLink": {
      "path": "/events",
      "labelKey": "codex.links.open_events"
    }
  },
  {
    "id": "prog-daily-weekly-rhythm",
    "category": "PROGRESSION",
    "titleKey": "codex.topics.daily_rhythm_title",
    "summaryKey": "codex.topics.daily_rhythm_summary",
    "detailsKey": "codex.topics.daily_rhythm_details",
    "badge": "Checklist",
    "tags": [
      "daily tasks",
      "weekly",
      "resets",
      "rhythm",
      "quotidien"
    ],
    "deepLink": {
      "path": "/daily-tasks",
      "labelKey": "codex.links.open_daily_tasks"
    }
  },
  {
    "id": "prog-cross-server-war",
    "category": "PROGRESSION",
    "titleKey": "codex.topics.cross_server_war_title",
    "summaryKey": "codex.topics.cross_server_war_summary",
    "detailsKey": "codex.topics.cross_server_war_details",
    "badge": "Migration & War",
    "tags": [
      "cross server",
      "migration",
      "season war",
      "realm laws",
      "guerre"
    ]
  }
];

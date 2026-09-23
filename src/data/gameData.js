export const categories = [
  { id: 'guides', label: 'navigation.guides' },
  { id: 'daily_tasks', label: 'navigation.daily_tasks' },
  { id: 'tier_list', label: 'navigation.champions' },
  { id: 'meta_ships', label: 'navigation.flagships' },
  { id: 'flagship_decks', label: 'navigation.flagship_decks' },
  { id: 'ground', label: 'navigation.ground_teams' },
  { id: 'events', label: 'navigation.events' },
  { id: 'builder', label: 'navigation.builder' },
  { id: 'gift_codes', label: 'navigation.gift_codes' },
];

export const tips = [
  // Beacon Fest Breakdown: Is the €1,000 Gram Skin Actually Worth It?
  {
    id: 'beacon-fest-guide',
    category: 'events',
    title: 'tips.beacon_fest_title',
    content: 'tips.beacon_fest_desc',
    highlight: true,
    hasDetails: true,
    isNew: true,
    publishDate: '2026-08-28T08:00:00Z',
    sections: [
      {
        callout: {
          title: 'tips.beacon_fest_briefing_title',
          text: 'tips.beacon_fest_briefing_txt'
        }
      },
      {
        header: 'tips.beacon_fest_sec1_hdr',
        text: 'tips.beacon_fest_sec1_txt',
        milestones: [
          {
            badge: 'tips.beacon_fest_loop1_badge',
            badgeColor: 'teal',
            title: 'tips.beacon_fest_loop1_title',
            bullets: [
              'tips.beacon_fest_loop1_b1',
              'tips.beacon_fest_loop1_b2'
            ]
          },
          {
            badge: 'tips.beacon_fest_loop2_badge',
            badgeColor: 'purple',
            title: 'tips.beacon_fest_loop2_title',
            bullets: [
              'tips.beacon_fest_loop2_b1',
              'tips.beacon_fest_loop2_b2'
            ]
          },
          {
            badge: 'tips.beacon_fest_loop3_badge',
            badgeColor: 'green',
            title: 'tips.beacon_fest_loop3_title',
            bullets: [
              'tips.beacon_fest_loop3_b1',
              'tips.beacon_fest_loop3_b2'
            ]
          },
          {
            badge: 'tips.beacon_fest_loop4_badge',
            badgeColor: 'teal',
            title: 'tips.beacon_fest_loop4_title',
            bullets: [
              'tips.beacon_fest_loop4_b1',
              'tips.beacon_fest_loop4_b2'
            ]
          }
        ]
      },
      {
        header: 'tips.beacon_fest_sec2_hdr',
        text: 'tips.beacon_fest_sec2_txt',
        grid: {
          headers: [
            'tips.beacon_fest_tbl1_c1',
            'tips.beacon_fest_tbl1_c2',
            'tips.beacon_fest_tbl1_c3'
          ],
          rows: [
            ['100 pulls', '~1.00%', 'tips.beacon_fest_tbl1_r1'],
            ['500 pulls', '~4.88%', 'tips.beacon_fest_tbl1_r2'],
            ['1,000 pulls', '~9.52%', 'tips.beacon_fest_tbl1_r3'],
            ['6,931 pulls', '50.00%', 'tips.beacon_fest_tbl1_r4'],
            ['23,025 pulls', '90.00%', 'tips.beacon_fest_tbl1_r5'],
            ['46,050 pulls', '99.00%', 'tips.beacon_fest_tbl1_r6']
          ]
        },
        note: 'tips.beacon_fest_sec2_note'
      },
      {
        header: 'tips.beacon_fest_sec3_hdr',
        text: 'tips.beacon_fest_sec3_txt',
        milestones: [
          {
            badge: 'tips.beacon_fest_cost1_badge',
            badgeColor: 'teal',
            title: 'tips.beacon_fest_cost1_title',
            bullets: [
              'tips.beacon_fest_cost1_b1',
              'tips.beacon_fest_cost1_b2'
            ]
          },
          {
            badge: 'tips.beacon_fest_cost2_badge',
            badgeColor: 'purple',
            title: 'tips.beacon_fest_cost2_title',
            bullets: [
              'tips.beacon_fest_cost2_b1',
              'tips.beacon_fest_cost2_b2'
            ]
          },
          {
            badge: 'tips.beacon_fest_cost3_badge',
            badgeColor: 'green',
            title: 'tips.beacon_fest_cost3_title',
            bullets: [
              'tips.beacon_fest_cost3_b1',
              'tips.beacon_fest_cost3_b2'
            ]
          }
        ]
      },
      {
        header: 'tips.beacon_fest_sec4_hdr',
        features: [
          {
            title: 'tips.beacon_fest_verdict_f2p_title',
            desc: 'tips.beacon_fest_verdict_f2p_desc'
          },
          {
            title: 'tips.beacon_fest_verdict_mid_title',
            desc: 'tips.beacon_fest_verdict_mid_desc'
          },
          {
            title: 'tips.beacon_fest_verdict_whale_title',
            desc: 'tips.beacon_fest_verdict_whale_desc'
          }
        ],
        note: 'tips.beacon_fest_final_note'
      }
    ]
  },
  // Economy & Recycling Optimization Guide
  {
    id: 'economy-recycling-guide',
    category: 'economy',
    title: 'tips.recycling_guide_title',
    content: 'tips.recycling_guide_desc',
    highlight: true,
    hasDetails: true,
    isNew: true,
    publishDate: '2026-08-24T14:40:00Z',
    sections: [
      {
        callout: {
          title: 'tips.recycling_briefing_title',
          text: 'tips.recycling_briefing_txt'
        }
      },
      {
        header: 'tips.recycling_sec1_hdr',
        text: 'tips.recycling_sec1_txt',
        image: '/images/recycl_shop.png',
        imageMaxWidth: '650px',
        milestones: [
          {
            badge: 'tips.recycling_unlock_badge',
            badgeColor: 'teal',
            title: 'tips.recycling_unlock_title',
            bullets: [
              'tips.recycling_unlock_b1',
              'tips.recycling_unlock_b2'
            ]
          },
          {
            badge: 'tips.recycling_currency_badge',
            badgeColor: 'purple',
            title: 'tips.recycling_currency_title',
            bullets: [
              'tips.recycling_currency_b1',
              'tips.recycling_currency_b2'
            ]
          }
        ]
      },
      {
        header: 'tips.recycling_sec2_hdr',
        facilityHeaders: [
          'tips.recycling_conv_tbl_c1',
          'tips.recycling_conv_tbl_c2',
          'tips.recycling_conv_tbl_c3'
        ],
        facilities: [
          {
            name: 'tips.recycling_item1_name',
            role: 'tips.recycling_item1_source',
            roleType: 'core',
            desc: 'tips.recycling_item1_desc'
          },
          {
            name: 'tips.recycling_item2_name',
            role: 'tips.recycling_item2_source',
            roleType: 'producer',
            desc: 'tips.recycling_item2_desc'
          },
          {
            name: 'tips.recycling_item3_name',
            role: 'tips.recycling_item3_source',
            roleType: 'fleet',
            desc: 'tips.recycling_item3_desc'
          }
        ]
      },
      {
        header: 'tips.recycling_sec3_hdr',
        text: 'tips.recycling_sec3_txt',
        milestones: [
          {
            badge: 'tips.recycling_shop_rules_badge',
            badgeColor: 'teal',
            title: 'tips.recycling_shop_rules_title',
            bullets: [
              'tips.recycling_shop_rules_b1',
              'tips.recycling_shop_rules_b2',
              'tips.recycling_shop_rules_b3',
              'tips.recycling_shop_rules_b4'
            ]
          },
          {
            badge: 'tips.recycling_app_currency_badge',
            badgeColor: 'purple',
            title: 'tips.recycling_app_currency_title',
            bullets: [
              'tips.recycling_app_currency_b1',
              'tips.recycling_app_currency_b2',
              'tips.recycling_app_currency_b3'
            ]
          }
        ]
      },
      {
        header: 'tips.recycling_sec4_hdr',
        grid: {
          headers: [
            'tips.recycling_cosmetic_tbl_c1',
            'tips.recycling_cosmetic_tbl_c2',
            'tips.recycling_cosmetic_tbl_c3'
          ],
          rows: [
            ['Flagship Skins', 'Opportunity Dawnbringer, Demerzel Chasing the Light', 'Custom visual models; high aesthetic value and status display.'],
            ['Kill Effects', 'Emerald Tempest, Blossom Burst, Last-Minute Goal', 'Permanent account unlock; grants passive +2% INT to all fleets.'],
            ['Avatar Frames', "Destiny's Promise, Warm Snowy Realm, Lucky Sprout", 'Permanent account unlock; select frames grant passive +1% Defense to all fleets.'],
            ['Chat Bubbles & Name Tags', 'Snow Wish Whispers, Springtime Limited, Starlight Voyage', 'Permanent account styling in chat channels and player profiles.']
          ]
        }
      },
      {
        header: 'tips.recycling_sec5_hdr',
        workflow: [
          {
            step: 1,
            title: 'tips.recycling_step1_title',
            desc: 'tips.recycling_step1_desc'
          },
          {
            step: 2,
            title: 'tips.recycling_step2_title',
            desc: 'tips.recycling_step2_desc'
          },
          {
            step: 3,
            title: 'tips.recycling_step3_title',
            desc: 'tips.recycling_step3_desc'
          },
          {
            step: 4,
            title: 'tips.recycling_step4_title',
            desc: 'tips.recycling_step4_desc'
          }
        ]
      }
    ]
  },
  // Aromabloom Trade War Strategic Manual
  {
    id: 'aromabloom-trade-war',
    category: 'combat',
    title: 'tips.aromabloom_title',
    content: 'tips.aromabloom_desc',
    highlight: true,
    hasDetails: true,
    isNew: true,
    publishDate: '2026-08-24T14:30:00Z',
    sections: [
      {
        callout: {
          title: 'tips.aromabloom_briefing_title',
          text: 'tips.aromabloom_briefing_txt'
        }
      },
      {
        header: 'tips.aromabloom_sec1_hdr',
        image: '/images/aromabloom_tradewar.jpg',
        imageMaxWidth: '650px',
        milestones: [
          {
            badge: 'tips.aromabloom_req_badge',
            badgeColor: 'teal',
            title: 'tips.aromabloom_req_title',
            bullets: [
              'tips.aromabloom_req_b1',
              'tips.aromabloom_req_b2',
              'tips.aromabloom_req_b3'
            ]
          },
          {
            badge: 'tips.aromabloom_flow_badge',
            badgeColor: 'purple',
            title: 'tips.aromabloom_flow_title',
            bullets: [
              'tips.aromabloom_flow_b1',
              'tips.aromabloom_flow_b2',
              'tips.aromabloom_flow_b3'
            ]
          }
        ]
      },
      {
        header: 'tips.aromabloom_sec2_hdr',
        text: 'tips.aromabloom_sec2_txt',
        facilityHeaders: [
          'tips.aromabloom_tbl_enemy_col1',
          'tips.aromabloom_tbl_enemy_col2',
          'tips.aromabloom_tbl_enemy_col3'
        ],
        facilities: [
          {
            name: 'tips.aromabloom_enemy1_name',
            role: 'tips.aromabloom_enemy1_role',
            roleType: 'critical',
            desc: 'tips.aromabloom_enemy1_desc'
          },
          {
            name: 'tips.aromabloom_enemy2_name',
            role: 'tips.aromabloom_enemy2_role',
            roleType: 'core',
            desc: 'tips.aromabloom_enemy2_desc'
          },
          {
            name: 'tips.aromabloom_enemy3_name',
            role: 'tips.aromabloom_enemy3_role',
            roleType: 'fleet',
            desc: 'tips.aromabloom_enemy3_desc'
          },
          {
            name: 'tips.aromabloom_enemy4_name',
            role: 'tips.aromabloom_enemy4_role',
            roleType: 'producer',
            desc: 'tips.aromabloom_enemy4_desc'
          }
        ]
      },
      {
        header: 'tips.aromabloom_sec3_hdr',
        text: 'tips.aromabloom_sec3_txt',
        grid: {
          headers: [
            'tips.aromabloom_tbl_c1',
            'tips.aromabloom_tbl_c2',
            'tips.aromabloom_tbl_c3'
          ],
          rows: [
            ['SS Rating', '100% or higher', 'Flawless Defense'],
            ['S Rating', '80% – 99%', 'Mastery'],
            ['A Rating', '50% – 79%', 'Solid Completion'],
            ['B Rating', '1% – 49%', 'Partial Loss'],
            ['C Rating', '0% Integrity', 'Failed Defense']
          ]
        },
        milestones: [
          {
            badge: 'tips.aromabloom_settle_badge',
            badgeColor: 'purple',
            title: 'tips.aromabloom_settle_title',
            bullets: [
              'tips.aromabloom_settle_b1',
              'tips.aromabloom_settle_b2',
              'tips.aromabloom_settle_b3'
            ]
          }
        ]
      },
      {
        header: 'tips.aromabloom_sec4_hdr',
        workflow: [
          {
            step: 1,
            title: 'tips.aromabloom_step1_title',
            desc: 'tips.aromabloom_step1_desc'
          },
          {
            step: 2,
            title: 'tips.aromabloom_step2_title',
            desc: 'tips.aromabloom_step2_desc'
          },
          {
            step: 3,
            title: 'tips.aromabloom_step3_title',
            desc: 'tips.aromabloom_step3_desc'
          },
          {
            step: 4,
            title: 'tips.aromabloom_step4_title',
            desc: 'tips.aromabloom_step4_desc'
          },
          {
            step: 5,
            title: 'tips.aromabloom_step5_title',
            desc: 'tips.aromabloom_step5_desc'
          }
        ]
      }
    ]
  },
  // Season 2 & Strategic Exploration
  {
    id: 'season2-siwenna-guide',
    category: 'gameplay',
    title: 'tips.season2_siwenna_guide_title',
    content: 'tips.season2_siwenna_guide_desc',
    highlight: true,
    hasDetails: true,
    isNew: true,
    publishDate: '2026-08-24T14:00:00Z',
    sections: [
      {
        callout: {
          title: 'tips.season2_briefing_title',
          text: 'tips.season2_briefing_txt'
        }
      },
      {
        header: 'tips.season2_sec1_hdr',
        text: 'tips.season2_sec1_txt',
        image: '/images/S2_complete_map.webp',
        imageMaxWidth: '800px',
        disclaimer: 'tips.season2_reveal_map_credit',
        milestones: [
          {
            badge: 'tips.season2_border_badge',
            badgeColor: 'teal',
            title: 'tips.season2_border_title',
            subtitle: 'tips.season2_border_desc',
            bullets: [
              'tips.season2_border_b1',
              'tips.season2_border_b2'
            ]
          },
          {
            badge: 'tips.season2_core_badge',
            badgeColor: 'purple',
            title: 'tips.season2_core_title',
            subtitle: 'tips.season2_core_desc',
            bullets: [
              'tips.season2_core_b1',
              'tips.season2_core_b2'
            ]
          }
        ]
      },
      {
        header: 'tips.season2_sec2_hdr',
        text: 'tips.season2_sec2_txt',
        milestones: [
          {
            badge: 'tips.season2_combat_penalties_badge',
            badgeColor: 'purple',
            title: 'tips.season2_combat_penalties_title',
            subtitle: 'tips.season2_combat_penalties_desc',
            bullets: [
              'tips.season2_combat_penalties_b1',
              'tips.season2_combat_penalties_b2'
            ]
          },
          {
            badge: 'tips.season2_calc_rules_badge',
            badgeColor: 'teal',
            title: 'tips.season2_calc_rules_title',
            subtitle: 'tips.season2_calc_rules_desc',
            bullets: [
              'tips.season2_calc_rules_b1',
              'tips.season2_calc_rules_b2'
            ]
          }
        ]
      },
      {
        header: 'tips.season2_sec3_hdr',
        facilities: [
          {
            name: 'tips.season2_res1_name',
            role: 'tips.season2_res1_role',
            roleType: 'producer',
            desc: 'tips.season2_res1_desc'
          },
          {
            name: 'tips.season2_res2_name',
            role: 'tips.season2_res2_role',
            roleType: 'producer',
            desc: 'tips.season2_res2_desc'
          },
          {
            name: 'tips.season2_res3_name',
            role: 'tips.season2_res3_role',
            roleType: 'core',
            desc: 'tips.season2_res3_desc'
          },
          {
            name: 'tips.season2_res4_name',
            role: 'tips.season2_res4_role',
            roleType: 'fleet',
            desc: 'tips.season2_res4_desc'
          },
          {
            name: 'tips.season2_res5_name',
            role: 'tips.season2_res5_role',
            roleType: 'fleet',
            desc: 'tips.season2_res5_desc'
          }
        ],
        images: [
          '/images/S2_electromagnectic_shield_tower.webp',
          '/images/S2_ore_refinery.webp'
        ]
      },
      {
        header: 'tips.season2_sec4_hdr',
        milestones: [
          {
            badge: 'tips.season2_trans_badge',
            badgeColor: 'teal',
            title: 'tips.season2_trans_title',
            bullets: [
              'tips.season2_trans_b1',
              'tips.season2_trans_b2',
              'tips.season2_trans_b3',
              'tips.season2_trans_b4'
            ]
          },
          {
            badge: 'tips.season2_settle_badge',
            badgeColor: 'purple',
            title: 'tips.season2_settle_title',
            bullets: [
              'tips.season2_settle_b1',
              'tips.season2_settle_b2',
              'tips.season2_settle_b3'
            ]
          }
        ]
      },
      {
        header: 'tips.season2_sec5_hdr',
        workflow: [
          { step: 1, title: 'tips.season2_step1_title', desc: 'tips.season2_step1_desc' },
          { step: 2, title: 'tips.season2_step2_title', desc: 'tips.season2_step2_desc' },
          { step: 3, title: 'tips.season2_step3_title', desc: 'tips.season2_step3_desc' },
          { step: 4, title: 'tips.season2_step4_title', desc: 'tips.season2_step4_desc' },
          { step: 5, title: 'tips.season2_step5_title', desc: 'tips.season2_step5_desc' }
        ]
      }
    ]
  },
  // Progression & Economy
  {
    id: 'fusion-seed-guide',
    category: 'economy',
    title: 'tips.fusion_seed_guide_title',
    content: 'tips.fusion_seed_guide_desc',
    highlight: true,
    hasDetails: true,
    isNew: true,
    publishDate: '2026-08-24T12:00:00Z',
    sections: [
      {
        callout: {
          title: 'tips.fusion_seed_overview_title',
          text: 'tips.fusion_seed_overview_txt'
        }
      },
      {
        header: 'tips.fusion_seed_sec1_hdr',
        text: 'tips.fusion_seed_sec1_txt',
        image: '/images/fusion_seed.jpg',
        imageMaxWidth: '650px',
        features: [
          { title: 'tips.fusion_seed_feat1_title', desc: 'tips.fusion_seed_feat1_desc' },
          { title: 'tips.fusion_seed_feat2_title', desc: 'tips.fusion_seed_feat2_desc' }
        ]
      },
      {
        header: 'tips.fusion_seed_sec2_hdr',
        text: 'tips.fusion_seed_sec2_txt',
        researchTrees: [
          {
            badge: 'tips.fusion_seed_tree1_badge',
            badgeColor: 'teal',
            title: 'tips.fusion_seed_tree1_title',
            requirement: 'tips.fusion_seed_tree1_req',
            bullets: [
              'tips.fusion_seed_tree1_b1',
              'tips.fusion_seed_tree1_b2',
              'tips.fusion_seed_tree1_b3',
              'tips.fusion_seed_tree1_b4'
            ]
          },
          {
            badge: 'tips.fusion_seed_tree2_badge',
            badgeColor: 'purple',
            title: 'tips.fusion_seed_tree2_title',
            requirement: 'tips.fusion_seed_tree2_req',
            bullets: [
              'tips.fusion_seed_tree2_b1',
              'tips.fusion_seed_tree2_b2',
              'tips.fusion_seed_tree2_b3'
            ]
          }
        ]
      },
      {
        header: 'tips.fusion_seed_sec3_hdr',
        facilities: [
          {
            name: 'tips.fusion_seed_bldg1_name',
            role: 'tips.fusion_seed_bldg1_role',
            roleType: 'producer',
            desc: 'tips.fusion_seed_bldg1_desc'
          },
          {
            name: 'tips.fusion_seed_bldg2_name',
            role: 'tips.fusion_seed_bldg2_role',
            roleType: 'core',
            desc: 'tips.fusion_seed_bldg2_desc'
          },
          {
            name: 'tips.fusion_seed_bldg3_name',
            role: 'tips.fusion_seed_bldg3_role',
            roleType: 'fleet',
            desc: 'tips.fusion_seed_bldg3_desc'
          },
          {
            name: 'tips.fusion_seed_bldg4_name',
            role: 'tips.fusion_seed_bldg4_role',
            roleType: 'fleet',
            desc: 'tips.fusion_seed_bldg4_desc'
          },
          {
            name: 'tips.fusion_seed_bldg5_name',
            role: 'tips.fusion_seed_bldg5_role',
            roleType: 'fleet',
            desc: 'tips.fusion_seed_bldg5_desc'
          }
        ]
      },
      {
        header: 'tips.fusion_seed_sec4_hdr',
        milestones: [
          {
            badge: 'tips.fusion_seed_cap1_badge',
            badgeColor: 'green',
            title: 'tips.fusion_seed_cap1_title',
            subtitle: 'tips.fusion_seed_cap1_sub',
            bullets: [
              'tips.fusion_seed_cap1_b1',
              'tips.fusion_seed_cap1_b2'
            ]
          },
          {
            badge: 'tips.fusion_seed_cap2_badge',
            badgeColor: 'purple',
            title: 'tips.fusion_seed_cap2_title',
            subtitle: 'tips.fusion_seed_cap2_sub',
            bullets: [
              'tips.fusion_seed_cap2_b1',
              'tips.fusion_seed_cap2_b2',
              'tips.fusion_seed_cap2_b3'
            ]
          }
        ]
      },
      {
        header: 'tips.fusion_seed_sec5_hdr',
        workflow: [
          { step: 1, title: 'tips.fusion_seed_step1_title', desc: 'tips.fusion_seed_step1_desc' },
          { step: 2, title: 'tips.fusion_seed_step2_title', desc: 'tips.fusion_seed_step2_desc' },
          { step: 3, title: 'tips.fusion_seed_step3_title', desc: 'tips.fusion_seed_step3_desc' },
          { step: 4, title: 'tips.fusion_seed_step4_title', desc: 'tips.fusion_seed_step4_desc' },
          { step: 5, title: 'tips.fusion_seed_step5_title', desc: 'tips.fusion_seed_step5_desc' }
        ]
      }
    ]
  },
  // Combat
  {
    id: 'fleet-power', // New detailed guide
    category: 'combat',
    title: 'tips.fleet_power_title',
    content: 'tips.fleet_power_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-05-10T12:00:00Z',
    sections: [
      {
        text: 'tips.fleet_power_intro'
      },
      {
        header: 'tips.fleet_power_energy_types_hdr',
        text: 'tips.fleet_power_energy_types_txt'
      },
      {
        image: '/images/2.webp'
      },
      {
        header: 'tips.fleet_power_beam_hdr',
        text: 'tips.fleet_power_beam_txt'
      },
      {
        header: 'tips.fleet_power_kinetic_hdr',
        text: 'tips.fleet_power_kinetic_txt'
      },
      {
        header: 'tips.fleet_power_ionic_hdr',
        text: 'tips.fleet_power_ionic_txt',
        note: 'tips.fleet_power_ionic_tip'
      },
      {
        header: 'tips.fleet_power_synergy_hdr',
        text: 'tips.fleet_power_synergy_txt'
      },
      {
        grid: {
          headers: ['tips.fleet_power_synergy_tbl_col1', 'tips.fleet_power_synergy_tbl_col2'],
          rows: [
            ['tips.fleet_power_synergy_tbl_r1_c1', 'tips.fleet_power_synergy_tbl_r1_c2'],
            ['tips.fleet_power_synergy_tbl_r2_c1', 'tips.fleet_power_synergy_tbl_r2_c2']
          ]
        }
      },
      {
        header: 'tips.fleet_power_stats_hdr',
        text: 'tips.fleet_power_stats_txt',
        note: 'tips.fleet_power_stats_tip'
      },
      {
        header: 'tips.fleet_power_flagship_hdr',
        text: 'tips.fleet_power_flagship_txt'
      },
      {
        header: 'tips.fleet_power_core_hdr',
        text: 'tips.fleet_power_core_txt'
      },
      {
        image: '/images/3.webp'
      },
      {
        header: 'tips.fleet_power_components_hdr',
        text: 'tips.fleet_power_components_txt'
      },
      {
        image: '/images/4.webp',
        note: 'tips.fleet_power_components_tip'
      },
      {
        header: 'tips.fleet_power_formation_hdr',
        text: 'tips.fleet_power_formation_txt'
      },
      {
        image: '/images/5.webp',
        note: 'tips.fleet_power_formation_tip'
      },
      {
        header: 'tips.fleet_power_final_hdr',
        text: 'tips.fleet_power_final_txt'
      }
    ]
  },

  // Economy
  {
    id: 't7-economy',
    category: 'economy',
    title: 'tips.t7_title',
    content: 'tips.t7_content',
    highlight: false,
    publishDate: '2026-04-01T00:00:00Z'
  },
  {
    id: 't8-economy',
    category: 'economy',
    title: 'tips.t8_title',
    content: 'tips.t8_content',
    highlight: true,
    publishDate: '2026-04-05T00:00:00Z'
  },

  // Guild
  {
    id: 'port-occupation',
    category: 'gameplay',
    title: 'tips.port_occ_title',
    content: 'tips.port_occ_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-05-15T12:00:00Z',
    sections: [
      {
        text: 'tips.port_occ_intro'
      },
      {
        header: 'tips.port_occ_declaring_hdr',
        text: 'tips.port_occ_declaring_txt'
      },
      {
        header: 'tips.port_occ_battle_hdr',
        text: 'tips.port_occ_battle_txt'
      },
      {
        header: 'tips.port_occ_rewards_hdr',
        text: 'tips.port_occ_rewards_txt'
      },
      {
        header: 'tips.port_occ_home_port_hdr',
        grid: {
          headers: ['tips.port_occ_home_port_tbl_c1', 'tips.port_occ_home_port_tbl_c2', 'tips.port_occ_home_port_tbl_c3', 'tips.port_occ_home_port_tbl_c4'],
          rows: [
            ['L1', '10', '0.02', 'L1'],
            ['L2', '16', '0.03', 'L2'],
            ['L3', '20', '0.03', 'L3'],
            ['L4', '26', '0.04', 'L4'],
            ['L5', '30', '0.05', 'L5'],
            ['L6', '36', '0.05', 'L6'],
            ['L7', '40', '0.06', 'L7'],
            ['L8', '40', '0.07', 'L8'],
            ['L9', '40', '0.08', 'L9']
          ]
        },
        note: 'tips.port_occ_home_port_claim'
      },
      {
        header: 'tips.port_occ_star_port_hdr',
        text: 'tips.port_occ_star_port_txt',
        grid: {
          headers: ['tips.port_occ_star_port_tbl_c1', 'tips.port_occ_star_port_tbl_c2', 'tips.port_occ_star_port_tbl_c3', 'tips.port_occ_star_port_tbl_c4'],
          rows: [
            ['L1', '2%', '0%', '0%'],
            ['L2', '0%', '3%', '0%'],
            ['L3', '0%', '0%', '4%'],
            ['L4', '5%', '0%', '0%'],
            ['L5', '0%', '5%', '0%'],
            ['L6', '0%', '0%', '7%'],
            ['L7', '7%', '0%', '7%'],
            ['L8', '0%', '7%', '7%'],
            ['L9', '10%', '10%', '0%']
          ]
        }
      },
      {
        header: 'tips.port_occ_losing_hdr',
        text: 'tips.port_occ_losing_txt'
      },
      {
        header: 'tips.port_occ_strategy_hdr',
        text: 'tips.port_occ_strategy_txt'
      },
      {
        header: 'tips.port_occ_final_hdr',
        text: 'tips.port_occ_final_txt',
        note: 'tips.port_occ_credit'
      }
    ]
  },
  {
    id: 'home-port',
    category: 'gameplay',
    title: 'tips.home_port_title',
    content: 'tips.home_port_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-05-20T12:00:00Z',
    sections: [
      {
        text: 'tips.home_port_intro'
      },
      {
        header: 'tips.home_port_purpose_hdr',
        text: 'tips.home_port_purpose_txt'
      },
      {
        header: 'tips.home_port_settlement_hdr',
        text: 'tips.home_port_settlement_txt',
        note: 'tips.home_port_settlement_note'
      },
      {
        header: 'tips.home_port_neutral_hdr',
        text: 'tips.home_port_neutral_txt'
      },
      {
        header: 'tips.home_port_nonneutral_hdr',
        text: 'tips.home_port_nonneutral_txt',
        note: 'tips.home_port_nonneutral_tip'
      },
      {
        header: 'tips.home_port_starport_hdr',
        text: 'tips.home_port_starport_txt'
      },
      {
        header: 'tips.home_port_buffs_hdr',
        text: 'tips.home_port_buffs_txt'
      },
      {
        header: 'tips.home_port_final_hdr',
        text: 'tips.home_port_final_txt',
        note: 'tips.home_port_credit'
      }
    ]
  },
  {
    id: 'vip-program',
    category: 'vip',
    title: 'tips.vip_program_title',
    content: 'tips.vip_program_desc',
    highlight: true,
    hasDetails: true,
    isExclusive: true,
    publishDate: '2026-06-06T14:39:00Z',
    sections: [
      {
        text: 'tips.vip_program_intro'
      },
      {
        header: 'tips.vip_program_what_is_hdr',
        text: 'tips.vip_program_what_is_txt'
      },
      {
        header: 'tips.vip_program_how_chosen_hdr',
        text: 'tips.vip_program_how_chosen_intro',
        methods: [
          { title: 'tips.vip_program_factor1_title', desc: 'tips.vip_program_factor1_desc', icon: 'Calendar' },
          { title: 'tips.vip_program_factor2_title', desc: 'tips.vip_program_factor2_desc', icon: 'Trophy' },
          { title: 'tips.vip_program_factor3_title', desc: 'tips.vip_program_factor3_desc', icon: 'Heart' },
          { title: 'tips.vip_program_factor4_title', desc: 'tips.vip_program_factor4_desc', icon: 'Coins' }
        ]
      },
      {
        header: 'tips.vip_program_perks_hdr',
        text: 'tips.vip_program_perks_intro',
        methods: [
          { title: 'tips.vip_program_perk1_title', desc: 'tips.vip_program_perk1_desc', icon: 'Gift' },
          { title: 'tips.vip_program_perk2_title', desc: 'tips.vip_program_perk2_desc', icon: 'Star' },
          { title: 'tips.vip_program_perk3_title', desc: 'tips.vip_program_perk3_desc', icon: 'Sparkles' },
          { title: 'tips.vip_program_perk4_title', desc: 'tips.vip_program_perk4_desc', icon: 'MessageSquare' },
          { title: 'tips.vip_program_perk5_title', desc: 'tips.vip_program_perk5_desc', icon: 'Crown' }
        ]
      },
      {
        header: 'tips.vip_program_takeaway_hdr',
        text: 'tips.vip_program_takeaway_txt'
      }
    ]
  },
  {
    id: 'editorial-the-great-recycling',
    category: 'news',
    title: 'tips.editorial_recycling_title',
    content: 'tips.editorial_recycling_desc',
    highlight: true,
    hasDetails: true,
    isNew: true,
    publishDate: '2026-09-04T11:00:00Z',
    credit: 'tips.editorial_recycling_author',
    sections: [
      {
        text: 'tips.editorial_recycling_intro'
      },
      {
        header: 'tips.editorial_recycling_sec1_title',
        text: 'tips.editorial_recycling_sec1_text',
        methods: [
          { title: 'tips.editorial_recycling_sec1_card1_title', desc: 'tips.editorial_recycling_sec1_card1_desc', icon: 'Calendar' },
          { title: 'tips.editorial_recycling_sec1_card2_title', desc: 'tips.editorial_recycling_sec1_card2_desc', icon: 'CheckCircle' },
          { title: 'tips.editorial_recycling_sec1_card3_title', desc: 'tips.editorial_recycling_sec1_card3_desc', icon: 'Sparkles' },
          { title: 'tips.editorial_recycling_sec1_card4_title', desc: 'tips.editorial_recycling_sec1_card4_desc', icon: 'Coins' }
        ],
        note: 'tips.editorial_recycling_sec1_outro'
      },
      {
        header: 'tips.editorial_recycling_sec2_title',
        text: 'tips.editorial_recycling_sec2_text'
      },
      {
        header: 'tips.editorial_recycling_sec3_title',
        text: 'tips.editorial_recycling_sec3_text',
        methods: [
          { title: 'tips.editorial_recycling_sec3_card1_title', desc: 'tips.editorial_recycling_sec3_card1_desc', icon: 'AlertTriangle' },
          { title: 'tips.editorial_recycling_sec3_card2_title', desc: 'tips.editorial_recycling_sec3_card2_desc', icon: 'Swords' },
          { title: 'tips.editorial_recycling_sec3_card3_title', desc: 'tips.editorial_recycling_sec3_card3_desc', icon: 'Gift' },
          { title: 'tips.editorial_recycling_sec3_card4_title', desc: 'tips.editorial_recycling_sec3_card4_desc', icon: 'Shield' }
        ]
      },
      {
        header: 'tips.editorial_recycling_sec4_title',
        text: 'tips.editorial_recycling_sec4_text'
      },
      {
        header: 'tips.editorial_recycling_sec5_title',
        text: 'tips.editorial_recycling_sec5_text',
        methods: [
          { title: 'tips.editorial_recycling_sec5_card1_title', desc: 'tips.editorial_recycling_sec5_card1_desc', icon: 'Sparkles' },
          { title: 'tips.editorial_recycling_sec5_card2_title', desc: 'tips.editorial_recycling_sec5_card2_desc', icon: 'Coins' },
          { title: 'tips.editorial_recycling_sec5_card3_title', desc: 'tips.editorial_recycling_sec5_card3_desc', icon: 'Crown' },
          { title: 'tips.editorial_recycling_sec5_card4_title', desc: 'tips.editorial_recycling_sec5_card4_desc', icon: 'Shield' },
          { title: 'tips.editorial_recycling_sec5_card5_title', desc: 'tips.editorial_recycling_sec5_card5_desc', icon: 'Users' }
        ],
        note: 'tips.editorial_recycling_conclusion'
      }
    ]
  },
  {
    id: 'creator-program-departure',
    category: 'news',
    title: 'announcement_modal.title',
    content: 'announcement_modal.intro_p1',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-08-21T00:00:00Z',
    sections: [
      {
        text: 'announcement_modal.intro_p1'
      },
      {
        header: 'announcement_modal.sec1_title',
        text: 'announcement_modal.sec1_p2',
        note: 'announcement_modal.sec1_p3'
      },
      {
        header: 'announcement_modal.sec2_title',
        text: 'announcement_modal.sec2_p2',
        note: 'announcement_modal.sec2_p4'
      },
      {
        header: 'announcement_modal.sec3_title',
        text: 'announcement_modal.sec3_intro',
        methods: [
          { title: 'announcement_modal.sec3_bullet1_title', desc: 'announcement_modal.sec3_bullet1_desc', icon: 'Shield' },
          { title: 'announcement_modal.sec3_bullet2_title', desc: 'announcement_modal.sec3_bullet2_desc', icon: 'FileText' },
          { title: 'announcement_modal.sec3_bullet3_title', desc: 'announcement_modal.sec3_bullet3_desc', icon: 'AlertTriangle' }
        ]
      },
      {
        header: 'announcement_modal.sec4_title',
        text: 'announcement_modal.sec4_p3',
        note: 'announcement_modal.sec4_thanks'
      }
    ]
  },
  {
    id: 'stella-exclusive-leaks',
    category: 'news',
    title: 'tips.stella_leaks_title',
    content: 'tips.stella_leaks_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-07-12T22:45:00Z',
    sections: [
      {
        text: 'tips.stella_leaks_intro',
        methods: [
          { title: 'tips.stella_leaks_weapons_title', desc: 'tips.stella_leaks_weapons_desc', icon: 'Sparkles' },
          { title: 'tips.stella_leaks_level_title', desc: 'tips.stella_leaks_level_desc', icon: 'Trophy' },
          { title: 'tips.stella_leaks_ruins_title', desc: 'tips.stella_leaks_ruins_desc', icon: 'Calendar' }
        ]
      },
      {
        text: 'tips.stella_leaks_outro'
      }
    ]
  },
  {
    id: 'season2-complete-map-reveal',
    category: 'news',
    title: 'tips.season2_reveal_title',
    content: 'tips.season2_reveal_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-07-11T23:18:15Z',
    sections: [
      {
        text: 'tips.season2_reveal_intro'
      },
      {
        header: 'tips.season2_reveal_map_hdr',
        text: 'tips.season2_reveal_map_txt',
        image: '/images/S2_complete_map.webp',
        imageMaxWidth: '800px',
        disclaimer: 'tips.season2_reveal_map_credit'
      },
      {
        header: 'tips.season2_reveal_tower_hdr',
        text: 'tips.season2_reveal_tower_txt',
        image: '/images/S2_electromagnectic_shield_tower.webp',
        imageMaxWidth: '600px'
      },
      {
        header: 'tips.season2_reveal_refinery_hdr',
        text: 'tips.season2_reveal_refinery_txt',
        image: '/images/S2_ore_refinery.webp',
        imageMaxWidth: '600px'
      }
    ]
  },
  {
    id: 'season2-new-map',
    category: 'news',
    title: 'tips.season2_map_title',
    content: 'tips.season2_map_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-06-28T08:40:00Z',
    sections: [
      {
        text: 'tips.season2_map_intro'
      },
      {
        header: 'tips.season2_map_hdr',
        text: 'tips.season2_map_txt',
        image: '/images/Siwenna_MapSeason2.webp',
        imageMaxWidth: '600px'
      },
      {
        header: 'tips.season2_mechanic_hdr',
        text: 'tips.season2_mechanic_txt',
        internalLink: {
          path: '/news/magnetic-resistance',
          text: 'tips.season2_mechanic_link_text'
        }
      },
      {
        header: 'tips.season2_buildings_hdr',
        text: 'tips.season2_buildings_txt'
      },
      {
        header: 'tips.season2_settlement_hdr',
        text: 'tips.season2_settlement_txt'
      }
    ]
  },
  {
    id: 'magnetic-resistance',
    category: 'news',
    title: 'tips.magnetic_title',
    content: 'tips.magnetic_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-06-21T18:48:00Z',
    sections: [
      {
        text: 'tips.magnetic_intro'
      },
      {
        header: 'tips.magnetic_mechanic_hdr',
        text: 'tips.magnetic_mechanic_txt'
      },
      {
        header: 'tips.magnetic_rules_hdr',
        text: 'tips.magnetic_rules_txt'
      },
      {
        header: 'tips.magnetic_increase_hdr',
        text: 'tips.magnetic_increase_txt',
        methods: [
          { title: 'tips.magnetic_method1_title', desc: 'tips.magnetic_method1_desc', icon: 'Shield' },
          { title: 'tips.magnetic_method2_title', desc: 'tips.magnetic_method2_desc', icon: 'Home' },
          { title: 'tips.magnetic_method3_title', desc: 'tips.magnetic_method3_desc', icon: 'Crown' },
          { title: 'tips.magnetic_method4_title', desc: 'tips.magnetic_method4_desc', icon: 'Users' }
        ]
      },
      {
        header: 'tips.magnetic_buildings_hdr',
        text: 'tips.magnetic_buildings_txt'
      },
      {
        header: 'tips.magnetic_combat_hdr',
        text: 'tips.magnetic_combat_txt',
        combatTypes: [
          { title: 'tips.magnetic_combat1_title', desc: 'tips.magnetic_combat1_desc', icon: 'Swords' },
          { title: 'tips.magnetic_combat2_title', desc: 'tips.magnetic_combat2_desc', icon: 'Users' }
        ]
      },
      {
        header: 'tips.magnetic_settlement_hdr',
        text: 'tips.magnetic_settlement_txt'
      }
    ]
  },
  {
    id: 'star-of-the-guild',
    category: 'news',
    title: 'tips.star_of_guild_title',
    content: 'tips.star_of_guild_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-06-21T18:58:00Z',
    sections: [
      {
        text: 'tips.star_of_guild_intro'
      },
      {
        image: '/images/SOTG_1.webp',
        imageMaxWidth: '320px'
      },
      {
        header: 'tips.star_of_guild_qualify_hdr',
        text: 'tips.star_of_guild_qualify_txt'
      },
      {
        header: 'tips.star_of_guild_rewards_hdr',
        text: 'tips.star_of_guild_rewards_txt'
      },
      {
        header: 'tips.star_of_guild_leader_hdr',
        text: 'tips.star_of_guild_leader_txt'
      }
    ]
  },
  {
    id: 'migration',
    category: 'news',
    title: 'tips.migration_title',
    content: 'tips.migration_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-06-23T08:00:00Z',
    sections: [
      {
        text: 'tips.migration_intro'
      },
      {
        header: 'tips.migration_status_hdr',
        text: 'tips.migration_status_txt',
        serverGroups: [
          '1049–1056',
          '1057–1064',
          '1065–1072',
          '1073–1080',
          '1081–1088'
        ]
      },
      {
        header: 'tips.migration_how_works_hdr',
        text: 'tips.migration_how_works_txt',
        quotas: [
          {
            tierName: 'tips.migration_tier_high_title',
            tierDesc: 'tips.migration_tier_high_desc',
            quotaDetails: [
              { label: 'tips.quota_ultra', range: '> 110M', value: 1, color: '#ff5b5b' },
              { label: 'tips.quota_high', range: '90M - 110M', value: 3, color: '#d4af37' },
              { label: 'tips.quota_mid', range: '43M - 90M', value: 30, color: '#4cd9c0' },
              { label: 'tips.quota_low', range: '< 43M', value: 40, color: '#888888' }
            ]
          },
          {
            tierName: 'tips.migration_tier_mid_title',
            tierDesc: 'tips.migration_tier_mid_desc',
            quotaDetails: [
              { label: 'tips.quota_ultra', range: '> 110M', value: 2, color: '#ff5b5b' },
              { label: 'tips.quota_high', range: '90M - 110M', value: 5, color: '#d4af37' },
              { label: 'tips.quota_mid', range: '43M - 90M', value: 40, color: '#4cd9c0' },
              { label: 'tips.quota_low', range: '< 43M', value: 60, color: '#888888' }
            ]
          },
          {
            tierName: 'tips.migration_tier_low_title',
            tierDesc: 'tips.migration_tier_low_desc',
            quotaDetails: [
              { label: 'tips.quota_ultra', range: '> 110M', value: 3, color: '#ff5b5b' },
              { label: 'tips.quota_high', range: '90M - 110M', value: 8, color: '#d4af37' },
              { label: 'tips.quota_mid', range: '43M - 90M', value: 60, color: '#4cd9c0' },
              { label: 'tips.quota_low', range: '< 43M', value: 80, color: '#888888' }
            ]
          }
        ]
      },
      {
        header: 'tips.migration_reqs_hdr',
        methods: [
          { title: 'tips.migration_req_cost_title', desc: 'tips.migration_req_cost_desc', icon: 'Coins' },
          { title: 'tips.migration_req_dest_title', desc: 'tips.migration_req_dest_desc', icon: 'Home' },
          { title: 'tips.migration_req_confirm_title', desc: 'tips.migration_req_confirm_desc', icon: 'Calendar' },
          { title: 'tips.migration_req_prince_title', desc: 'tips.migration_req_prince_desc', icon: 'Crown' },
          { title: 'tips.migration_req_base_title', desc: 'tips.migration_req_base_desc', icon: 'Shield' }
        ]
      },
      {
        header: 'tips.migration_effects_hdr',
        effects: {
          reset: [
            'tips.migration_effect_reset1',
            'tips.migration_effect_reset2',
            'tips.migration_effect_reset3',
            'tips.migration_effect_reset4'
          ],
          preserved: [
            'tips.migration_effect_preserve1',
            'tips.migration_effect_preserve2',
            'tips.migration_effect_preserve3'
          ]
        }
      },
      {
        header: 'tips.migration_stages_hdr',
        text: 'tips.migration_stages_txt',
        stages: [
          { number: 1, name: 'tips.migration_stage1_title', desc: 'tips.migration_stage1_desc' },
          { number: 2, name: 'tips.migration_stage2_title', desc: 'tips.migration_stage2_desc' },
          { number: 3, name: 'tips.migration_stage3_title', desc: 'tips.migration_stage3_desc' },
          { number: 4, name: 'tips.migration_stage4_title', desc: 'tips.migration_stage4_desc' }
        ]
      },
      {
        cta: {
          title: 'tips.migration_cta_title',
          desc: 'tips.migration_cta_desc',
          buttonText: 'tips.migration_cta_btn',
          url: 'https://moveto1061.com/'
        }
      }
    ]
  },
  {
    id: 'combat-math',
    credit: 'tips.credit_snakebite',
    category: 'combat',
    title: 'tips.combat_math_title',
    content: 'tips.combat_math_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-06-07T07:00:00Z',
    sections: [
      {
        header: 'tips.combat_math_timeline_hdr',
        text: 'tips.combat_math_timeline_txt'
      },
      {
        header: 'tips.combat_math_stats_hdr',
        text: 'tips.combat_math_stats_txt'
      },
      {
        header: 'tips.combat_math_cp_dr_hdr',
        text: 'tips.combat_math_cp_dr_txt'
      }
    ]
  },
  {
    id: 'gungnir-guide',
    credit: 'tips.credit_snakebite',
    category: 'combat',
    title: 'tips.gungnir_guide_title',
    content: 'tips.gungnir_guide_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-06-07T07:10:00Z',
    sections: [
      {
        header: 'tips.gungnir_guide_overview_hdr',
        text: 'tips.gungnir_guide_overview_txt'
      },
      {
        header: 'tips.gungnir_guide_mechanics_hdr',
        text: 'tips.gungnir_guide_mechanics_txt'
      },
      {
        header: 'tips.gungnir_guide_deployment_hdr',
        text: 'tips.gungnir_guide_deployment_txt'
      }
    ]
  },
  {
    id: 'prismatic-cores',
    credit: 'tips.credit_snakebite',
    category: 'economy',
    title: 'tips.prismatic_cores_title',
    content: 'tips.prismatic_cores_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-06-07T07:02:00Z',
    sections: [
      {
        header: 'tips.prismatic_cores_overview_hdr',
        text: 'tips.prismatic_cores_overview_txt'
      },
      {
        header: 'tips.prismatic_cores_attempt_hdr',
        text: 'tips.prismatic_cores_attempt_txt'
      },
      {
        header: 'tips.prismatic_cores_strategy_hdr',
        text: 'tips.prismatic_cores_strategy_txt'
      }
    ]
  },
  {
    id: 'guild-vouchers',
    credit: 'tips.credit_snakebite',
    category: 'economy',
    title: 'tips.guild_vouchers_title',
    content: 'tips.guild_vouchers_desc',
    highlight: false,
    hasDetails: true,
    publishDate: '2026-06-07T07:03:00Z',
    sections: [
      {
        header: 'tips.guild_vouchers_overview_hdr',
        text: 'tips.guild_vouchers_overview_txt'
      },
      {
        header: 'tips.guild_vouchers_farm_hdr',
        text: 'tips.guild_vouchers_farm_txt'
      }
    ]
  },
  {
    id: 'resource-priority',
    credit: 'tips.credit_snakebite',
    category: 'economy',
    title: 'tips.resource_priority_title',
    content: 'tips.resource_priority_desc',
    highlight: false,
    hasDetails: true,
    publishDate: '2026-06-07T07:04:00Z',
    sections: [
      {
        header: 'tips.resource_priority_standard_hdr',
        text: 'tips.resource_priority_standard_txt'
      },
      {
        header: 'tips.resource_priority_premium_hdr',
        text: 'tips.resource_priority_premium_txt'
      }
    ]
  },
  {
    id: 'building-priority',
    credit: 'tips.credit_snakebite',
    category: 'economy',
    title: 'tips.building_priority_title',
    content: 'tips.building_priority_desc',
    highlight: false,
    hasDetails: true,
    publishDate: '2026-06-07T07:05:00Z',
    sections: [
      {
        header: 'tips.building_priority_critical_hdr',
        text: 'tips.building_priority_critical_txt'
      },
      {
        header: 'tips.building_priority_important_hdr',
        text: 'tips.building_priority_important_txt'
      }
    ]
  },
  {
    id: 'home-port-repair',
    credit: 'tips.credit_snakebite',
    category: 'gameplay',
    title: 'tips.home_port_repair_title',
    content: 'tips.home_port_repair_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-06-07T07:06:00Z',
    sections: [
      {
        header: 'tips.home_port_repair_overview_hdr',
        text: 'tips.home_port_repair_overview_txt'
      }
    ]
  },
  {
    id: 'build-queue-trick',
    credit: 'tips.credit_snakebite',
    category: 'economy',
    title: 'tips.build_queue_trick_title',
    content: 'tips.build_queue_trick_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-06-07T07:07:00Z',
    sections: [
      {
        header: 'tips.build_queue_trick_overview_hdr',
        text: 'tips.build_queue_trick_overview_txt'
      }
    ]
  },
  {
    id: 'dev-roadmap-mid-2026',
    category: 'news',
    title: 'tips.roadmap_mid_2026_title',
    content: 'tips.roadmap_mid_2026_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-07-07T00:50:00Z',
    sections: [
      {
        text: 'tips.roadmap_mid_2026_intro'
      },
      {
        header: 'tips.roadmap_mid_2026_horizon_hdr',
        text: 'tips.roadmap_mid_2026_horizon_txt'
      },
      {
        header: 'tips.roadmap_mid_2026_note_hdr',
        text: 'tips.roadmap_mid_2026_note_txt'
      },
      {
        text: 'tips.roadmap_mid_2026_outro'
      }
    ]
  },
  {
    id: 'celestial-transmission-july-14-2026',
    category: 'news',
    title: 'tips.celestial_transmission_july_2026_title',
    content: 'tips.celestial_transmission_july_2026_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-07-13T18:30:00Z',
    sections: [
      {
        text: 'tips.celestial_transmission_july_2026_intro'
      },
      {
        header: 'tips.celestial_transmission_july_2026_rue_hdr',
        text: 'tips.celestial_transmission_july_2026_rue_txt',
        image: '/images/crew_member_Rue_Corintha.webp',
        imageMaxWidth: '500px'
      },
      {
        header: 'tips.celestial_transmission_july_2026_updates_hdr',
        methods: [
          {
            icon: 'Swords',
            title: 'tips.celestial_transmission_july_2026_update_sf_title',
            desc: 'tips.celestial_transmission_july_2026_update_sf_desc'
          },
          {
            icon: 'Gift',
            title: 'tips.celestial_transmission_july_2026_update_rec_title',
            desc: 'tips.celestial_transmission_july_2026_update_rec_desc'
          },
          {
            icon: 'CheckCircle',
            title: 'tips.celestial_transmission_july_2026_update_rally_title',
            desc: 'tips.celestial_transmission_july_2026_update_rally_desc'
          }
        ]
      },
      {
        header: 'tips.celestial_transmission_july_2026_eva_hdr',
        text: 'tips.celestial_transmission_july_2026_eva_txt',
        image: '/images/weapon_eva.webp',
        imageMaxWidth: '500px',
        disclaimer: 'tips.celestial_transmission_july_2026_weapon_disclaimer',
        methods: [
          {
            icon: 'Sparkles',
            title: 'tips.celestial_transmission_july_2026_eva_tps_title',
            desc: 'tips.celestial_transmission_july_2026_eva_tps_desc'
          },
          {
            icon: 'Shield',
            title: 'tips.celestial_transmission_july_2026_eva_slg_title',
            desc: 'tips.celestial_transmission_july_2026_eva_slg_desc'
          }
        ]
      },
      {
        header: 'tips.celestial_transmission_july_2026_aliya_hdr',
        text: 'tips.celestial_transmission_july_2026_aliya_intro_txt',
        image: '/images/weapon_aliya.webp',
        imageMaxWidth: '500px',
        disclaimer: 'tips.celestial_transmission_july_2026_weapon_disclaimer',
        methods: [
          {
            icon: 'Sparkles',
            title: 'tips.celestial_transmission_july_2026_aliya_tps_title',
            desc: 'tips.celestial_transmission_july_2026_aliya_tps_desc'
          },
          {
            icon: 'Shield',
            title: 'tips.celestial_transmission_july_2026_aliya_slg_title',
            desc: 'tips.celestial_transmission_july_2026_aliya_slg_desc'
          }
        ]
      },
      {
        header: 'tips.celestial_transmission_july_2026_outro_hdr',
        text: 'tips.celestial_transmission_july_2026_outro_txt'
      }
    ]
  },
  {
    id: 'recruitment-creators-september-2026',
    category: 'news',
    title: 'tips.recruitment_sept_2026_title',
    content: 'tips.recruitment_sept_2026_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-09-05T20:00:00Z',
    sections: [
      {
        text: 'tips.recruitment_sept_2026_intro'
      },
      {
        header: 'tips.recruitment_sept_2026_growth_hdr',
        text: 'tips.recruitment_sept_2026_growth_txt'
      },
      {
        header: 'tips.recruitment_sept_2026_who_hdr',
        text: 'tips.recruitment_sept_2026_who_txt',
        methods: [
          {
            icon: 'Swords',
            title: 'tips.recruitment_sept_2026_who_knowledge_title',
            desc: 'tips.recruitment_sept_2026_who_knowledge_desc'
          },
          {
            icon: 'Sparkles',
            title: 'tips.recruitment_sept_2026_who_clarity_title',
            desc: 'tips.recruitment_sept_2026_who_clarity_desc'
          },
          {
            icon: 'CheckCircle',
            title: 'tips.recruitment_sept_2026_who_commitment_title',
            desc: 'tips.recruitment_sept_2026_who_commitment_desc'
          },
          {
            icon: 'Users',
            title: 'tips.recruitment_sept_2026_who_team_title',
            desc: 'tips.recruitment_sept_2026_who_team_desc'
          }
        ]
      },
      {
        header: 'tips.recruitment_sept_2026_benefits_hdr',
        methods: [
          {
            icon: 'Trophy',
            title: 'tips.recruitment_sept_2026_benefit_visibility_title',
            desc: 'tips.recruitment_sept_2026_benefit_visibility_desc'
          },
          {
            icon: 'Crown',
            title: 'tips.recruitment_sept_2026_benefit_status_title',
            desc: 'tips.recruitment_sept_2026_benefit_status_desc'
          },
          {
            icon: 'Heart',
            title: 'tips.recruitment_sept_2026_benefit_access_title',
            desc: 'tips.recruitment_sept_2026_benefit_access_desc'
          }
        ]
      },
      {
        header: 'tips.recruitment_sept_2026_apply_hdr',
        text: 'tips.recruitment_sept_2026_apply_txt',
        cta: {
          title: 'tips.recruitment_sept_2026_cta_title',
          desc: 'tips.recruitment_sept_2026_cta_desc',
          buttonText: 'tips.recruitment_sept_2026_cta_btn',
          url: 'mailto:fgfwiki@gmail.com?subject=%5BContent%20Creator%20Application%5D'
        }
      }
    ]
  },
  {
    id: 'valor-arena-math-trap',
    category: 'news',
    title: 'tips.arena_trap_title',
    content: 'tips.arena_trap_desc',
    highlight: true,
    hasDetails: true,
    publishDate: '2026-09-23T18:00:00Z',
    sections: [
      {
        text: 'tips.arena_trap_intro'
      },
      {
        header: 'tips.arena_trap_asym_hdr',
        text: 'tips.arena_trap_asym_txt1',
        callout: 'tips.arena_trap_asym_formula',
        textAfter: 'tips.arena_trap_asym_txt2'
      },
      {
        header: 'tips.arena_trap_deficit_hdr',
        text: 'tips.arena_trap_deficit_txt'
      },
      {
        header: 'tips.arena_trap_paywall_hdr',
        text: 'tips.arena_trap_paywall_txt'
      },
      {
        header: 'tips.arena_trap_guild_hdr',
        text: 'tips.arena_trap_guild_txt'
      },
      {
        header: 'tips.arena_trap_fix_hdr',
        text: 'tips.arena_trap_fix_txt',
        grid: {
          headers: [
            'tips.arena_trap_tbl_hdr_segment',
            'tips.arena_trap_tbl_hdr_changes',
            'tips.arena_trap_tbl_hdr_value'
          ],
          rows: [
            ['tips.arena_trap_tbl_r1_c1', 'tips.arena_trap_tbl_r1_c2', 'tips.arena_trap_tbl_r1_c3'],
            ['tips.arena_trap_tbl_r2_c1', 'tips.arena_trap_tbl_r2_c2', 'tips.arena_trap_tbl_r2_c3'],
            ['tips.arena_trap_tbl_r3_c1', 'tips.arena_trap_tbl_r3_c2', 'tips.arena_trap_tbl_r3_c3'],
            ['tips.arena_trap_tbl_r4_c1', 'tips.arena_trap_tbl_r4_c2', 'tips.arena_trap_tbl_r4_c3']
          ]
        }
      },
      {
        header: 'tips.arena_trap_conclusion_hdr',
        text: 'tips.arena_trap_conclusion_txt'
      }
    ]
  }
];

// --- NEW DATA SECTIONS ---

export const heroData = [
  // S-Tier
  { id: 'h1', name: 'Ajita', role: 'Support/Healer', type: 'Ion', tier: 'S', notes: 'hero_data.h1_notes' },
  { id: 'h2', name: 'Zora Dominii', role: 'DPS/Finisher', type: 'Kinetic', tier: 'S', notes: 'hero_data.h2_notes' },
  { id: 'h3', name: 'Eva von Trier', role: 'Debuff/Support', type: 'Kinetic', tier: 'S', notes: 'hero_data.h3_notes' },
  { id: 'h4', name: 'Evan Rogers', role: 'DPS', type: 'Beam', tier: 'S', notes: 'hero_data.h4_notes' },
  { id: 'h5', name: 'Lily', role: 'Crowd Control', type: 'Ion', tier: 'S', notes: 'hero_data.h5_notes' },

  // A-Tier
  { id: 'h6', name: 'Aliya', role: 'Buffer', type: 'Beam', tier: 'A', notes: 'hero_data.h6_notes' },
  { id: 'h7', name: 'Jodie Beart', role: 'Buffer', type: 'Ion', tier: 'A', notes: 'hero_data.h7_notes' },
  { id: 'h8', name: 'Cocoon', role: 'Tank/Support', type: 'Ion', tier: 'A', notes: 'hero_data.h8_notes' },
  { id: 'h9', name: 'Doug Rockwell', role: 'Healer', type: 'Beam', tier: 'A', notes: 'hero_data.h9_notes' },
];

export const shipDecks = [
  {
    id: 'kinetic_meta',
    title: 'ship_decks.kinetic_meta_title',
    energyType: 'Kinetic',
    description: 'ship_decks.kinetic_meta_desc',
    slots: [
      { name: 'Eva von Trier', role: 'ship_decks.slot1_role_kinetic', reason: 'ship_decks.slot1_reason_kinetic' },
      { name: 'Zora Dominii', role: 'ship_decks.slot2_role_kinetic', reason: 'ship_decks.slot2_reason_kinetic' },
      { name: 'Killer Bee / Cocoon', role: 'ship_decks.slot3_role_kinetic', reason: 'ship_decks.slot3_reason_kinetic' }
    ]
  },
  {
    id: 'beam_meta',
    title: 'ship_decks.beam_meta_title',
    energyType: 'Beam',
    description: 'ship_decks.beam_meta_desc',
    slots: [
      { name: 'Aliya', role: 'ship_decks.slot1_role_beam', reason: 'ship_decks.slot1_reason_beam' },
      { name: 'Doug Rockwell', role: 'ship_decks.slot2_role_beam', reason: 'ship_decks.slot2_reason_beam' },
      { name: 'Evan Rogers', role: 'ship_decks.slot3_role_beam', reason: 'ship_decks.slot3_reason_beam' }
    ]
  },
  {
    id: 'ion_meta',
    title: 'ship_decks.ion_meta_title',
    energyType: 'Ion',
    description: 'ship_decks.ion_meta_desc',
    slots: [
      { name: 'Jodie Beart', role: 'ship_decks.slot1_role_ion', reason: 'ship_decks.slot1_reason_ion' },
      { name: 'Ajita', role: 'ship_decks.slot2_role_ion', reason: 'ship_decks.slot2_reason_ion' },
      { name: 'Lily', role: 'ship_decks.slot3_role_ion', reason: 'ship_decks.slot3_reason_ion' }
    ]
  }
];

export const groundTeams = [
  {
    id: 'early_game',
    title: 'ground_teams.early_game_title',
    description: 'ground_teams.early_game_desc',
    members: ['Cocoon', 'Doug Rockwell', 'Klara']
  },
  {
    id: 'mid_game',
    title: 'ground_teams.mid_game_title',
    description: 'ground_teams.mid_game_desc',
    members: ['Cocoon', 'Doug Rockwell', 'Zora Dominii']
  },
  {
    id: 'late_game',
    title: 'ground_teams.late_game_title',
    description: 'ground_teams.late_game_desc',
    members: ['Zora Dominii', 'Lily', 'Evan Rogers']
  }
];

export const eventsData = [
  {
    id: 'operation_blackout',
    credit: 'tips.credit_snakebite',
    title: 'events.operation_blackout_title',
    cycle: 'events.operation_blackout_cycle',
    type: 'events.operation_blackout_type',
    goldenRule: 'events.operation_blackout_golden_rule',
    description: 'events.operation_blackout_desc',
    stages: [
      { title: 'events.operation_blackout_stage_1_title', description: 'events.operation_blackout_stage_1_desc' },
      { title: 'events.operation_blackout_stage_2_title', description: 'events.operation_blackout_stage_2_desc' },
      { title: 'events.operation_blackout_stage_3_title', description: 'events.operation_blackout_stage_3_desc' },
      { title: 'events.operation_blackout_stage_4_title', description: 'events.operation_blackout_stage_4_desc' }
    ],
    infoGrid: {
      title: 'events.operation_blackout_region_progression_title',
      items: [
        { label: 'events.operation_blackout_region_early_label', value: 'events.operation_blackout_region_early_val' },
        { label: 'events.operation_blackout_region_mid_label', value: 'events.operation_blackout_region_mid_val' },
        { label: 'events.operation_blackout_region_late_label', value: 'events.operation_blackout_region_late_val' }
      ]
    },
    rewards: [
      { label: 'events.operation_blackout_reward_kill_label', value: 'events.operation_blackout_reward_kill_value' },
      { label: 'events.operation_blackout_reward_bonus_label', value: 'events.operation_blackout_reward_bonus_value' },
      { label: 'events.operation_blackout_reward_discoverer_label', value: 'events.operation_blackout_reward_discoverer_value' }
    ],
    dailyActions: [
      { focus: 'events.operation_blackout_daily_bonus_focus', details: 'events.operation_blackout_daily_bonus_desc' },
      { focus: 'events.operation_blackout_daily_discoverer_focus', details: 'events.operation_blackout_daily_discoverer_desc' }
    ],
    tactics: [
      { title: 'events.operation_blackout_tips_solo', content: 'events.operation_blackout_tips_solo_desc' },
      { title: 'events.operation_blackout_tips_comp', content: 'events.operation_blackout_tips_comp_desc' },
      { title: 'events.operation_blackout_tips_guild', content: 'events.operation_blackout_tips_guild_desc' }
    ],
    proTips: [
      { title: 'events.operation_blackout_protip1_title', content: 'events.operation_blackout_protip1_content' },
      { title: 'events.operation_blackout_protip2_title', content: 'events.operation_blackout_protip2_content' }
    ]
  },
  {
    id: 'kaboom',
    credit: 'tips.credit_snakebite',
    title: 'events.kaboom_title',
    cycle: 'events.kaboom_cycle',
    type: 'events.kaboom_type',
    description: 'events.kaboom_desc',
    essentials: 'events.kaboom_essentials',
    teams: [
      {
        name: 'events.kaboom_team1_name',
        composition: ['Zora', 'Jodie', 'Kama'],
        note: 'events.kaboom_team1_note'
      },
      {
        name: 'events.kaboom_team2_name',
        composition: ['Evan', 'Lily', 'Zora'],
        note: ''
      }
    ],
    proTips: [
      {
        title: 'events.kaboom_protip1_title',
        content: 'events.kaboom_protip1_content'
      }
    ]
  },
  {
    id: 'arms_race',
    credit: 'tips.credit_snakebite',
    title: 'events.arms_race_title',
    cycle: 'events.arms_race_cycle',
    type: 'events.arms_race_type',
    description: 'events.arms_race_desc',
    essentials: 'events.arms_race_essentials',
    tactics: [
      { title: 'events.arms_race_morale', content: 'events.arms_race_morale_desc' },
      { title: 'events.arms_race_stage_a', content: 'events.arms_race_stage_a_location' },
      { title: 'events.arms_race_stage_b', content: 'events.arms_race_stage_b_flex' }
    ],
    infoGrid: {
      title: 'events.arms_race_morale',
      items: [
        { label: 'events.arms_race_morale_l1', value: '-10% Defense (Estimated)' },
        { label: 'events.arms_race_morale_l2', value: '-20% Defense (Estimated)' },
        { label: 'events.arms_race_morale_l3', value: '-30% Defense' }
      ]
    },
    dailyActions: [
      { focus: 'events.arms_race_stage_a', details: 'events.arms_race_stage_a_waves' },
      { focus: 'events.arms_race_stage_b', details: 'events.arms_race_stage_b_act' }
    ],
    proTips: [
      { title: 'events.arms_race_morale', content: 'events.arms_race_morale_warning' },
      { title: 'events.arms_race_stage_a_countdown', content: 'events.arms_race_stage_a_end' },
      { title: 'events.arms_race_stage_b_rewards', content: 'events.arms_race_stage_b_scale' }
    ]
  },
  {
    id: 'battle_trial',
    title: 'events.battle_trial_title',
    cycle: 'events.battle_trial_cycle',
    type: 'events.battle_trial_type',
    goldenRule: 'events.battle_trial_golden_rule',
    description: 'events.battle_trial_desc',
    infoGrid: {
      title: 'events.battle_trial_how_to',
      items: [
        { label: 'events.battle_trial_event_page', value: 'events.battle_trial_event_page_desc' },
        { label: 'events.battle_trial_quick_access', value: 'events.battle_trial_quick_access_desc' }
      ]
    }
  },
  {
    id: 'calamity',
    title: 'events.calamity_title',
    cycle: 'events.calamity_cycle',
    type: 'events.calamity_type',
    goldenRule: 'events.calamity_golden_rule',
    description: 'events.calamity_desc',
    dailyActions: [
      { focus: 'events.calamity_structure_waves', details: 'events.calamity_structure_waves_desc' },
      { focus: 'events.calamity_structure_diff', details: 'events.calamity_structure_diff_desc' },
      { focus: 'events.calamity_structure_obj', details: 'events.calamity_structure_obj_desc' },
      { focus: 'events.calamity_structure_lead', details: 'events.calamity_structure_lead_desc' }
    ],
    tactics: [
      { title: 'events.calamity_opt_fleet_title', content: 'events.calamity_opt_fleet_desc' },
      { title: 'events.calamity_opt_loc_title', content: 'events.calamity_opt_loc_desc' }
    ],
    proTips: [
      {
        title: 'events.calamity_location_title',
        content: 'events.calamity_location_desc'
      }
    ]
  },
  {
    id: 'crime_hunt',
    title: 'events.crime_hunt_title',
    cycle: 'events.crime_hunt_cycle',
    type: 'events.crime_hunt_type',
    description: 'events.crime_hunt_desc',
    dailyActions: [
      { focus: 'events.crime_hunt_loop_gather', details: 'events.crime_hunt_loop_gather_desc' },
      { focus: 'events.crime_hunt_loop_exchange', details: 'events.crime_hunt_loop_exchange_desc' },
      { focus: 'events.crime_hunt_loop_summon', details: 'events.crime_hunt_loop_summon_desc' }
    ],
    infoGrid: {
      title: 'events.crime_hunt_ark_title',
      items: [
        { label: 'events.crime_hunt_ark_location', value: 'events.crime_hunt_ark_location_desc' },
        { label: 'events.crime_hunt_ark_combat', value: 'events.crime_hunt_ark_combat_desc' },
        { label: 'events.crime_hunt_ark_diff', value: 'events.crime_hunt_ark_diff_desc' },
        { label: 'events.crime_hunt_ark_lifespan', value: 'events.crime_hunt_ark_lifespan_desc' },
        { label: 'events.crime_hunt_ark_bonus', value: 'events.crime_hunt_ark_bonus_desc' }
      ]
    },
    tactics: [
      { title: 'events.crime_hunt_opt_capacity', content: 'events.crime_hunt_opt_capacity_desc' },
      { title: 'events.crime_hunt_opt_early', content: 'events.crime_hunt_opt_early_desc' },
      { title: 'events.crime_hunt_opt_lvl', content: 'events.crime_hunt_opt_lvl_desc' },
      { title: 'events.crime_hunt_opt_hub', content: 'events.crime_hunt_opt_hub_desc' },
      { title: 'events.crime_hunt_opt_limit', content: 'events.crime_hunt_opt_limit_desc' }
    ]
  },
  {
    id: 'starry_recruitment',
    title: 'events.starry_title',
    cycle: 'events.starry_cycle',
    type: 'events.starry_type',
    description: 'events.starry_desc',
    dailyActions: [
      { focus: 'events.starry_mech_elite', details: 'events.starry_mech_elite_desc' },
      { focus: 'events.starry_mech_acq', details: 'events.starry_mech_acq_desc' },
      { focus: 'events.starry_mech_freebie', details: 'events.starry_mech_freebie_desc' },
      { focus: 'events.starry_mech_refresh', details: 'events.starry_mech_refresh_desc' }
    ],
    tactics: [
      { title: 'events.starry_opt_tiers', content: 'events.starry_opt_tiers_desc' },
      { title: 'events.starry_opt_limit', content: 'events.starry_opt_limit_desc' },
      { title: 'events.starry_opt_eff', content: 'events.starry_opt_eff_desc' },
      { title: 'events.starry_opt_gen', content: 'events.starry_opt_gen_desc' },
      { title: 'events.starry_opt_cap', content: 'events.starry_opt_cap_desc' },
      { title: 'events.starry_opt_best', content: 'events.starry_opt_best_desc' }
    ]
  },
  {
    id: 'shadowfront',
    title: 'events.shadowfront_title',
    cycle: 'events.shadowfront_cycle',
    type: 'events.shadowfront_type',
    goldenRule: 'events.shadowfront_golden_rule',
    description: 'events.shadowfront_desc',
    infoGrid: {
      title: 'events.shadowfront_req_title',
      items: [
        { label: 'events.shadowfront_req_commerce', value: 'events.shadowfront_req_commerce_desc' },
        { label: 'events.shadowfront_req_player', value: 'events.shadowfront_req_player_desc' },
        { label: 'events.shadowfront_req_cap', value: 'events.shadowfront_req_cap_desc' },
        { label: 'events.shadowfront_req_combat', value: 'events.shadowfront_req_combat_desc' }
      ]
    },
    stages: [
      { title: 'events.shadowfront_stage1', description: 'events.shadowfront_stage1_desc' },
      { title: 'events.shadowfront_stage2', description: 'events.shadowfront_stage2_desc' },
      { title: 'events.shadowfront_stage3', description: 'events.shadowfront_stage3_desc' },
      { title: 'events.shadowfront_stage4', description: 'events.shadowfront_stage4_desc' }
    ],
    proTips: [
      { title: 'events.shadowfront_loc_outpost', content: 'events.shadowfront_loc_outpost_desc' },
      { title: 'events.shadowfront_loc_lesser', content: 'events.shadowfront_loc_lesser_desc' },
      { title: 'events.shadowfront_loc_central', content: 'events.shadowfront_loc_central_desc' }
    ],
    tactics: [
      { title: 'events.shadowfront_contrib', content: 'events.shadowfront_contrib_desc' },
      { title: 'events.shadowfront_signals', content: 'events.shadowfront_signals_desc' }
    ]
  },
  {
    id: 'gvg',
    title: 'events.gvg_title',
    cycle: 'events.gvg_cycle',
    type: 'events.gvg_type',
    warning: 'events.gvg_warning',
    goldenRule: 'events.gvg_golden_rule',
    description: 'events.gvg_desc',
    scoreGrid: [
      { tier: 1, values: [25000, 45000, 26000, 27000, 50000, 120000] },
      { tier: 2, values: [95400, 150000, 85000, 87500, 120000, 250000] },
      { tier: 3, values: [180000, 320000, 164000, 259000, 327000, 752000] },
      { tier: 4, values: [358000, 620000, 328000, 404000, 515000, 1232000] },
      { tier: 5, values: [525000, 820000, 525000, 650000, 1050000, 1572000] },
      { tier: 6, values: [1350000, 1560000, 920000, 1700000, 2280000, 2572000] },
      { tier: 7, values: [1650000, 2150000, 1710000, 2200000, 3800000, 3172000] },
      { tier: 8, values: [2120000, 3250000, 2420000, 3500000, 6570000, 4344000] },
      { tier: 9, values: [4000000, 8350000, 4380000, 5300000, 10240000, 8500000] },
    ],
    schedulePhases: [
      {
        title: 'events.gvg_phase1',
        events: [
          { time: '0:00 UTC', action: 'events.gvg_action_war_prism' },
          { time: '1:00 UTC', action: 'events.gvg_action_sec_war_prism' },
          { time: '10:00 UTC', action: 'events.gvg_action_port_battle' },
        ]
      },
      {
        title: 'events.gvg_phase2',
        events: [
          { time: '13:00 UTC', action: 'events.gvg_action_war_prism' },
          { time: '14:00 UTC', action: 'events.gvg_action_reset_kick' },
          { time: '22:00 UTC', action: 'events.gvg_action_port_battle' },
        ]
      }
    ],
    tactics: [
      { title: 'events.gvg_tactic1_title', content: 'events.gvg_tactic1_content' },
      { title: 'events.gvg_tactic2_title', content: 'events.gvg_tactic2_content' },
      { title: 'events.gvg_tactic3_title', content: 'events.gvg_tactic3_content' }
    ],
    dailyActions: [
      { focus: 'events.gvg_daily1_focus', details: 'events.gvg_daily1_details' },
      { focus: 'events.gvg_daily2_focus', details: 'events.gvg_daily2_details' },
      { focus: 'events.gvg_daily3_focus', details: 'events.gvg_daily3_details' },
      { focus: 'events.gvg_daily4_focus', details: 'events.gvg_daily4_details' },
      { focus: 'events.gvg_daily5_focus', details: 'events.gvg_daily5_details' },
      { focus: 'events.gvg_daily6_focus', details: 'events.gvg_daily6_details' }
    ],
    proTips: [
      {
        title: 'events.gvg_protip1_title',
        content: 'events.gvg_protip1_content'
      },
      {
        title: 'events.gvg_protip2_title',
        content: 'events.gvg_protip2_content'
      }
    ]
  },
  {
    id: 'top100_traders',
    credit: 'tips.credit_snakebite',
    title: 'events.top100_title',
    cycle: 'events.top100_cycle',
    type: 'events.top100_type',
    goldenRule: 'events.top100_golden_rule',
    description: 'events.top100_desc',
    dailyActions: [
      {
        focus: 'events.top100_day1_focus',
        details: 'events.top100_day1_details'
      },
      {
        focus: 'events.top100_day2_focus',
        details: 'events.top100_day2_details'
      },
      {
        focus: 'events.top100_day3_focus',
        details: 'events.top100_day3_details'
      },
      {
        focus: 'events.top100_day4_focus',
        details: 'events.top100_day4_details'
      },
      {
        focus: 'events.top100_day5_focus',
        details: 'events.top100_day5_details'
      },
      {
        focus: 'events.top100_day6_focus',
        details: 'events.top100_day6_details'
      }
    ],
    tactics: [
      { title: 'events.top100_tactic1_title', content: 'events.top100_tactic1_content' },
      { title: 'events.top100_tactic2_title', content: 'events.top100_tactic2_content' }
    ],
    proTips: [
      { title: 'events.top100_protip1_title', content: 'events.top100_protip1_content' },
      { title: 'events.top100_protip2_title', content: 'events.top100_protip2_content' },
      { title: 'events.top100_protip3_title', content: 'events.top100_protip3_content' }
    ]
  },
  {
    id: 'dominance',
    credit: 'tips.credit_snakebite',
    title: 'events.dominance_title',
    cycle: 'events.dominance_cycle',
    type: 'events.dominance_type',
    description: 'events.dominance_desc',
    schedule: [
      { label: 'Weekly', times: 'events.dominance_schedule_weekly' }
    ],
    tactics: [
      {
        title: 'events.dominance_tactic1_title',
        content: 'events.dominance_tactic1_content'
      },
      {
        title: 'events.dominance_tactic2_title',
        content: 'events.dominance_tactic2_content'
      }
    ],
    infoGrid: {
      title: 'events.dominance_titles_boosts',
      items: [
        { label: 'events.dominance_title1_label', value: 'Build/Research/Ship Speed +12.5%', note: 'events.dominance_title1_note' },
        { label: 'events.dominance_title2_label', value: 'Ship Building +20%, Resistance +5%', note: 'events.dominance_title2_note' },
        { label: 'events.dominance_title3_label', value: 'Damage +5%, Repair Speed +20%', note: 'events.dominance_title3_note' },
        { label: 'events.dominance_title4_label', value: 'Building Speed +20%, Research +10%', note: 'events.dominance_title4_note' },
        { label: 'events.dominance_title5_label', value: 'Research Speed +20%, Building +10%', note: 'events.dominance_title5_note' },
        { label: 'events.dominance_title6_label', value: 'Resources Output +50%, Trade Speed +10%', note: 'events.dominance_title6_note' }
      ]
    },
    proTips: [
      {
        title: 'events.dominance_protip1_title',
        content: 'events.dominance_protip1_content'
      },
      {
        title: 'events.dominance_protip2_title',
        content: 'events.dominance_protip2_content'
      },
      {
        title: 'events.dominance_protip3_title',
        content: 'events.dominance_protip3_content'
      }
    ]
  },
  {
    id: 'dominion_war_zone',
    title: 'events.dominion_war_zone_title',
    cycle: 'events.dominion_war_zone_cycle',
    type: 'events.dominion_war_zone_type',
    warning: 'events.dominion_war_zone_warning',
    description: 'events.dominion_war_zone_desc',
    image: '/images/DominionWarzone1.webp',
    schedule: [
      { label: 'events.dominion_war_zone_schedule_d15', times: 'events.dominion_war_zone_schedule_d15_action' },
      { label: 'events.dominion_war_zone_schedule_d6', times: 'events.dominion_war_zone_schedule_d6_action' },
      { label: 'events.dominion_war_zone_schedule_d7', times: 'events.dominion_war_zone_schedule_d7_action' }
    ],
    stages: [
      { title: 'events.dominion_war_zone_phase1_title', description: 'events.dominion_war_zone_phase1_desc' },
      { title: 'events.dominion_war_zone_phase2_title', description: 'events.dominion_war_zone_phase2_desc', image: '/images/DominionWarzone2.webp' },
      { title: 'events.dominion_war_zone_phase3_title', description: 'events.dominion_war_zone_phase3_desc' }
    ],
    tactics: [
      { title: 'events.dominion_war_zone_garrison_overview_title', content: 'events.dominion_war_zone_garrison_overview_desc', image: '/images/DominionWarzone3.webp' },
      { title: 'events.dominion_war_zone_garrison_types_title', content: 'events.dominion_war_zone_garrison_types_desc', image: '/images/DominionWarzone4.webp' },
      { title: 'events.dominion_war_zone_garrison_rules_title', content: 'events.dominion_war_zone_garrison_rules_desc', image: '/images/DominionWarzone5.webp' },
      { title: 'events.dominion_war_zone_anti_lag_title', content: 'events.dominion_war_zone_anti_lag_desc' },
      { title: 'events.dominion_war_zone_loss_comp_title', content: 'events.dominion_war_zone_loss_comp_desc' }
    ],
    proTips: [
      { title: 'events.dominion_war_zone_strategy_prep_title', content: 'events.dominion_war_zone_strategy_prep_desc' },
      { title: 'events.dominion_war_zone_strategy_battle_title', content: 'events.dominion_war_zone_strategy_battle_desc' }
    ],
    infoGrid: {
      title: 'events.dominion_war_zone_qr_title',
      items: [
        { label: 'events.dominion_war_zone_qr_duration', value: 'events.dominion_war_zone_qr_duration_val' },
        { label: 'events.dominion_war_zone_qr_cap', value: 'events.dominion_war_zone_qr_cap_val' },
        { label: 'events.dominion_war_zone_qr_prep', value: 'events.dominion_war_zone_qr_prep_val' },
        { label: 'events.dominion_war_zone_qr_battle', value: 'events.dominion_war_zone_qr_battle_val' },
        { label: 'events.dominion_war_zone_qr_contest', value: 'events.dominion_war_zone_qr_contest_val' },
        { label: 'events.dominion_war_zone_qr_jump_cd', value: 'events.dominion_war_zone_qr_jump_cd_val' },
        { label: 'events.dominion_war_zone_qr_jump_req', value: 'events.dominion_war_zone_qr_jump_req_val' },
        { label: 'events.dominion_war_zone_qr_win', value: 'events.dominion_war_zone_qr_win_val' },
        { label: 'events.dominion_war_zone_qr_loss', value: 'events.dominion_war_zone_qr_loss_val' },
        { label: 'events.dominion_war_zone_qr_leaders', value: 'events.dominion_war_zone_qr_leaders_val' }
      ]
    }
  },
  {
    id: 'united_frontline',
    title: 'events.united_frontline_title',
    status: 'suspended',
    cycle: 'events.united_frontline_cycle',
    type: 'events.united_frontline_type',
    description: 'events.united_frontline_desc',
    publishDate: '2026-04-13T00:01:00+02:00',
    image: '/images/EventPortal.webp',
    infoGrid: {
      title: 'events.united_frontline_schedule_title',
      items: [
        { label: 'events.united_frontline_schedule_occurrence', value: 'events.united_frontline_schedule_occurrence_desc' },
        { label: 'events.united_frontline_schedule_cadence', value: 'events.united_frontline_schedule_cadence_desc' },
        { label: 'events.united_frontline_schedule_req', value: 'events.united_frontline_schedule_req_desc' }
      ]
    },
    rewards: [
      { label: 'events.united_frontline_reward_f2p_label', value: 'events.united_frontline_reward_f2p_value' },
      { label: 'events.united_frontline_reward_monthly_label', value: 'events.united_frontline_reward_monthly_value' },
      { label: 'events.united_frontline_reward_assist_label', value: 'events.united_frontline_reward_assist_value' }
    ],
    stagesImage: '/images/ImmortalAscendencyShrineModel.webp',
    stages: [
      { title: 'events.united_frontline_phase1', description: 'events.united_frontline_phase1_desc' },
      { title: 'events.united_frontline_phase2', description: 'events.united_frontline_phase2_desc', image: '/images/PilgrimGuards.webp' },
      { title: 'events.united_frontline_phase3', description: 'events.united_frontline_phase3_desc', image: '/images/FaithBarrier.webp' }
    ],
    tactics: [
      { title: 'events.united_frontline_tactic_respawn', content: 'events.united_frontline_tactic_respawn_desc' },
      { title: 'events.united_frontline_tactic_rating', content: 'events.united_frontline_tactic_rating_desc' }
    ],
    proTips: [
      { title: 'events.united_frontline_protip_strategy', content: 'events.united_frontline_protip_strategy_desc' }
    ]
  },
  {
    id: 'mothers_day',
    title: 'events.mothers_day_title',
    isLimited: true,
    publishDate: '2026-05-03T00:01:00+02:00',
    cycle: 'events.mothers_day_cycle',
    type: 'events.mothers_day_type',
    description: 'events.mothers_day_desc',
    image: '/images/MDE1.webp',
    infoGrid: {
      title: 'events.mothers_day_schedule_title',
      items: [
        { label: 'events.mothers_day_schedule_servers_a_label', value: 'events.mothers_day_schedule_servers_a_value' },
        { label: 'events.mothers_day_schedule_servers_b_label', value: 'events.mothers_day_schedule_servers_b_value' },
        { label: 'events.mothers_day_schedule_reset_label', value: 'events.mothers_day_schedule_reset_value' }
      ]
    },
    stagesTitle: 'events.mothers_day_activities_title',
    stagesImage: '/images/MDE2.webp',
    stages: [
      { title: 'events.mothers_day_activity_floral_title', description: 'events.mothers_day_activity_floral_desc' },
      { title: 'events.mothers_day_activity_exchange_title', description: 'events.mothers_day_activity_exchange_desc' },
      { title: 'events.mothers_day_activity_box_title', description: 'events.mothers_day_activity_box_desc' },
      { title: 'events.mothers_day_activity_surprise_title', description: 'events.mothers_day_activity_surprise_desc' },
      { title: 'events.mothers_day_activity_market_title', description: 'events.mothers_day_activity_market_desc' }
    ],
    tacticsTitle: 'events.mothers_day_cosmetics_title',
    tactics: [
      { title: 'events.mothers_day_cosmetic_skin_title', content: 'events.mothers_day_cosmetic_skin_desc', image: '/images/MDE_flagship_skin.webp' },
      { title: 'events.mothers_day_cosmetic_kill_title', content: 'events.mothers_day_cosmetic_kill_desc', image: '/images/MDE_kill_effect.webp' },
      { title: 'events.mothers_day_cosmetic_frame_title', content: 'events.mothers_day_cosmetic_frame_desc', image: '/images/MDE_frame.webp' }
    ],
    rewardsRevealAt: '2026-05-05T00:00:00+02:00',
    rewards: [
      { label: 'events.mothers_day_reward_carnations_label', value: 'events.mothers_day_reward_carnations_value' },
      { label: 'events.mothers_day_reward_petals_label', value: 'events.mothers_day_reward_petals_value' },
      { label: 'events.mothers_day_reward_boxes_label', value: 'events.mothers_day_reward_boxes_value' }
    ],
    proTips: [
      { title: 'events.mothers_day_protip_daily_title', content: 'events.mothers_day_protip_daily_desc' },
      { title: 'events.mothers_day_protip_carnations_title', content: 'events.mothers_day_protip_carnations_desc' },
      { title: 'events.mothers_day_protip_gift_title', content: 'events.mothers_day_protip_gift_desc' }
    ]
  },
  {
    id: 'childrens_day',
    title: 'events.childrens_day_title',
    isLimited: true,
    publishDate: '2026-05-25T08:00:00Z',
    cycle: 'events.childrens_day_cycle',
    type: 'events.childrens_day_type',
    description: 'events.childrens_day_desc',
    infoGrid: {
      title: 'events.childrens_day_schedule_title',
      items: [
        { label: 'events.childrens_day_schedule_servers_a_label', value: 'events.childrens_day_schedule_servers_a_value' },
        { label: 'events.childrens_day_schedule_servers_b_label', value: 'events.childrens_day_schedule_servers_b_value' },
        { label: 'events.childrens_day_schedule_reset_label', value: 'events.childrens_day_schedule_reset_value' }
      ]
    },
    stagesTitle: 'events.childrens_day_activities_title',
    stagesImage: '/images/CDE2.webp',
    stages: [
      { title: 'events.childrens_day_activity_checkin_title', description: 'events.childrens_day_activity_checkin_desc' },
      { title: 'events.childrens_day_activity_bingo_title', description: 'events.childrens_day_activity_bingo_desc' },
      { title: 'events.childrens_day_activity_battlepass_title', description: 'events.childrens_day_activity_battlepass_desc' },
      { title: 'events.childrens_day_activity_lottery_title', description: 'events.childrens_day_activity_lottery_desc' },
      { title: 'events.childrens_day_activity_chest_title', description: 'events.childrens_day_activity_chest_desc' },
      { title: 'events.childrens_day_activity_shop_title', description: 'events.childrens_day_activity_shop_desc', image: '/images/CDE3.webp' },
      { title: 'events.childrens_day_activity_defense_title', description: 'events.childrens_day_activity_defense_desc' }
    ],
    tacticsTitle: 'events.childrens_day_rewards_title',
    tactics: [
      { title: 'events.childrens_day_reward_skin1_title', content: 'events.childrens_day_reward_skin1_desc', image: '/images/CDE_skin_fire.webp' },
      { title: 'events.childrens_day_reward_skin2_title', content: 'events.childrens_day_reward_skin2_desc', image: '/images/CDE_skin_star.webp' },
      { title: 'events.childrens_day_reward_frame_title', content: 'events.childrens_day_reward_frame_desc', image: '/images/CDE_frame.webp' },
      { title: 'events.childrens_day_reward_chat_title', content: 'events.childrens_day_reward_chat_desc', image: '/images/CDE_chat.webp' },
      { title: 'events.childrens_day_reward_nameplate_title', content: 'events.childrens_day_reward_nameplate_desc', image: '/images/CDE_nameplate.webp' }
    ],
    proTips: [
      { title: 'events.childrens_day_protip_pass_title', content: 'events.childrens_day_protip_pass_desc' },
      { title: 'events.childrens_day_protip_unused_title', content: 'events.childrens_day_protip_unused_desc' },
      { title: 'events.childrens_day_protip_defense_title', content: 'events.childrens_day_protip_defense_desc' }
    ]
  },
  {
    id: 'trade_route_defense',
    credit: 'tips.credit_snakebite',
    title: 'events.trade_route_defense_title',
    cycle: 'events.trade_route_defense_cycle',
    type: 'events.trade_route_defense_type',
    description: 'events.trade_route_defense_desc',
    tactics: [
      { title: 'events.trade_route_defense_phases', content: 'events.trade_route_defense_phases_desc' }
    ],
    proTips: [
      { title: 'events.trade_route_defense_escort', content: 'events.trade_route_defense_escort_desc' }
    ]
  },
  {
    id: 'commerce_guild_duel_league',
    title: 'events.commerce_guild_duel_league_title',
    publishDate: '2026-07-04T15:00:00Z',
    cycle: 'events.commerce_guild_duel_league_cycle',
    type: 'events.commerce_guild_duel_league_type',
    description: 'events.commerce_guild_duel_league_desc',
    leagueRanks: [
      { rank: 'bronze', points: '10,000–13,999', rangeMin: 10000, rangeMax: 13999, demote: false },
      { rank: 'silver', points: '14,000–17,999', rangeMin: 14000, rangeMax: 17999, demote: false },
      { rank: 'gold', points: '18,000–21,999', rangeMin: 18000, rangeMax: 21999, demote: false },
      { rank: 'platinum', points: '22,000–27,999', rangeMin: 22000, rangeMax: 27999, demote: false },
      { rank: 'diamond', points: '28,000–33,999', rangeMin: 28000, rangeMax: 33999, demote: true },
      { rank: 'master', points: '34,000+', rangeMin: 34000, rangeMax: null, demote: true }
    ],
    leagueNametags: [
      { rank: 'silver', name: 'League Elite', duration: 14, nameKey: 'events.commerce_guild_duel_league_nametag_silver' },
      { rank: 'gold', name: 'League Vanguard', duration: 14, nameKey: 'events.commerce_guild_duel_league_nametag_gold' },
      { rank: 'platinum', name: 'League Champion', duration: 14, nameKey: 'events.commerce_guild_duel_league_nametag_platinum' },
      { rank: 'diamond', name: 'League King', duration: 14, nameKey: 'events.commerce_guild_duel_league_nametag_diamond' },
      { rank: 'master', name: 'League Legend', duration: 14, nameKey: 'events.commerce_guild_duel_league_nametag_master' }
    ],
    tacticsTitle: 'events.commerce_guild_duel_league_ranks_rules_title',
    tactics: [
      { title: 'events.commerce_guild_duel_league_ranks_rules_title', content: 'events.commerce_guild_duel_league_ranks_rules' },
      { title: 'events.commerce_guild_duel_league_match_rules_title', content: 'events.commerce_guild_duel_league_match_rules' },
      { title: 'events.commerce_guild_duel_league_rewards_title', content: 'events.commerce_guild_duel_league_rewards_desc' }
    ]
  },
  {
    id: 'galaxy_cup_carnival',
    title: 'events.galaxy_cup_carnival_title',
    publishDate: '2026-07-07T17:39:58+02:00',
    isLimited: true,
    cycle: 'events.galaxy_cup_carnival_cycle',
    type: 'events.galaxy_cup_carnival_type',
    description: 'events.galaxy_cup_carnival_desc',
    infoGrid: {
      title: 'events.galaxy_cup_carnival_schedule_title',
      items: [
        { label: 'Server 1001–1016', value: 'events.galaxy_cup_carnival_schedule_servers_1' },
        { label: 'Server 1017–1205', value: 'events.galaxy_cup_carnival_schedule_servers_2' },
        { label: 'Stadium Shop Exchange', value: 'events.galaxy_cup_carnival_exchange_hint' }
      ]
    },
    dailyActions: [
      { focus: 'events.galaxy_cup_carnival_activity_signin', details: 'events.galaxy_cup_carnival_activity_signin_desc' },
      { focus: 'events.galaxy_cup_carnival_activity_pass', details: 'events.galaxy_cup_carnival_activity_pass_desc' },
      { focus: 'events.galaxy_cup_carnival_activity_frenzy', details: 'events.galaxy_cup_carnival_activity_frenzy_desc' }
    ],
    stagesTitle: 'events.galaxy_cup_sprint_guide_title',
    stages: [
      { title: 'events.galaxy_cup_sprint_step_1_title', description: 'events.galaxy_cup_sprint_step_1_desc' },
      { title: 'events.galaxy_cup_sprint_step_2_title', description: 'events.galaxy_cup_sprint_step_2_desc' },
      { title: 'events.galaxy_cup_sprint_step_3_title', description: 'events.galaxy_cup_sprint_step_3_desc' },
      { title: 'events.galaxy_cup_sprint_step_4_title', description: 'events.galaxy_cup_sprint_step_4_desc' },
      { title: 'events.galaxy_cup_sprint_step_5_title', description: 'events.galaxy_cup_sprint_step_5_desc' },
      { title: 'events.galaxy_cup_sprint_step_6_title', description: 'events.galaxy_cup_sprint_step_6_desc' }
    ],
    tacticsTitle: 'events.galaxy_cup_carnival_features_title',
    tactics: [
      {
        title: 'events.galaxy_cup_carnival_feature_wheel',
        content: 'events.galaxy_cup_carnival_feature_wheel_desc',
        image: '/images/GC_carnivalwhistle.webp'
      },
      {
        title: 'events.galaxy_cup_carnival_feature_shop',
        content: 'events.galaxy_cup_carnival_feature_shop_desc',
        image: '/images/GC_goldenballcoin.webp'
      },
      {
        title: 'events.galaxy_cup_carnival_reward_skin',
        content: 'events.galaxy_cup_carnival_reward_skin_desc',
        image: '/images/GC_verdantcosmos.webp'
      },
      {
        title: 'events.galaxy_cup_carnival_reward_frame',
        content: 'events.galaxy_cup_carnival_reward_frame_desc',
        image: '/images/GC_frame.webp'
      },
      {
        title: 'events.galaxy_cup_carnival_reward_kill',
        content: 'events.galaxy_cup_carnival_reward_kill_desc',
        image: '/images/GC_killingeffect.webp'
      },
      {
        title: 'events.galaxy_cup_carnival_reward_chat',
        content: 'events.galaxy_cup_carnival_reward_chat_desc',
        image: '/images/GC_chatframe.webp'
      }
    ],
    proTips: [
      { title: 'events.galaxy_cup_carnival_rule_pass_title', content: 'events.galaxy_cup_carnival_rule_pass_content' },
      { title: 'events.galaxy_cup_carnival_rule_frenzy_title', content: 'events.galaxy_cup_carnival_rule_frenzy_content' },
      { title: 'events.galaxy_cup_carnival_rule_wheel_title', content: 'events.galaxy_cup_carnival_rule_wheel_content' },
      { title: 'events.galaxy_cup_carnival_rule_shop_title', content: 'events.galaxy_cup_carnival_rule_shop_content' },
      { title: 'events.galaxy_cup_carnival_rule_sprint_title', content: 'events.galaxy_cup_sprint_rule_note' }
    ]
  }
];

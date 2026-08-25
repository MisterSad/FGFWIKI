// Detailed Kits (TPS + SLG) for Champions extracted from game localization and code

export const CHAMPIONS_DETAIL = [
  {
    id: 'zora-domini',
    name: 'Zora Dominii',
    code: '10008',
    style: 'KINETIC',
    tier: 'S+',
    keyStat: 'INT',
    tps: {
      skill: 'champions_skills.zora_skill',
      ultimate: 'champions_skills.zora_ult',
      passive: 'champions_skills.zora_passive',
      dash: 'champions_skills.zora_dash'
    },
    slg: [
      'champions_skills.zora_slg_1',
      'champions_skills.zora_slg_2',
      'champions_skills.zora_slg_3',
      'champions_skills.zora_slg_4',
      'champions_skills.zora_slg_5'
    ]
  },
  {
    id: 'killer-bee',
    name: 'Killer Bee',
    code: '10001-kb',
    style: 'KINETIC',
    tier: 'S+',
    keyStat: 'ATK',
    tps: {
      skill: 'champions_skills.lani_skill',
      ultimate: 'champions_skills.lani_ult',
      passive: 'champions_skills.lani_passive',
      dash: 'champions_skills.lani_dash'
    },
    slg: [
      'champions_skills.lani_slg_1',
      'champions_skills.lani_slg_2',
      'champions_skills.lani_slg_3',
      'champions_skills.lani_slg_4'
    ]
  },
  {
    id: 'eva-von-trier',
    name: 'Eva von Trier',
    code: '10011',
    style: 'KINETIC',
    tier: 'S',
    keyStat: 'INT',
    tps: {
      skill: 'champions_skills.eva_skill',
      ultimate: 'champions_skills.eva_ult',
      passive: 'champions_skills.eva_passive',
      dash: 'champions_skills.generic_dash'
    },
    slg: [
      'champions_skills.eva_slg_1',
      'champions_skills.eva_slg_2',
      'champions_skills.eva_slg_3',
      'champions_skills.eva_slg_4',
      'champions_skills.eva_slg_5'
    ]
  },
  {
    id: 'cocoon',
    name: 'Cocoon',
    code: '10012',
    style: 'KINETIC',
    tier: 'A',
    keyStat: 'DEF',
    tps: {
      skill: 'champions_skills.generic_skill',
      ultimate: 'champions_skills.cocoon_ult',
      passive: 'champions_skills.cocoon_passive',
      dash: 'champions_skills.generic_dash'
    },
    slg: [
      'champions_skills.cocoon_slg_1',
      'champions_skills.cocoon_slg_2',
      'champions_skills.cocoon_slg_3',
      'champions_skills.cocoon_slg_4',
      'champions_skills.cocoon_slg_5'
    ]
  },
  {
    id: 'riian-dessos',
    name: 'Riian Dessos',
    code: '10004',
    style: 'KINETIC',
    tier: 'A',
    keyStat: 'INT / ATK',
    tps: {
      skill: 'champions_skills.riian_skill',
      ultimate: 'champions_skills.riian_ult',
      passive: 'champions_skills.riian_passive',
      dash: 'champions_skills.riian_dash'
    },
    slg: [
      'champions_skills.riian_slg_1',
      'champions_skills.riian_slg_2',
      'champions_skills.riian_slg_3',
      'champions_skills.riian_slg_4'
    ]
  },
  {
    id: 'lani-verita',
    name: 'Lani Verita',
    code: '10001',
    style: 'KINETIC',
    tier: 'B+',
    keyStat: 'ATK',
    tps: {
      skill: 'champions_skills.lani_skill',
      ultimate: 'champions_skills.lani_ult',
      passive: 'champions_skills.lani_passive',
      dash: 'champions_skills.lani_dash'
    },
    slg: [
      'champions_skills.lani_slg_1',
      'champions_skills.lani_slg_2',
      'champions_skills.lani_slg_3',
      'champions_skills.lani_slg_4'
    ]
  },

  // ── BEAM ──
  {
    id: 'evan-rogers',
    name: 'Evan Rogers',
    code: '10019',
    style: 'BEAM',
    tier: 'S+',
    keyStat: 'ATK',
    tps: {
      skill: 'champions_skills.evan_skill',
      ultimate: 'champions_skills.evan_ult',
      passive: 'champions_skills.evan_passive',
      dash: 'champions_skills.generic_dash'
    },
    slg: [
      'champions_skills.evan_slg_1',
      'champions_skills.evan_slg_2',
      'champions_skills.evan_slg_3',
      'champions_skills.evan_slg_4',
      'champions_skills.evan_slg_5'
    ]
  },
  {
    id: 'aliya',
    name: 'Aliya',
    code: '10010',
    style: 'BEAM',
    tier: 'A+',
    keyStat: 'INT',
    tps: {
      skill: 'champions_skills.generic_skill',
      ultimate: 'champions_skills.aliya_ult',
      passive: 'champions_skills.aliya_passive',
      dash: 'champions_skills.generic_dash'
    },
    slg: [
      'champions_skills.aliya_slg_1',
      'champions_skills.aliya_slg_2',
      'champions_skills.aliya_slg_3',
      'champions_skills.aliya_slg_4',
      'champions_skills.aliya_slg_5'
    ]
  },
  {
    id: 'doug-rockwell',
    name: 'Doug Rockwell',
    code: '10023',
    style: 'BEAM',
    tier: 'A',
    keyStat: 'DEF',
    tps: {
      skill: 'champions_skills.doug_skill',
      ultimate: 'champions_skills.doug_ult',
      passive: 'champions_skills.doug_passive',
      dash: 'champions_skills.generic_dash'
    },
    slg: [
      'champions_skills.doug_slg_1',
      'champions_skills.doug_slg_2',
      'champions_skills.doug_slg_3',
      'champions_skills.doug_slg_4'
    ]
  },
  {
    id: 'klara',
    name: 'Klara',
    code: '10006',
    style: 'BEAM',
    tier: 'A',
    keyStat: 'INT',
    tps: {
      skill: 'champions_skills.klara_skill',
      ultimate: 'champions_skills.klara_ult',
      passive: 'champions_skills.klara_passive',
      dash: 'champions_skills.klara_dash'
    },
    slg: [
      'champions_skills.klara_slg_1',
      'champions_skills.klara_slg_2',
      'champions_skills.klara_slg_3',
      'champions_skills.klara_slg_4'
    ]
  },
  {
    id: 'lucius-pullo',
    name: 'Lucius Pullo',
    code: '10005',
    style: 'BEAM',
    tier: 'B+',
    keyStat: 'DEF',
    tps: {
      skill: 'champions_skills.lucius_skill',
      ultimate: 'champions_skills.lucius_ult',
      passive: 'champions_skills.lucius_passive',
      dash: 'champions_skills.lucius_dash'
    },
    slg: [
      'champions_skills.lucius_slg_1',
      'champions_skills.lucius_slg_2',
      'champions_skills.lucius_slg_3',
      'champions_skills.lucius_slg_4'
    ]
  },
  {
    id: 'steward-aimes',
    name: 'Steward Aimes',
    code: '10002',
    style: 'BEAM',
    tier: 'B',
    keyStat: 'INT / DEF',
    unreleased: true,
    tps: {
      skill: 'champions_skills.generic_skill',
      ultimate: 'champions_skills.generic_ult',
      passive: 'champions_skills.generic_passive',
      dash: 'champions_skills.generic_dash'
    },
    slg: ['champions_skills.generic_slg_1', 'champions_skills.generic_slg_2']
  },
  {
    id: 'remy-leander',
    name: 'Remy Leander',
    code: '10017',
    style: 'BEAM',
    tier: 'B',
    keyStat: 'ATK',
    unreleased: true,
    tps: {
      skill: 'champions_skills.generic_skill',
      ultimate: 'champions_skills.generic_ult',
      passive: 'champions_skills.generic_passive',
      dash: 'champions_skills.generic_dash'
    },
    slg: ['champions_skills.generic_slg_1', 'champions_skills.generic_slg_2']
  },

  // ── ION ──
  {
    id: 'ajita',
    name: 'Ajita',
    code: '10016',
    style: 'ION',
    tier: 'S+',
    keyStat: 'ATK',
    tps: {
      skill: 'champions_skills.ajita_skill',
      ultimate: 'champions_skills.ajita_ult',
      passive: 'champions_skills.ajita_passive',
      dash: 'champions_skills.generic_dash'
    },
    slg: [
      'champions_skills.ajita_slg_1',
      'champions_skills.ajita_slg_2',
      'champions_skills.ajita_slg_3',
      'champions_skills.ajita_slg_4'
    ]
  },
  {
    id: 'lily',
    name: 'Lily',
    code: '10022',
    style: 'ION',
    tier: 'S',
    keyStat: 'ATK',
    tps: {
      skill: 'champions_skills.lily_skill',
      ultimate: 'champions_skills.lily_ult',
      passive: 'champions_skills.lily_passive',
      dash: 'champions_skills.generic_dash'
    },
    slg: [
      'champions_skills.lily_slg_1',
      'champions_skills.lily_slg_2',
      'champions_skills.lily_slg_3',
      'champions_skills.lily_slg_4'
    ]
  },
  {
    id: 'jodie-beart',
    name: 'Jodie Beart',
    code: '10007',
    style: 'ION',
    tier: 'A+',
    keyStat: 'INT',
    tps: {
      skill: 'champions_skills.jodie_skill',
      ultimate: 'champions_skills.jodie_ult',
      passive: 'champions_skills.jodie_passive',
      dash: 'champions_skills.jodie_dash'
    },
    slg: [
      'champions_skills.jodie_slg_1',
      'champions_skills.jodie_slg_2',
      'champions_skills.jodie_slg_3',
      'champions_skills.jodie_slg_4',
      'champions_skills.jodie_slg_5'
    ]
  },
  {
    id: 'kama-moai',
    name: 'Kama Moai',
    code: '10003',
    style: 'ION',
    tier: 'A',
    keyStat: 'DEF / ATK',
    tps: {
      skill: 'champions_skills.kama_skill',
      ultimate: 'champions_skills.kama_ult',
      passive: 'champions_skills.kama_passive',
      dash: 'champions_skills.kama_dash'
    },
    slg: [
      'champions_skills.kama_slg_1',
      'champions_skills.kama_slg_2',
      'champions_skills.kama_slg_3',
      'champions_skills.kama_slg_4'
    ]
  },
  {
    id: 'phade',
    name: 'Phade',
    code: '10009',
    style: 'ION',
    tier: 'B',
    keyStat: 'DEF',
    tps: {
      skill: 'champions_skills.phade_skill',
      ultimate: 'champions_skills.phade_ult',
      passive: 'champions_skills.phade_passive',
      dash: 'champions_skills.phade_dash'
    },
    slg: [
      'champions_skills.phade_slg_1',
      'champions_skills.phade_slg_2',
      'champions_skills.phade_slg_3',
      'champions_skills.phade_slg_4'
    ]
  },
  {
    id: 'ramos-moai',
    name: 'Ramos Moai',
    code: '10025',
    style: 'ION',
    tier: 'B',
    keyStat: 'DEF',
    unreleased: true,
    tps: {
      skill: 'champions_skills.generic_skill',
      ultimate: 'champions_skills.generic_ult',
      passive: 'champions_skills.generic_passive',
      dash: 'champions_skills.generic_dash'
    },
    slg: ['champions_skills.generic_slg_1', 'champions_skills.generic_slg_2']
  }
];

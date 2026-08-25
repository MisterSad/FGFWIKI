// 16 Champion Weapons and Upgrade Materials (EXP Modules)

export const WEAPON_SERIES = [
  {
    id: 'series-1xx',
    nameKey: 'weapons.series_1xx_title',
    descKey: 'weapons.series_1xx_desc',
    weapons: [
      { id: '10101', nameKey: 'weapons.w10101', tier: 'T1' },
      { id: '10201', nameKey: 'weapons.w10201', tier: 'T1' },
      { id: '10301', nameKey: 'weapons.w10301', tier: 'T1' },
      { id: '11101', nameKey: 'weapons.w11101', tier: 'T1+' },
      { id: '11201', nameKey: 'weapons.w11201', tier: 'T1+' }
    ]
  },
  {
    id: 'series-2xx',
    nameKey: 'weapons.series_2xx_title',
    descKey: 'weapons.series_2xx_desc',
    weapons: [
      { id: '20101', nameKey: 'weapons.w20101', tier: 'T2' },
      { id: '20201', nameKey: 'weapons.w20201', tier: 'T2' },
      { id: '20301', nameKey: 'weapons.w20301', tier: 'T2' },
      { id: '21201', nameKey: 'weapons.w21201', tier: 'T2+' }
    ]
  },
  {
    id: 'series-3xx',
    nameKey: 'weapons.series_3xx_title',
    descKey: 'weapons.series_3xx_desc',
    weapons: [
      { id: '30101', nameKey: 'weapons.w30101', tier: 'T3' },
      { id: '30201', nameKey: 'weapons.w30201', tier: 'T3' },
      { id: '30301', nameKey: 'weapons.w30301', tier: 'T3' },
      { id: '31201', nameKey: 'weapons.w31201', tier: 'T3+' }
    ]
  }
];

export const WEAPON_EXP_MODULES = [
  {
    id: 'mod-exp-1',
    nameKey: 'weapons.exp_mod_1',
    descKey: 'weapons.exp_mod_1_desc',
    size: 'Small',
    color: '#3b82f6'
  },
  {
    id: 'mod-exp-2',
    nameKey: 'weapons.exp_mod_2',
    descKey: 'weapons.exp_mod_2_desc',
    size: 'Medium',
    color: '#a855f7'
  },
  {
    id: 'mod-exp-3',
    nameKey: 'weapons.exp_mod_3',
    descKey: 'weapons.exp_mod_3_desc',
    size: 'Large',
    color: '#f97316'
  }
];

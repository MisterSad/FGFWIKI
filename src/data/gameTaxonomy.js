// ============================================================
// Canonical game taxonomy — extracted from the client's C# code
// (StreamingAssets/HotUpdate/Assembly-CSharp.dll + GalaxyPlay.dll,
//  read as .NET metadata). These are the enums the game itself uses.
//
// Purpose: a single source of truth to keep the wiki's categories
// (rarities, weapon styles, star types, skill slots…) aligned with
// the in-game code. Values are the raw integer enum values.
//
// NOTE: the DLLs only carry the *taxonomy* (categories/ids), never the
// per-item content (hero names, stats, costs, text), which lives in the
// game's encrypted config tables.
// ============================================================

// QualityType — the game's rarity ladder, coded by COLOR (not by name).
// Assembly-CSharp: `QualityType`.
export const GAME_QUALITY = {
  NONE: { value: 0, color: 'none' },
  WHITE: { value: 1, color: 'white' },
  GREEN: { value: 2, color: 'green' },
  BLUE: { value: 3, color: 'blue' },
  PURPLE: { value: 4, color: 'purple' },
  ORANGE: { value: 5, color: 'orange' },
  RED: { value: 6, color: 'red' },
};

// Flagship weapon genres — distinct from combat-ship STYLES (see combatShipsData.js).
// Assembly-CSharp: `FunPlus.Foundation.FlagshipGenres`.
export const GAME_FLAGSHIP_GENRES = {
  ENERGY: 1,
  ION: 2,
  BEAM: 3,
};

// Star / planet surface types on the galaxy map.
// Assembly-CSharp: `FunPlus.Foundation.STAR_COLOR_TYPE`.
export const GAME_STAR_COLOR_TYPE = {
  LAVA: 1,
  GAS: 2,
  DESERT: 3,
  STAR_WHITE: 4,
  NATURAL: 5,
  SPECIAL: 6,
};

// Skill slots (bit flags). Shows the shape of a kit: champion slots plus
// flagship actives/passives. Assembly-CSharp: `FunPlus.Foundation.SKILL_SLOT_TYPE`.
export const GAME_SKILL_SLOT_TYPE = {
  MOVE_JOYSTICK: 1,
  NORMAL_ATK: 2,
  NORMAL_SKILL: 4,
  DASH: 8,
  ULTIMATE: 16,
  CANCEL: 1024,
  FLAGSHIP_ACTIVE_1: 2048,
  FLAGSHIP_ACTIVE_2: 4096,
  FLAGSHIP_PASSIVE_1: 8192,
  FLAGSHIP_PASSIVE_2: 16384,
  FLAGSHIP_PASSIVE_3: 32768,
  FLAGSHIP_FIGHT_BACK: 65536,
};

// Skill targeting indicator shapes. Assembly-CSharp: `SKILL_INDICATOR_TYPE`.
export const GAME_SKILL_INDICATOR_TYPE = {
  CIRCLE: 1,
  SECTOR: 2,
  RECTANGLE: 3,
};

// Per-weapon runtime data fields. Assembly-CSharp: `WeaponDataType`.
export const GAME_WEAPON_DATA_TYPE = {
  Scatter: 1,
  CurBullet: 2,
  MaxBullet: 3,
  Config: 4,
  ProjectileId: 5,
  Muzzle: 6,
};

// Per-skill runtime data fields. Assembly-CSharp: `SkillDataType`.
export const GAME_SKILL_DATA_TYPE = {
  Config: 1,
  CD: 2,
  ChargeStage: 3,
  Duration: 4,
  ComboStageIndex: 5,
  IndicatorPosition: 6,
  SkillLv: 7,
};

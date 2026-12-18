import type { Act2AscensionId, GameState, MaterialBag } from '../types/game';

// ============================================================
// Act II Ascended Class Combat Identities (Stagger / Parry / Combos)
// ============================================================
export interface AscensionCombatPerk {
  id: Act2AscensionId;
  name: string;
  badge: string;
  color: string;
  perkTitle: string;
  perkDesc: string;
  parryStaggerMult: number;
  staggeredDmgMult: number;
  comboBonusMult: number;
  guardHealPct: number;
  guardLightBonus: number;
}

export const ASCENSION_COMBAT_PERKS: Record<Act2AscensionId, AscensionCombatPerk> = {
  knight: {
    id: 'knight',
    name: 'Knight',
    badge: 'VANGUARD',
    color: '#F97316',
    perkTitle: 'Bastion Parry',
    perkDesc: 'Parry deals +50% Stagger damage and triggers a reinforced counter-burst.',
    parryStaggerMult: 1.5,
    staggeredDmgMult: 1.0,
    comboBonusMult: 1.0,
    guardHealPct: 0,
    guardLightBonus: 5,
  },
  assassin: {
    id: 'assassin',
    name: 'Assassin',
    badge: 'EXECUTIONER',
    color: '#A855F7',
    perkTitle: 'Opportunist Rend',
    perkDesc: '+35% REND! combo damage and +20% bonus burst vs Staggered bosses.',
    parryStaggerMult: 1.0,
    staggeredDmgMult: 1.2,
    comboBonusMult: 1.35,
    guardHealPct: 0,
    guardLightBonus: 0,
  },
  cleric: {
    id: 'cleric',
    name: 'Cleric',
    badge: 'WARDEN',
    color: '#22C55E',
    perkTitle: 'Sanctified Guard',
    perkDesc: 'Guard heals 5% max HP, cleanses debuffs, and grants +6 bonus Light charge.',
    parryStaggerMult: 1.0,
    staggeredDmgMult: 1.0,
    comboBonusMult: 1.0,
    guardHealPct: 5,
    guardLightBonus: 6,
  },
  sorcerer: {
    id: 'sorcerer',
    name: 'Sorcerer',
    badge: 'CATALYST',
    color: '#3B82F6',
    perkTitle: 'Arcane Resonance',
    perkDesc: '+30% OVERLOAD! & SHATTER! combo damage and +18% elemental Stagger.',
    parryStaggerMult: 1.0,
    staggeredDmgMult: 1.1,
    comboBonusMult: 1.3,
    guardHealPct: 0,
    guardLightBonus: 0,
  },
};

export function getAscensionCombatPerk(
  ascendedClass?: Act2AscensionId | null
): AscensionCombatPerk | null {
  if (!ascendedClass) return null;
  return ASCENSION_COMBAT_PERKS[ascendedClass] ?? null;
}

// ============================================================
// Chapter-Gated Act II Content Rollout (Anti-Overwhelm Pacing)
// ============================================================
export interface Act2ChapterGateDef {
  chapter: 1 | 2 | 3 | 4;
  title: string;
  regionName: string;
  requiredLevel: number;
  requiredStage: number;
  unlocksLabel: string;
  features: string[];
}

export const ACT2_CHAPTER_GATES: Act2ChapterGateDef[] = [
  {
    chapter: 1,
    title: 'Chapter 1 · Sunforge Gate',
    regionName: 'Canyon Approach',
    requiredLevel: 30,
    requiredStage: 57,
    unlocksLabel: 'Eastern Landing',
    features: ['T2 Gear Drops', 'Ochre Shard', 'Class Ascension'],
  },
  {
    chapter: 2,
    title: 'Chapter 2 · Ironroot Basin',
    regionName: 'Dry-Timber Gorge',
    requiredLevel: 36,
    requiredStage: 77,
    unlocksLabel: 'Mid Terravora',
    features: ['Ironroot Amber', 'Terravora Outpost Dispatches', 'Sand-Caravan Ambushes'],
  },
  {
    chapter: 3,
    title: 'Chapter 3 · Slag Quarry',
    regionName: 'Basalt Ridge',
    requiredLevel: 42,
    requiredStage: 106,
    unlocksLabel: 'Gems Unlock Here',
    features: ['Earth-Born Gem Sockets', 'Slag Quartz & Basalt Core', 'Gem Crafting Station'],
  },
  {
    chapter: 4,
    title: 'Chapter 4 · Sunforge Core',
    regionName: 'Ember Citadel',
    requiredLevel: 50,
    requiredStage: 126,
    unlocksLabel: 'Canyon Finale',
    features: ['Sunforge Relic', 'Mythic+ 4pc Sets', 'Capstone Raid Boss'],
  },
];

export function isAct2ChapterUnlocked(
  state: Pick<GameState, 'terravoraUnlocked' | 'level' | 'highestStage'>,
  chapter: 1 | 2 | 3 | 4
): boolean {
  if (!state.terravoraUnlocked) return false;
  const gate = ACT2_CHAPTER_GATES.find((g) => g.chapter === chapter);
  if (!gate) return false;
  return state.level >= gate.requiredLevel || state.highestStage >= gate.requiredStage;
}

export function isGemsSystemUnlocked(
  state: Pick<GameState, 'terravoraUnlocked' | 'level' | 'highestStage'>
): boolean {
  // Earth-Born Gems are intentionally gated until Terravora Chapter 3!
  return isAct2ChapterUnlocked(state, 3);
}

// ============================================================
// All-Continent Reputation Bars (Every Continent on Astralis)
// ============================================================
export interface ContinentRepDef {
  id: 'water' | 'earth' | 'air' | 'free' | 'fire' | 'light';
  name: string;
  actLabel: string;
  color: string;
  released: boolean;
  perkSummary: string;
}

export const ALL_CONTINENT_REPS: ContinentRepDef[] = [
  {
    id: 'water',
    name: 'Pelagos',
    actLabel: 'Pelagos Isles',
    color: '#38BDF8',
    released: true,
    perkSummary: 'Harbour Trade discounts & Tidal supply caches',
  },
  {
    id: 'earth',
    name: 'Terravora',
    actLabel: 'Canyon Frontier',
    color: '#F59E0B',
    released: true,
    perkSummary: 'Gem crafting discounts & Mythic+ canyon cache',
  },
  {
    id: 'air',
    name: 'Aetheris',
    actLabel: 'Uncharted',
    color: '#A78BFA',
    released: false,
    perkSummary: 'Sky-spire charters (Uncharted Horizon)',
  },
  {
    id: 'free',
    name: 'Vaelor',
    actLabel: 'Uncharted',
    color: '#34D399',
    released: false,
    perkSummary: 'Free-states trade pact (Uncharted Horizon)',
  },
  {
    id: 'fire',
    name: 'Pyrothar',
    actLabel: 'Uncharted',
    color: '#FB7185',
    released: false,
    perkSummary: 'Ashforge mastery (Uncharted Horizon)',
  },
  {
    id: 'light',
    name: 'Solis-Aurelia',
    actLabel: 'Uncharted',
    color: '#FDE047',
    released: false,
    perkSummary: 'Dawn Citadel honor (Uncharted Horizon)',
  },
];

export const REP_MILESTONES = [
  { points: 250, label: 'Allied', bonusLabel: '+5% Gold/EXP', gold: 450, dust: 25, reroll: 0, keys: 0 },
  { points: 500, label: 'Honored', bonusLabel: '-10% Trade Cost', gold: 900, dust: 45, reroll: 2, keys: 1 },
  { points: 1000, label: 'Exalted', bonusLabel: 'Mythic+ Cache & +4% ATK/DEF', gold: 1800, dust: 80, reroll: 3, keys: 2 },
] as const;

export function getContinentRepPoints(state: GameState, continentId: string): number {
  const base = state.continentRep?.[continentId] ?? 0;
  // Seed naturally from liberated towns / siege wins for existing saves
  const bonus =
    continentId === 'water'
      ? (state.reclaimedContinents?.includes('water') ? 250 : 0) +
        (state.townSiegeWins?.['valenport'] ?? 0) * 60 +
        Math.min(200, (state.liberatedNodes?.length ?? 0) * 35)
      : continentId === 'earth'
      ? (state.terravoraUnlocked ? 100 : 0) + (state.townSiegeWins?.['terravora'] ?? 0) * 60
      : 0;
  return Math.min(1000, base + bonus);
}

export function getRepDiscountPct(state: GameState, continentId: string): number {
  return getContinentRepPoints(state, continentId) >= 500 ? 10 : 0;
}

export function getRepExaltedStatBonusPct(state: GameState): number {
  let bonus = 0;
  ALL_CONTINENT_REPS.forEach((c) => {
    if (getContinentRepPoints(state, c.id) >= 1000) bonus += 4;
  });
  return bonus;
}

// ============================================================
// Valenport Harbour Daily Trade (Act I Gold Sink -> Act II Prep)
// ============================================================
export interface HarbourTradeOffer {
  id: string;
  label: string;
  goldCost: number;
  materialKey?: keyof MaterialBag;
  materialAmt?: number;
  rerollTokens?: number;
  relicDust?: number;
  specialPrayerSeals?: number;
  requiresAct2?: boolean;
  color: string;
}

export const HARBOUR_TRADE_OFFERS: HarbourTradeOffer[] = [
  {
    id: 'harbour_ore_crate',
    label: '18× Forging Ore',
    goldCost: 350,
    materialKey: 'ore',
    materialAmt: 18,
    color: '#CBD5E1',
  },
  {
    id: 'harbour_seaglass',
    label: '4× Sea Glass',
    goldCost: 420,
    materialKey: 'seaGlass',
    materialAmt: 4,
    color: '#38BDF8',
  },
  {
    id: 'harbour_reroll',
    label: '2× Reroll Crystal',
    goldCost: 650,
    rerollTokens: 2,
    color: '#C084FC',
  },
  {
    id: 'harbour_dust',
    label: '35× Relic Dust',
    goldCost: 580,
    relicDust: 35,
    color: '#F59E0B',
  },
  {
    id: 'harbour_special_seal',
    label: '1× Special Seal',
    goldCost: 1600,
    specialPrayerSeals: 1,
    requiresAct2: true,
    color: '#F43F5E',
  },
];

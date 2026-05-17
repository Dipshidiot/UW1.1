/**
 * PUFFLET 3D COSMETIC CATALOG — NO CLOTHING RULE ENFORCED
 * All cosmetics are edge-based, particle-based, environmental, or object-orbiter meshes.
 * No hats, shirts, pants, shoes, scarves, gloves, or wearable garments of any kind.
 */

export type CosmeticSlot = 'aura' | 'trail' | 'accessory' | 'background';

export type CosmeticUnlockSource =
  | 'starter'
  | 'streak-3'
  | 'streak-7'
  | 'streak-14'
  | 'streak-30'
  | 'streak-60'
  | 'streak-100'
  | 'daily-weather'
  | 'daily-usage'
  | 'daily-engagement'
  | 'seasonal-winter'
  | 'seasonal-autumn'
  | 'seasonal-spring'
  | 'seasonal-summer'
  | 'level-2'
  | 'level-3';

export interface CosmeticDef {
  id: string;
  name: string;
  slot: CosmeticSlot;
  description: string;
  unlockSource: CosmeticUnlockSource;
  /** Shape IDs that CANNOT use this cosmetic (empty = universal) */
  blockedBy: string[];
  /** Three.js color hex for rendering */
  color: string;
  /** Emission multiplier 0–1 */
  emissive: number;
}

// ─── AURAS ───────────────────────────────────────────────────────────────────

export const AURA_COSMETICS: CosmeticDef[] = [
  {
    id: 'aura-fire',
    name: 'Ember Edge',
    slot: 'aura',
    description: 'Fierce ember crackles tracing hot flame edges.',
    unlockSource: 'streak-7',
    blockedBy: ['weather', 'seasonal-snow'],
    color: '#f97316',
    emissive: 0.7,
  },
  {
    id: 'aura-water',
    name: 'Drip Edge',
    slot: 'aura',
    description: 'Cool droplet beads and drip lines hugging the outline.',
    unlockSource: 'daily-weather',
    blockedBy: ['usage', 'anomaly'],
    color: '#38bdf8',
    emissive: 0.5,
  },
  {
    id: 'aura-leaf',
    name: 'Leaf Edge Drift',
    slot: 'aura',
    description: 'Soft green edge rustle with drifting leaf fragments.',
    unlockSource: 'seasonal-autumn',
    blockedBy: [],
    color: '#4ade80',
    emissive: 0.4,
  },
  {
    id: 'aura-spark',
    name: 'Static Edge',
    slot: 'aura',
    description: 'Electric crackle lines flicker along sharp contours.',
    unlockSource: 'streak-14',
    blockedBy: ['insights'],
    color: '#fbbf24',
    emissive: 0.8,
  },
  {
    id: 'aura-fog',
    name: 'Vapor Edge',
    slot: 'aura',
    description: 'Cold vapor hugging the outline in soft wisps.',
    unlockSource: 'daily-weather',
    blockedBy: ['usage', 'engagement'],
    color: '#d1d5db',
    emissive: 0.2,
  },
  {
    id: 'aura-neon-pulse',
    name: 'Neon Edge Flicker',
    slot: 'aura',
    description: 'Vibrant neon edge streaks with directional signal flicker.',
    unlockSource: 'daily-usage',
    blockedBy: ['weather', 'seasonal-snow'],
    color: '#e879f9',
    emissive: 0.9,
  },
  {
    id: 'aura-star-dust',
    name: 'Golden Dust Field',
    slot: 'aura',
    description: 'Golden dust particles drifting and sparkling near the body.',
    unlockSource: 'streak-30',
    blockedBy: [],
    color: '#fde68a',
    emissive: 0.6,
  },
  {
    id: 'aura-shimmer-ring',
    name: 'Prism Edge Flicker',
    slot: 'aura',
    description: 'Iridescent edge refractions with prismatic flicker.',
    unlockSource: 'level-3',
    blockedBy: ['anomaly'],
    color: '#a78bfa',
    emissive: 0.75,
  },
];

// ─── TRAILS ──────────────────────────────────────────────────────────────────

export const TRAIL_COSMETICS: CosmeticDef[] = [
  {
    id: 'trail-sparkle',
    name: 'Sparkle Trail',
    slot: 'trail',
    description: 'Bright white sparkles fade behind every move.',
    unlockSource: 'starter',
    blockedBy: [],
    color: '#ffffff',
    emissive: 0.8,
  },
  {
    id: 'trail-dust-poof',
    name: 'Dust Poof',
    slot: 'trail',
    description: 'Soft tan dust clouds puff out on movement.',
    unlockSource: 'streak-3',
    blockedBy: [],
    color: '#d4a36a',
    emissive: 0.2,
  },
  {
    id: 'trail-rainbow-streak',
    name: 'Rainbow Streak',
    slot: 'trail',
    description: 'A multi-colour smear of light trailing behind.',
    unlockSource: 'streak-14',
    blockedBy: ['anomaly'],
    color: '#f472b6',
    emissive: 0.7,
  },
  {
    id: 'trail-glitch',
    name: 'Glitch Trail',
    slot: 'trail',
    description: 'Corrupted pixel fragments scatter on movement.',
    unlockSource: 'daily-usage',
    blockedBy: ['weather', 'insights'],
    color: '#6ee7b7',
    emissive: 0.85,
  },
  {
    id: 'trail-leaf-scatter',
    name: 'Leaf Scatter',
    slot: 'trail',
    description: 'Tiny autumn leaves flutter behind.',
    unlockSource: 'seasonal-autumn',
    blockedBy: [],
    color: '#f59e0b',
    emissive: 0.35,
  },
  {
    id: 'trail-snowflake',
    name: 'Snowflake Trail',
    slot: 'trail',
    description: 'Delicate snow crystals drift in your wake.',
    unlockSource: 'seasonal-winter',
    blockedBy: ['usage', 'anomaly'],
    color: '#bae6fd',
    emissive: 0.5,
  },
];

// ─── ACCESSORIES ─────────────────────────────────────────────────────────────

export const ACCESSORY_COSMETICS: CosmeticDef[] = [
  {
    id: 'acc-floating-orb',
    name: 'Signal Core',
    slot: 'accessory',
    description: 'A compact signal node that patrols short orbits nearby.',
    unlockSource: 'starter',
    blockedBy: [],
    color: '#a78bfa',
    emissive: 0.6,
  },
  {
    id: 'acc-tiny-ghost',
    name: 'Tiny Ghost',
    slot: 'accessory',
    description: 'A wispy mini-ghost companion that bobs alongside.',
    unlockSource: 'streak-7',
    blockedBy: [],
    color: '#e0e7ff',
    emissive: 0.4,
  },
  {
    id: 'acc-mini-ufo',
    name: 'Mini UFO',
    slot: 'accessory',
    description: 'A tiny spinning saucer that hovers overhead.',
    unlockSource: 'daily-usage',
    blockedBy: [],
    color: '#6ee7b7',
    emissive: 0.65,
  },
  {
    id: 'acc-floating-book',
    name: 'Floating Book',
    slot: 'accessory',
    description: 'An open book that floats and turns pages.',
    unlockSource: 'level-2',
    blockedBy: ['anomaly'],
    color: '#fde68a',
    emissive: 0.3,
  },
  {
    id: 'acc-halo',
    name: 'Signal Crest',
    slot: 'accessory',
    description: 'Angular light crest that floats above and tracks motion.',
    unlockSource: 'streak-30',
    blockedBy: [],
    color: '#fef3c7',
    emissive: 0.85,
  },
  {
    id: 'acc-leaf-crown',
    name: 'Leaf Crown',
    slot: 'accessory',
    description: 'Leaf shards drifting in a loose crown-like arc above.',
    unlockSource: 'seasonal-spring',
    blockedBy: [],
    color: '#86efac',
    emissive: 0.4,
  },
  {
    id: 'acc-glowing-crystal',
    name: 'Glowing Crystal',
    slot: 'accessory',
    description: 'A prismatic crystal shard that floats and refracts.',
    unlockSource: 'level-3',
    blockedBy: ['anomaly'],
    color: '#c4b5fd',
    emissive: 0.7,
  },
  {
    id: 'acc-tiny-cloud',
    name: 'Tiny Cloud',
    slot: 'accessory',
    description: 'A fluffy cloud fragment bobbing next to the Pufflet.',
    unlockSource: 'daily-weather',
    blockedBy: ['engagement', 'usage'],
    color: '#f8fafc',
    emissive: 0.2,
  },
];

// ─── BACKGROUNDS ─────────────────────────────────────────────────────────────

export const BACKGROUND_COSMETICS: CosmeticDef[] = [
  {
    id: 'bg-cozy-room',
    name: 'Cozy Room',
    slot: 'background',
    description: 'Warm amber lamplight fills the scene.',
    unlockSource: 'starter',
    blockedBy: [],
    color: '#fef3c7',
    emissive: 0.15,
  },
  {
    id: 'bg-starry-night',
    name: 'Starry Night',
    slot: 'background',
    description: 'Deep navy sky scattered with tiny star points.',
    unlockSource: 'streak-7',
    blockedBy: [],
    color: '#1e3a5f',
    emissive: 0.25,
  },
  {
    id: 'bg-foggy-forest',
    name: 'Foggy Forest',
    slot: 'background',
    description: 'Muted greens and rolling mist.',
    unlockSource: 'seasonal-autumn',
    blockedBy: ['usage', 'engagement'],
    color: '#d1fae5',
    emissive: 0.1,
  },
  {
    id: 'bg-neon-grid',
    name: 'Neon Grid',
    slot: 'background',
    description: 'Cyan grid lines on dark — retro energy.',
    unlockSource: 'daily-usage',
    blockedBy: ['weather', 'insights'],
    color: '#0f172a',
    emissive: 0.5,
  },
  {
    id: 'bg-glowing-circle',
    name: 'Glowing Backlight',
    slot: 'background',
    description: 'Directional backlight haze with warm atmospheric spill.',
    unlockSource: 'streak-14',
    blockedBy: [],
    color: '#fffbeb',
    emissive: 0.6,
  },
  {
    id: 'bg-winter',
    name: 'Winter Scene',
    slot: 'background',
    description: 'Icy blue with drifting snow.',
    unlockSource: 'seasonal-winter',
    blockedBy: [],
    color: '#e0f2fe',
    emissive: 0.2,
  },
  {
    id: 'bg-autumn',
    name: 'Autumn Breeze',
    slot: 'background',
    description: 'Warm orange leaves in the air.',
    unlockSource: 'seasonal-autumn',
    blockedBy: [],
    color: '#fef3c7',
    emissive: 0.15,
  },
  {
    id: 'bg-spring',
    name: 'Spring Bloom',
    slot: 'background',
    description: 'Pastel pink and mint petals.',
    unlockSource: 'seasonal-spring',
    blockedBy: [],
    color: '#fdf2f8',
    emissive: 0.2,
  },
  {
    id: 'bg-summer',
    name: 'Summer Sky',
    slot: 'background',
    description: 'Bright sky blue + golden sun haze.',
    unlockSource: 'seasonal-summer',
    blockedBy: [],
    color: '#e0f7fa',
    emissive: 0.25,
  },
];

// ─── SHAPE-SPECIFIC RECOMMENDATIONS ──────────────────────────────────────────

export type ShapeCosmeticRecommendation = {
  aura?: string;
  trail?: string;
  accessory?: string;
  background?: string;
};

export const SHAPE_COSMETIC_RECOMMENDATIONS: Record<string, ShapeCosmeticRecommendation> = {
  weather: { aura: 'aura-fog', trail: 'trail-sparkle', accessory: 'acc-tiny-cloud', background: 'bg-foggy-forest' },
  usage: { aura: 'aura-neon-pulse', trail: 'trail-glitch', accessory: 'acc-mini-ufo', background: 'bg-neon-grid' },
  anomaly: { aura: 'aura-spark', trail: 'trail-glitch', accessory: 'acc-floating-orb', background: 'bg-neon-grid' },
  engagement: {
    aura: 'aura-star-dust',
    trail: 'trail-sparkle',
    accessory: 'acc-halo',
    background: 'bg-glowing-circle',
  },
  insights: {
    aura: 'aura-shimmer-ring',
    trail: 'trail-rainbow-streak',
    accessory: 'acc-glowing-crystal',
    background: 'bg-starry-night',
  },
  'seasonal-snow': {
    aura: 'aura-fog',
    trail: 'trail-snowflake',
    accessory: 'acc-tiny-cloud',
    background: 'bg-winter',
  },
  'seasonal-leaf': { aura: 'aura-leaf', trail: 'trail-leaf-scatter', accessory: 'acc-leaf-crown', background: 'bg-autumn' },
  'seasonal-sun': {
    aura: 'aura-fire',
    trail: 'trail-sparkle',
    accessory: 'acc-halo',
    background: 'bg-summer',
  },
};

// ─── FLAT CATALOG ─────────────────────────────────────────────────────────────

export const ALL_COSMETICS: CosmeticDef[] = [
  ...AURA_COSMETICS,
  ...TRAIL_COSMETICS,
  ...ACCESSORY_COSMETICS,
  ...BACKGROUND_COSMETICS,
];

export const COSMETICS_BY_ID: Record<string, CosmeticDef> = Object.fromEntries(ALL_COSMETICS.map((c) => [c.id, c]));

// ─── STARTER PACK ─────────────────────────────────────────────────────────────

export const STARTER_COSMETIC_IDS: string[] = ALL_COSMETICS.filter((c) => c.unlockSource === 'starter').map((c) => c.id);

// ─── UNLOCK MILESTONE MAP ─────────────────────────────────────────────────────

export const UNLOCK_SOURCE_COSMETICS: Record<CosmeticUnlockSource, string[]> = (() => {
  const map: Record<string, string[]> = {};
  for (const c of ALL_COSMETICS) {
    if (!map[c.unlockSource]) {
      map[c.unlockSource] = [];
    }
    map[c.unlockSource].push(c.id);
  }

  return map as Record<CosmeticUnlockSource, string[]>;
})();

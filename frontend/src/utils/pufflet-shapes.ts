export type PuffletShapeId =
  | 'core'
  | 'weather'
  | 'usage'
  | 'anomaly'
  | 'engagement'
  | 'insights'
  | 'weather-cloud'
  | 'weather-raindrop'
  | 'weather-snowflake'
  | 'weather-sun'
  | 'weather-storm'
  | 'util-water'
  | 'util-electric'
  | 'util-flame'
  | 'util-trash'
  | 'util-wifi'
  | 'seasonal-snow'
  | 'seasonal-leaf'
  | 'seasonal-sun'
  | 'variant-random-14'
  | 'variant-rare-30';

export interface ShapeDefinition {
  id: PuffletShapeId;
  name: string;
  description: string;
  tone: string;
}

export const SHAPE_BODY_COLORS: Partial<Record<PuffletShapeId, { body: string; accent: string; glow: string; bg: string }>> = {
  'weather-cloud':     { body: '#d1d5db', accent: '#9ca3af', glow: '#f3f4f6', bg: '#f0f9ff' },
  'weather-raindrop':  { body: '#38bdf8', accent: '#0284c7', glow: '#bae6fd', bg: '#eff6ff' },
  'weather-snowflake': { body: '#bfdbfe', accent: '#93c5fd', glow: '#eff6ff', bg: '#f0f9ff' },
  'weather-sun':       { body: '#fbbf24', accent: '#f59e0b', glow: '#fef3c7', bg: '#fffbeb' },
  'weather-storm':     { body: '#4b5563', accent: '#fbbf24', glow: '#374151', bg: '#1c1c2e' },
  'util-water':        { body: '#0ea5e9', accent: '#38bdf8', glow: '#bae6fd', bg: '#ecfeff' },
  'util-electric':     { body: '#facc15', accent: '#38bdf8', glow: '#fef9c3', bg: '#fefce8' },
  'util-flame':        { body: '#f97316', accent: '#fbbf24', glow: '#fed7aa', bg: '#fff7ed' },
  'util-trash':        { body: '#22c55e', accent: '#16a34a', glow: '#bbf7d0', bg: '#f0fdf4' },
  'util-wifi':         { body: '#a78bfa', accent: '#06b6d4', glow: '#ede9fe', bg: '#f5f3ff' },
};

export const SHAPE_DEFINITIONS: ShapeDefinition[] = [
  { id: 'core',        name: 'Core Pufflet',    description: 'Soft and round baseline Pufflet.',   tone: 'friendly' },
  { id: 'weather',     name: 'Weather Pufflet', description: 'Cloud-like floaty companion.',        tone: 'calm' },
  { id: 'usage',       name: 'Usage Pufflet',   description: 'Energetic meter-style Pufflet.',     tone: 'energetic' },
  { id: 'anomaly',     name: 'Anomaly Pufflet', description: 'Glitchy but friendly.',              tone: 'jittery' },
  { id: 'engagement',  name: 'Engagement Pufflet', description: 'Bouncy spark-style Pufflet.',     tone: 'excited' },
  { id: 'insights',    name: 'Insights Pufflet', description: 'Crystal-like thoughtful guide.',    tone: 'thoughtful' },
  { id: 'weather-cloud',     name: 'Cloud Pufflet',     description: 'Fluffy white cloud companion.', tone: 'calm' },
  { id: 'weather-raindrop',  name: 'Raindrop Pufflet',  description: 'Blue teardrop buddy.',          tone: 'calm' },
  { id: 'weather-snowflake', name: 'Snowflake Pufflet', description: 'Icy crystalline friend.',       tone: 'calm' },
  { id: 'weather-sun',       name: 'Sun Pufflet',       description: 'Bright yellow sun shape.',      tone: 'bright' },
  { id: 'weather-storm',     name: 'Storm Pufflet',     description: 'Dark stormy companion.',        tone: 'jittery' },
  { id: 'util-water',    name: 'Water Pufflet',    description: 'Smooth blue water droplet.',        tone: 'calm' },
  { id: 'util-electric', name: 'Electric Pufflet', description: 'Neon lightning bolt form.',         tone: 'energetic' },
  { id: 'util-flame',    name: 'Flame Pufflet',    description: 'Orange fire cluster buddy.',        tone: 'energetic' },
  { id: 'util-trash',    name: 'Trash Pufflet',    description: 'Cute little recycler.',             tone: 'friendly' },
  { id: 'util-wifi',     name: 'Wi-Fi Pufflet',    description: 'Signal arc companion.',             tone: 'energetic' },
  { id: 'seasonal-snow', name: 'Snow Pufflet',   description: 'Seasonal winter variant.',            tone: 'calm' },
  { id: 'seasonal-leaf', name: 'Leaf Pufflet',   description: 'Seasonal autumn variant.',            tone: 'friendly' },
  { id: 'seasonal-sun',  name: 'Sun Pufflet',    description: 'Seasonal summer variant.',            tone: 'bright' },
  { id: 'variant-random-14', name: 'Streak Variant', description: 'Random variant: 14-day streak.', tone: 'proud' },
  { id: 'variant-rare-30',   name: 'Rare Variant',   description: 'Rare variant: 30-day streak.',   tone: 'legendary' },
];

export const SHAPE_EMOTION_STYLE: Record<PuffletShapeId, { idle: string; reaction: string; overlay: string }> = {
  core:        { idle: 'gentle bob',    reaction: 'soft cheer',    overlay: 'neutral glow' },
  weather:     { idle: 'floaty drift',  reaction: 'rainbow twirl', overlay: 'mist ring' },
  usage:       { idle: 'pulse beat',    reaction: 'energy burst',  overlay: 'meter glow' },
  anomaly:     { idle: 'tiny jitter',   reaction: 'glitch pop',    overlay: 'fragment flicker' },
  engagement:  { idle: 'quick bounce',  reaction: 'star hop',      overlay: 'spark halo' },
  insights:    { idle: 'slow levitate', reaction: 'prism flash',   overlay: 'refracted bloom' },
  'weather-cloud':     { idle: 'cloud drift',   reaction: 'rain shower',  overlay: 'cloud glow' },
  'weather-raindrop':  { idle: 'teardrop sway', reaction: 'splash burst', overlay: 'ripple ring' },
  'weather-snowflake': { idle: 'crystal spin',  reaction: 'frost flare',  overlay: 'ice shimmer' },
  'weather-sun':       { idle: 'warm pulse',    reaction: 'sunburst',     overlay: 'golden haze' },
  'weather-storm':     { idle: 'storm jitter',  reaction: 'thunder pop',  overlay: 'dark crackle' },
  'util-water':    { idle: 'ripple float', reaction: 'wave splash',  overlay: 'water gloss' },
  'util-electric': { idle: 'volt pulse',   reaction: 'zap burst',    overlay: 'neon arc' },
  'util-flame':    { idle: 'flicker sway', reaction: 'fire burst',   overlay: 'ember glow' },
  'util-trash':    { idle: 'bag wobble',   reaction: 'recycle pop',  overlay: 'green shimmer' },
  'util-wifi':     { idle: 'signal wave',  reaction: 'ping burst',   overlay: 'signal glow' },
  'seasonal-snow': { idle: 'snow drift',  reaction: 'frost sparkle',  overlay: 'winter haze' },
  'seasonal-leaf': { idle: 'leaf sway',   reaction: 'autumn swirl',   overlay: 'amber breeze' },
  'seasonal-sun':  { idle: 'warm float',  reaction: 'sun pop',        overlay: 'golden rays' },
  'variant-random-14': { idle: 'hero sway',  reaction: 'streak burst', overlay: 'milestone shimmer' },
  'variant-rare-30':   { idle: 'royal float', reaction: 'legend flare', overlay: 'rare aura' },
};

export function isCosmeticAllowedForShape(shapeId: PuffletShapeId, cosmeticId: string): boolean {
  if (shapeId === 'core' || shapeId.startsWith('variant-')) return true;

  const isWeatherShape = shapeId === 'weather' || shapeId.startsWith('weather-');
  const isUtilShape = shapeId.startsWith('util-');

  if (cosmeticId === 'aura-fire' && (isWeatherShape || shapeId === 'seasonal-snow')) return false;
  if (cosmeticId === 'aura-water' && (shapeId === 'usage' || shapeId === 'anomaly' || shapeId === 'util-electric')) return false;
  if (cosmeticId === 'aura-spark' && (shapeId === 'insights' || shapeId === 'util-water')) return false;
  if (cosmeticId === 'aura-fog' && (shapeId === 'usage' || shapeId === 'engagement' || shapeId === 'util-electric' || shapeId === 'util-flame')) return false;
  if (cosmeticId === 'aura-neon-pulse' && (isWeatherShape || shapeId === 'seasonal-snow')) return false;
  if (cosmeticId === 'aura-shimmer-ring' && (shapeId === 'anomaly' || shapeId === 'weather-storm')) return false;

  if (cosmeticId === 'trail-rainbow-streak' && (shapeId === 'anomaly' || shapeId === 'weather-storm')) return false;
  if (cosmeticId === 'trail-glitch' && (isWeatherShape || shapeId === 'insights')) return false;
  if (cosmeticId === 'trail-snowflake' && (shapeId === 'usage' || shapeId === 'anomaly' || shapeId === 'util-flame' || shapeId === 'util-electric')) return false;

  if (cosmeticId === 'acc-floating-book' && (shapeId === 'anomaly' || shapeId === 'weather-storm')) return false;
  if (cosmeticId === 'acc-glowing-crystal' && (shapeId === 'anomaly' || shapeId === 'weather-storm')) return false;
  if (cosmeticId === 'acc-tiny-cloud' && (shapeId === 'engagement' || shapeId === 'usage' || shapeId === 'util-electric' || shapeId === 'util-flame')) return false;

  if (cosmeticId === 'bg-foggy-forest' && (shapeId === 'usage' || shapeId === 'engagement' || shapeId === 'util-electric')) return false;
  if (cosmeticId === 'bg-neon-grid' && (isWeatherShape || shapeId === 'insights')) return false;

  return true;
}

export function getSeasonalShape(month: number): PuffletShapeId {
  if (month === 11 || month <= 1) return 'seasonal-snow';
  if (month >= 2 && month <= 4) return 'seasonal-sun';
  return 'seasonal-leaf';
}

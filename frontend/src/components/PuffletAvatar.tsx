import React, { useEffect, useMemo, useRef, useState } from 'react';

import type { PuffletHomeDto } from '../api/endpoints';
import { selectEquippedCosmetics } from '../state/slices/cosmetics.slice';
import { selectPuffletAnimations, selectPuffletChatBubbleQueue } from '../state/slices/pufflet.slice';
import { selectRenderedShape } from '../state/slices/shapes.slice';
import { selectWeatherAnimations } from '../state/slices/weather.slice';
import { selectActiveTheme } from '../state/slices/themes.slice';
import { useAppSelector } from '../state/store';
import type { PuffletShapeId } from '../utils/pufflet-shapes';
import { SHAPE_BODY_COLORS } from '../utils/pufflet-shapes';
import { COSMETICS_BY_ID, SHAPE_COSMETIC_RECOMMENDATIONS } from '../utils/pufflet-cosmetics';

interface PuffletAvatarProps {
  pufflet: PuffletHomeDto['pufflet'] | null;
  size?: 'small' | 'medium' | 'large';
}

const THEME_COLORS: Record<string, { bg: string; body: string; accent: string; glow: string }> = {
  default: { bg: '#fef3c7', body: '#8b7355', accent: '#f59e0b', glow: '#fde68a' },
  ocean: { bg: '#cffafe', body: '#0369a1', accent: '#0ea5e9', glow: '#67e8f9' },
  forest: { bg: '#dcfce7', body: '#15803d', accent: '#65a30d', glow: '#bef264' },
  sunset: { bg: '#fed7aa', body: '#c2410c', accent: '#ea580c', glow: '#fdba74' },
  midnight: { bg: '#1f2937', body: '#60a5fa', accent: '#a78bfa', glow: '#38bdf8' },
};

type GazeState = { x: number; y: number; active: boolean };

type MoodStyle = {
  eyeOpen: number;
  mouth: 'smile' | 'grin' | 'flat' | 'o' | 'soft' | 'sleepy' | 'proud' | 'squiggle';
};

type FaceLayout = {
  eyeGap: number;
  eyeY: number;
  eyeRadius: number;
  pupilRadius: number;
  mouthY: number;
};

const FACE_LAYOUTS: Partial<Record<PuffletShapeId, FaceLayout>> = {
  core: { eyeGap: 24, eyeY: 82, eyeRadius: 11, pupilRadius: 4.2, mouthY: 124 },
  weather: { eyeGap: 24, eyeY: 82, eyeRadius: 11, pupilRadius: 4.2, mouthY: 124 },
  usage: { eyeGap: 24, eyeY: 78, eyeRadius: 10, pupilRadius: 4, mouthY: 120 },
  anomaly: { eyeGap: 24, eyeY: 80, eyeRadius: 10, pupilRadius: 4, mouthY: 121 },
  engagement: { eyeGap: 24, eyeY: 78, eyeRadius: 10.5, pupilRadius: 4, mouthY: 120 },
  insights: { eyeGap: 22, eyeY: 79, eyeRadius: 10.5, pupilRadius: 4, mouthY: 121 },
  'weather-cloud': { eyeGap: 24, eyeY: 80, eyeRadius: 10.5, pupilRadius: 4, mouthY: 122 },
  'weather-raindrop': { eyeGap: 20, eyeY: 114, eyeRadius: 10, pupilRadius: 4, mouthY: 150 },
  'weather-snowflake': { eyeGap: 24, eyeY: 88, eyeRadius: 9.5, pupilRadius: 3.7, mouthY: 128 },
  'weather-sun': { eyeGap: 28, eyeY: 84, eyeRadius: 11, pupilRadius: 4.3, mouthY: 128 },
  'weather-storm': { eyeGap: 22, eyeY: 82, eyeRadius: 10, pupilRadius: 4, mouthY: 126 },
  'util-water': { eyeGap: 20, eyeY: 114, eyeRadius: 10, pupilRadius: 4, mouthY: 150 },
  'util-electric': { eyeGap: 24, eyeY: 82, eyeRadius: 10, pupilRadius: 4, mouthY: 126 },
  'util-flame': { eyeGap: 24, eyeY: 92, eyeRadius: 9.5, pupilRadius: 3.8, mouthY: 136 },
  'util-trash': { eyeGap: 24, eyeY: 96, eyeRadius: 10, pupilRadius: 4, mouthY: 136 },
  'util-wifi': { eyeGap: 22, eyeY: 86, eyeRadius: 9.5, pupilRadius: 3.8, mouthY: 128 },
};

function mixHex(colorA: string, colorB: string, amount: number): string {
  const clampAmount = Math.max(0, Math.min(1, amount));
  const parse = (value: string): [number, number, number] => {
    const hex = value.replace('#', '');
    const normalized = hex.length === 3 ? hex.split('').map((digit) => digit + digit).join('') : hex;
    const parsed = Number.parseInt(normalized, 16);
    return [(parsed >> 16) & 255, (parsed >> 8) & 255, parsed & 255];
  };
  const [r1, g1, b1] = parse(colorA);
  const [r2, g2, b2] = parse(colorB);
  const mix = (start: number, end: number) => Math.round(start + (end - start) * clampAmount);
  return `rgb(${mix(r1, r2)}, ${mix(g1, g2)}, ${mix(b1, b2)})`;
}

function getMoodStyle(mood: string): MoodStyle {
  if (mood.includes('shock')) return { eyeOpen: 1.35, mouth: 'o' };
  if (mood.includes('excite') || mood.includes('happy')) return { eyeOpen: 1.2, mouth: 'grin' };
  if (mood.includes('proud')) return { eyeOpen: 0.82, mouth: 'proud' };
  if (mood.includes('confus') || mood.includes('thinking')) return { eyeOpen: 0.95, mouth: 'soft' };
  if (mood.includes('sleep')) return { eyeOpen: 0.42, mouth: 'sleepy' };
  if (mood.includes('annoy') || mood.includes('mad')) return { eyeOpen: 0.72, mouth: 'flat' };
  if (mood.includes('jitter') || mood.includes('anx')) return { eyeOpen: 1.0, mouth: 'squiggle' };
  if (mood.includes('sad')) return { eyeOpen: 0.72, mouth: 'soft' };
  return { eyeOpen: 0.98, mouth: 'smile' };
}

function getCosmeticRecommendationKey(shape: PuffletShapeId): keyof typeof SHAPE_COSMETIC_RECOMMENDATIONS | null {
  if (shape in SHAPE_COSMETIC_RECOMMENDATIONS) {
    return shape as keyof typeof SHAPE_COSMETIC_RECOMMENDATIONS;
  }

  if (shape.startsWith('weather-')) {
    return 'weather';
  }

  if (shape.startsWith('util-')) {
    return 'usage';
  }

  if (shape.startsWith('seasonal-')) {
    return shape as keyof typeof SHAPE_COSMETIC_RECOMMENDATIONS;
  }

  return null;
}

function shapeBody(shape: PuffletShapeId, body: string, light: string, accent: string, glow: string): React.ReactNode {
  switch (shape) {
    case 'weather-cloud':
      return <path d="M45 120c-17 0-29-12-29-27 0-12 8-22 19-26 2-22 20-39 43-39 15 0 29 7 38 18 4-2 9-3 14-3 19 0 35 14 37 32 14 3 24 15 24 30 0 18-15 33-34 33H45z" fill={body} />;
    case 'weather-raindrop':
    case 'util-water':
      return <path d="M100 20c28 30 44 58 44 88 0 39-25 70-44 70s-44-31-44-70c0-30 16-58 44-88z" fill={body} />;
    case 'weather-snowflake':
      return <path d="M100 22l12 30 31-4-9 30 26 18-26 18 9 30-31-4-12 30-12-30-31 4 9-30-26-18 26-18-9-30 31 4z" fill={body} />;
    case 'weather-sun':
      return <circle cx="100" cy="100" r="50" fill={body} />;
    case 'weather-storm':
      return <path d="M44 116c-17 0-29-12-29-27 0-12 8-22 19-26 3-22 22-39 46-39 16 0 30 7 39 18 4-2 9-3 14-3 19 0 35 14 37 32 14 3 24 15 24 30 0 18-15 33-34 33H44z" fill={body} />;
    case 'util-electric':
      return <path d="M92 14l58 78h-36l18 28-54 86 14-60H62l30-76z" fill={body} />;
    case 'util-flame':
      return <path d="M100 18c18 28 34 42 34 66 0 19-9 29-19 40-10 10-15 22-15 38 0 20-15 38-38 38-25 0-43-19-43-44 0-41 34-52 43-85 7-23 18-40 38-53z" fill={body} />;
    case 'util-trash':
      return <rect x="54" y="54" width="92" height="108" rx="20" fill={body} />;
    case 'util-wifi':
      return <path d="M44 56c34-34 78-34 112 0" fill="none" stroke={body} strokeWidth="16" strokeLinecap="round" />;
    case 'usage':
      return <path d="M100 18l58 48-16 88-42 48-42-48-16-88z" fill={body} />;
    case 'anomaly':
      return <path d="M100 20l54 28 22 54-22 54-54 24-54-24-22-54 22-54z" fill={body} />;
    case 'engagement':
      return <path d="M100 20l22 42 46 6-33 32 8 46-43-23-43 23 8-46-33-32 46-6z" fill={body} />;
    case 'insights':
      return <path d="M100 18l42 52-18 94h-48l-18-94z" fill={body} />;
    case 'core':
    default:
      return <circle cx="100" cy="100" r="60" fill={body} />;
  }
}

function shapeAccent(shape: PuffletShapeId, body: string, light: string, accent: string, glow: string): React.ReactNode {
  switch (shape) {
    case 'weather-sun':
      return (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path key={deg} d="M100 14l7 18h-14z" fill={glow} transform={`rotate(${deg} 100 100)`} />
          ))}
          <circle cx="80" cy="76" r="16" fill={light} opacity="0.34" />
        </g>
      );
    case 'weather-storm':
      return <path d="M110 72l-20 33h17l-11 30 38-41h-17l13-22z" fill={accent} />;
    case 'util-electric':
      return <path d="M94 28l22 34h-16l12 20-28 44 6-30H84l14-32z" fill={glow} opacity="0.9" />;
    case 'util-flame':
      return <path d="M100 52c8 14 18 22 18 38 0 10-4 17-10 24-5 6-9 12-9 20 0 13-9 23-22 23-14 0-24-10-24-24 0-23 20-28 25-48 4-14 10-24 22-33z" fill={light} opacity="0.28" />;
    case 'util-trash':
      return <path d="M80 90h40" stroke={light} strokeWidth="6" strokeLinecap="round" opacity="0.35" />;
    case 'util-wifi':
      return (
        <g>
          <path d="M64 102c21-21 51-21 72 0" fill="none" stroke={body} strokeWidth="16" strokeLinecap="round" />
          <path d="M48 78c30-30 74-30 104 0" fill="none" stroke={body} strokeWidth="16" strokeLinecap="round" />
        </g>
      );
    default:
      return <circle cx="78" cy="70" r="17" fill={light} opacity="0.28" />;
  }
}

function PuffletIllustratedBody({
  shape,
  colors,
  mood,
  gazeRef,
  bubbleFocus,
  tick,
}: {
  shape: PuffletShapeId;
  colors: { body: string; accent: string; glow: string; bg: string };
  mood: string;
  gazeRef: React.MutableRefObject<GazeState>;
  bubbleFocus: boolean;
  tick: number;
}): React.JSX.Element {
  const moodStyle = getMoodStyle(mood);
  const layout = FACE_LAYOUTS[shape] ?? FACE_LAYOUTS.core!;
  const gazeX = bubbleFocus ? gazeRef.current.x * 0.45 : gazeRef.current.x;
  const gazeY = bubbleFocus ? Math.min(gazeRef.current.y, -0.35) : gazeRef.current.y;

  const body = colors.body;
  const light = mixHex(colors.body, '#ffffff', 0.32);
  const accent = colors.accent;
  const glow = colors.glow;
  const openEyes = Math.max(0.2, moodStyle.eyeOpen * Math.max(0.2, 1 - Math.max(0, Math.abs(Math.sin(tick * 0.0018 + 0.6)) - 0.965) / 0.035));

  const mouth = (() => {
    switch (moodStyle.mouth) {
      case 'o':
        return <ellipse cx="100" cy={layout.mouthY} rx="7" ry="10" fill="none" stroke={accent} strokeWidth="4" />;
      case 'flat':
        return <line x1="90" y1={layout.mouthY} x2="110" y2={layout.mouthY} stroke={accent} strokeWidth="4" strokeLinecap="round" />;
      case 'sleepy':
        return <path d={`M92 ${layout.mouthY}c4-5 12-5 16 0`} fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />;
      case 'squiggle':
        return <path d={`M90 ${layout.mouthY}c5-4 8 4 13 0s8-4 13 0`} fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />;
      case 'proud':
        return <path d={`M91 ${layout.mouthY}c5 7 13 7 18 0`} fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />;
      case 'soft':
        return <path d={`M91 ${layout.mouthY}c6 3 12 3 18 0`} fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />;
      case 'grin':
        return <path d={`M89 ${layout.mouthY - 2}c6 9 16 9 22 0`} fill="none" stroke={accent} strokeWidth="4.5" strokeLinecap="round" />;
      case 'smile':
      default:
        return <path d={`M89 ${layout.mouthY - 1}c6 8 16 8 22 0`} fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />;
    }
  })();

  const bodyScale = `translateY(${Math.sin(tick * 0.0022) * 2}px) scale(${1 + 0.02 * Math.sin(tick * 0.0024)}, ${1 - 0.018 * Math.sin(tick * 0.0024)})`;
  const pupilShiftX = gazeX * 6;
  const pupilShiftY = gazeY * 5;

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
      <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <radialGradient id={`pufflet-glow-${shape}`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor={glow} stopOpacity="0.48" />
            <stop offset="100%" stopColor={glow} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`pufflet-body-${shape}`} x1="24%" y1="18%" x2="76%" y2="88%">
            <stop offset="0%" stopColor={light} />
            <stop offset="55%" stopColor={body} />
            <stop offset="100%" stopColor={mixHex(body, '#111827', 0.22)} />
          </linearGradient>
        </defs>
        <g style={{ transform: bodyScale, transformOrigin: '50% 50%' }}>
          <ellipse cx="100" cy="104" rx="72" ry="64" fill={`url(#pufflet-glow-${shape})`} />
          <g>
            {shapeBody(shape, `url(#pufflet-body-${shape})`, light, accent, glow)}
            {shapeAccent(shape, body, light, accent, glow)}
          </g>
          <g>
            <ellipse cx={100 - layout.eyeGap + pupilShiftX} cy={layout.eyeY + pupilShiftY} rx={layout.eyeRadius} ry={layout.eyeRadius * openEyes} fill="#fff" />
            <ellipse cx={100 + layout.eyeGap + pupilShiftX} cy={layout.eyeY + pupilShiftY} rx={layout.eyeRadius} ry={layout.eyeRadius * openEyes} fill="#fff" />
            <circle cx={100 - layout.eyeGap + pupilShiftX * 1.2} cy={layout.eyeY + pupilShiftY} r={layout.pupilRadius} fill={mixHex(body, '#111827', 0.1)} />
            <circle cx={100 + layout.eyeGap + pupilShiftX * 1.2} cy={layout.eyeY + pupilShiftY} r={layout.pupilRadius} fill={mixHex(body, '#111827', 0.1)} />
            <circle cx={96 - layout.eyeGap + pupilShiftX * 1.2} cy={layout.eyeY - 4 + pupilShiftY} r={1.5} fill="#fff" opacity="0.9" />
            <circle cx={104 + layout.eyeGap + pupilShiftX * 1.2} cy={layout.eyeY - 4 + pupilShiftY} r={1.5} fill="#fff" opacity="0.9" />
          </g>
          <g>
            {mood.includes('annoy') ? <path d="M74 68l18-4" stroke="rgba(17,24,39,0.42)" strokeWidth="4" strokeLinecap="round" /> : null}
            {mood.includes('annoy') ? <path d="M108 64l18 4" stroke="rgba(17,24,39,0.42)" strokeWidth="4" strokeLinecap="round" /> : null}
            {mood.includes('confus') ? <path d="M72 64l18 5M110 69l18-5" stroke="rgba(17,24,39,0.32)" strokeWidth="4" strokeLinecap="round" /> : null}
            {!mood.includes('annoy') && !mood.includes('confus') ? <path d="M74 66l18 3M108 69l18-3" stroke="rgba(17,24,39,0.26)" strokeWidth="4" strokeLinecap="round" /> : null}
          </g>
          {mouth}
          <ellipse cx="64" cy={layout.eyeY + 14} rx="10" ry="7" fill="#f472b6" opacity="0.28" />
          <ellipse cx="136" cy={layout.eyeY + 14} rx="10" ry="7" fill="#f472b6" opacity="0.28" />
        </g>
      </svg>
    </div>
  );
}

type CosmeticTheme = 'electric' | 'water' | 'snow' | 'flame' | 'sun' | 'cloud' | 'trash' | 'wifi' | 'tech' | 'neutral';

function getCosmeticTheme(shape: PuffletShapeId): CosmeticTheme {
  if (shape === 'util-electric' || shape === 'usage') return 'electric';
  if (shape === 'util-water' || shape === 'weather-raindrop') return 'water';
  if (shape === 'weather-snowflake' || shape === 'seasonal-snow') return 'snow';
  if (shape === 'util-flame') return 'flame';
  if (shape === 'weather-sun' || shape === 'seasonal-sun') return 'sun';
  if (shape === 'weather-cloud' || shape === 'weather-storm' || shape === 'weather') return 'cloud';
  if (shape === 'util-trash') return 'trash';
  if (shape === 'util-wifi') return 'wifi';
  if (shape === 'anomaly' || shape === 'insights' || shape === 'engagement') return 'tech';
  return 'neutral';
}

function getActiveCosmetics(shape: PuffletShapeId, equipped: Record<string, string>): Record<string, string> {
  const recommendationKey = getCosmeticRecommendationKey(shape);
  const recommendation = recommendationKey ? SHAPE_COSMETIC_RECOMMENDATIONS[recommendationKey] ?? {} : {};
  return {
    aura: equipped.aura ?? recommendation.aura ?? '',
    trail: equipped.trail ?? recommendation.trail ?? '',
    accessory: equipped.accessory ?? recommendation.accessory ?? '',
    background: equipped.background ?? recommendation.background ?? '',
  };
}

function PuffletAmbientEffects({ theme, tick, color }: { theme: CosmeticTheme; tick: number; color: string }): React.JSX.Element {
  const bars = theme === 'flame' ? 4 : theme === 'cloud' ? 6 : 5;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
      {Array.from({ length: bars }).map((_, index) => {
        const x = 18 + index * (64 / Math.max(1, bars - 1));
        const drift = Math.sin(tick * 0.0015 + index * 1.1) * 6;
        const y = 30 + index * 9 + drift;
        const width = theme === 'wifi' ? 20 : 26;
        const height = theme === 'snow' ? 4 : 5;
        return (
          <span
            key={index}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width,
              height,
              background: color,
              opacity: 0.16,
              transform: `translate(-50%, -50%) skewX(${index % 2 === 0 ? -24 : 24}deg)`,
              boxShadow: `0 0 10px ${color}`,
              clipPath: 'polygon(0 0, 100% 18%, 92% 100%, 0 84%)',
            }}
          />
        );
      })}
    </div>
  );
}

function PuffletMotionTrailEffects({ theme, tick, color }: { theme: CosmeticTheme; tick: number; color: string }): React.JSX.Element {
  const trailCount = theme === 'water' || theme === 'snow' ? 5 : 4;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
      {Array.from({ length: trailCount }).map((_, index) => {
        const px = 34 - index * 7;
        const py = 70 + Math.sin(tick * 0.002 + index) * 2;
        const h = theme === 'water' ? 12 : 8;
        return (
          <span
            key={index}
            style={{
              position: 'absolute',
              left: `${px}%`,
              top: `${py}%`,
              width: 16 + index * 2,
              height: h,
              background: color,
              opacity: 0.22 + index * 0.1,
              transform: `translate(-50%, -50%) skewX(${theme === 'electric' ? -28 : -16}deg)`,
              clipPath: theme === 'water' ? 'polygon(30% 0, 70% 0, 100% 100%, 0 100%)' : 'polygon(0 18%, 100% 0, 90% 100%, 0 84%)',
              boxShadow: `0 0 8px ${color}`,
            }}
          />
        );
      })}
    </div>
  );
}

function PuffletParticleEffects({ theme, tick, color }: { theme: CosmeticTheme; tick: number; color: string }): React.JSX.Element {
  const particleCount = theme === 'cloud' ? 10 : 8;
  const particleShape = theme === 'snow' ? 'polygon(50% 0, 65% 35%, 100% 50%, 65% 65%, 50% 100%, 35% 65%, 0 50%, 35% 35%)'
    : theme === 'water' ? 'polygon(50% 0, 74% 36%, 62% 100%, 38% 100%, 26% 36%)'
      : theme === 'electric' ? 'polygon(30% 0, 68% 0, 54% 42%, 78% 42%, 28% 100%, 44% 60%, 20% 60%)'
        : 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)';
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none' }}>
      {Array.from({ length: particleCount }).map((_, index) => {
        const phase = tick * 0.0018 + index * 0.9;
        const left = 50 + Math.cos(phase) * (26 + (index % 3) * 8);
        const top = 50 + Math.sin(phase * 1.22) * (20 + (index % 4) * 5);
        return (
          <span
            key={index}
            style={{
              position: 'absolute',
              left: `${left}%`,
              top: `${top}%`,
              width: 5 + (index % 2),
              height: 5 + (index % 2),
              background: color,
              opacity: 0.25 + (index % 4) * 0.12,
              transform: `translate(-50%, -50%) rotate(${phase * 70}deg)`,
              clipPath: particleShape,
              boxShadow: `0 0 7px ${color}`,
            }}
          />
        );
      })}
    </div>
  );
}

function PuffletEdgeEffects({ theme, tick, color }: { theme: CosmeticTheme; tick: number; color: string }): React.JSX.Element {
  const stroke = theme === 'electric' ? 4 : 3;
  const anim = Math.sin(tick * 0.003) * 5;
  const paths = theme === 'electric'
    ? ['M44 106l12-14 10 10 8-16 11 10 9-14', 'M134 92l11-13 10 9 9-14 12 10']
    : theme === 'water'
      ? ['M52 130l8 12 9-12 7 12 8-12', 'M122 126l8 12 9-12 7 12 8-12']
      : theme === 'snow'
        ? ['M50 82l12 0M56 76l0 12M48 74l16 16M48 90l16-16', 'M138 86l10 0M143 81l0 10M136 79l14 14M136 93l14-14']
        : theme === 'flame'
          ? ['M52 120c10-12 20-14 28-20', 'M120 126c12-10 18-14 28-22']
          : theme === 'wifi'
            ? ['M56 96l12-7 12 7', 'M128 88l10-6 10 6']
            : ['M54 98l10-8 11 8 9-8', 'M122 94l10-7 10 7 8-7'];

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none' }}>
      <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        {paths.map((d, index) => (
          <path
            key={index}
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.45 + 0.2 * Math.sin(tick * 0.004 + index)}
            transform={`translate(${index % 2 === 0 ? -anim * 0.2 : anim * 0.2} ${index % 2 === 0 ? anim * 0.1 : -anim * 0.1})`}
          />
        ))}
      </svg>
    </div>
  );
}

function PuffletOrbiterObjects({ theme, tick, color }: { theme: CosmeticTheme; tick: number; color: string }): React.JSX.Element {
  const orbiterDefs = theme === 'electric'
    ? [{ glyph: '▮▮', color }, { glyph: '⚡', color }, { glyph: '▮', color }]
    : theme === 'water'
      ? [{ glyph: '☂', color }, { glyph: '💧', color }, { glyph: '▾', color }]
      : theme === 'snow'
        ? [{ glyph: '✶', color }, { glyph: '❄', color }, { glyph: '◈', color }]
        : theme === 'flame'
          ? [{ glyph: '✦', color }, { glyph: '▴', color }, { glyph: '✧', color }]
          : theme === 'sun'
            ? [{ glyph: '✶', color }, { glyph: '✦', color }, { glyph: '✹', color }]
            : theme === 'trash'
              ? [{ glyph: '▣', color }, { glyph: '⌁', color }, { glyph: '△', color }]
              : theme === 'wifi'
                ? [{ glyph: '▥', color }, { glyph: '↟', color }, { glyph: '▦', color }]
                : [{ glyph: '▰', color }, { glyph: '✦', color }, { glyph: '▱', color }];

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 6, pointerEvents: 'none' }}>
      {orbiterDefs.map((orbiter, index) => {
        const a = tick * 0.0015 + index * 2.2;
        const left = 50 + Math.cos(a) * 31;
        const top = 48 + Math.sin(a * 1.18) * 22;
        return (
          <span
            key={index}
            style={{
              position: 'absolute',
              left: `${left}%`,
              top: `${top}%`,
              minWidth: 16,
              height: 16,
              padding: '1px 2px',
              fontSize: 12,
              fontWeight: 800,
              color: orbiter.color,
              background: 'rgba(15,23,42,0.14)',
              transform: `translate(-50%, -50%) rotate(${Math.sin(a) * 20}deg)`,
              textAlign: 'center',
              clipPath: 'polygon(8% 0, 100% 10%, 92% 100%, 0 90%)',
              boxShadow: `0 4px 8px rgba(0,0,0,0.18), 0 0 10px ${orbiter.color}`,
            }}
          >
            {orbiter.glyph}
          </span>
        );
      })}
    </div>
  );
}

function PuffletExpressionBurst({ mood, tick, color }: { mood: string; tick: number; color: string }): React.JSX.Element | null {
  const burst = mood.includes('confus')
    ? '?'
    : mood.includes('shock')
      ? '!'
      : mood.includes('happy') || mood.includes('excite')
        ? '♥'
        : mood.includes('annoy')
          ? '!!'
          : mood.includes('proud')
            ? '★'
            : null;
  if (!burst) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 7, pointerEvents: 'none' }}>
      <span
        style={{
          position: 'absolute',
          left: '72%',
          top: '20%',
          fontSize: 20,
          fontWeight: 900,
          color,
          transform: `translate(-50%, -50%) skewX(-12deg) translateY(${Math.sin(tick * 0.004) * 4}px)`,
          textShadow: `0 0 8px ${color}`,
        }}
      >
        {burst}
      </span>
    </div>
  );
}

export function PuffletAvatar({ pufflet, size = 'large' }: PuffletAvatarProps): React.JSX.Element {
  const activeThemeId = useAppSelector(selectActiveTheme);
  const shape = useAppSelector(selectRenderedShape);
  const puffletAnimations = useAppSelector(selectPuffletAnimations);
  const weatherAnimations = useAppSelector(selectWeatherAnimations);
  const chatBubbleQueue = useAppSelector(selectPuffletChatBubbleQueue);
  const equipped = useAppSelector(selectEquippedCosmetics);

  const mood = pufflet?.mood ?? 'calm';
  const baseColors = THEME_COLORS[activeThemeId] || THEME_COLORS.default;
  const colors = useMemo(() => {
    const override = SHAPE_BODY_COLORS[shape];
    return override ? { ...baseColors, ...override } : baseColors;
  }, [baseColors, shape]);

  const sceneAnimations = useMemo(() => [...puffletAnimations, ...weatherAnimations], [puffletAnimations, weatherAnimations]);
  const bubbleFocus = chatBubbleQueue.length > 0;
  const gazeRef = useRef<GazeState>({ x: 0, y: 0, active: false });
  const frameRef = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(() => Date.now());
  const equippedCosmetics = useAppSelector(selectEquippedCosmetics);
  const theme = getCosmeticTheme(shape);
  const activeCosmetics = getActiveCosmetics(shape, equippedCosmetics);
  const cosmeticColor = (
    COSMETICS_BY_ID[activeCosmetics.accessory]?.color
    || COSMETICS_BY_ID[activeCosmetics.aura]?.color
    || COSMETICS_BY_ID[activeCosmetics.trail]?.color
    || COSMETICS_BY_ID[activeCosmetics.background]?.color
    || colors.accent
  );

  useEffect(() => {
    const timer = window.setInterval(() => setTick(Date.now()), 60);
    return () => window.clearInterval(timer);
  }, []);

  const sizeMap = {
    small: { width: 180, height: 160 },
    medium: { width: 250, height: 210 },
    large: { width: 320, height: 280 },
  } as const;

  const dims = sizeMap[size];

  const updateGaze = (clientX: number, clientY: number): void => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    gazeRef.current = {
      x: Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width - 0.5) * 2)),
      y: Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height - 0.5) * 2)),
      active: true,
    };
  };

  const hasAnimationBurst = sceneAnimations.length > 0;

  return (
    <div
      ref={frameRef}
      style={{
        width: dims.width,
        height: dims.height,
        borderRadius: 20,
        overflow: 'visible',
        background: 'transparent',
        position: 'relative',
        touchAction: 'none',
      }}
      onPointerMove={(event) => updateGaze(event.clientX, event.clientY)}
      onPointerDown={(event) => updateGaze(event.clientX, event.clientY)}
      onPointerLeave={() => {
        gazeRef.current.active = false;
      }}
      onTouchMove={(event) => {
        const touch = event.touches[0];
        if (touch) updateGaze(touch.clientX, touch.clientY);
      }}
      onTouchEnd={() => {
        gazeRef.current.active = false;
      }}
    >
      <PuffletAmbientEffects theme={theme} tick={tick} color={mixHex(cosmeticColor, '#ffffff', 0.12)} />
      <PuffletMotionTrailEffects theme={theme} tick={tick} color={mixHex(cosmeticColor, '#111827', 0.06)} />
      <PuffletParticleEffects theme={theme} tick={tick} color={mixHex(cosmeticColor, '#ffffff', 0.22)} />
      <PuffletIllustratedBody shape={shape} colors={{ body: colors.body, accent: colors.accent, glow: colors.glow, bg: colors.bg }} mood={mood} gazeRef={gazeRef} bubbleFocus={bubbleFocus} tick={tick} />
      <PuffletEdgeEffects theme={theme} tick={tick} color={mixHex(cosmeticColor, '#ffffff', 0.15)} />
      <PuffletOrbiterObjects theme={theme} tick={tick} color={cosmeticColor} />
      <PuffletExpressionBurst mood={mood} tick={tick} color={hasAnimationBurst ? colors.accent : mixHex(cosmeticColor, '#ffffff', 0.18)} />
    </div>
  );
}
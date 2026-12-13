import React from 'react';
import {interpolate, Easing} from 'remotion';

// Shared pieces of the Render Lab look (v2, adopted by Saud on 2026-12-13).
export const GOLD = '#e3c37c';
export const GOLD2 = '#b9995a';
export const GOLDHI = '#f6e2ac';
export const WHITE = '#f4f1ea';
export const MUTED = '#8f897c';
export const INK = '#141210';
export const MONO = '"DejaVu Sans Mono", ui-monospace, monospace';
export const AR = 'Tajawal';
export const cl = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
export const ease = Easing.bezier(0.2, 0.8, 0.2, 1);
export const io = Easing.inOut(Easing.cubic);
export const back = Easing.out(Easing.back(1.8));
export const p = (t: number, a: number, d: number, e: (n: number) => number = ease) => interpolate(t, [a, a + d], [0, 1], {...cl, easing: e});
export const card: React.CSSProperties = {
  position: 'absolute',
  background: 'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.018))',
  border: '1.5px solid rgba(255,255,255,0.1)',
  borderRadius: 30,
  boxShadow: '0 40px 90px rgba(0,0,0,0.55)',
};
export const mono = (size = 20, color = MUTED): React.CSSProperties => ({fontFamily: MONO, fontSize: size, letterSpacing: size * 0.2, color});
export const ar = (size: number, weight = 700, color = WHITE): React.CSSProperties => ({direction: 'rtl', fontFamily: AR, fontWeight: weight, fontSize: size, color, whiteSpace: 'nowrap'});
export const Chip: React.FC<{k: number; style?: React.CSSProperties; children: React.ReactNode}> = ({k, style, children}) => (
  <div style={{position: 'absolute', padding: '4px 20px', borderRadius: 20, background: GOLD, color: INK, ...ar(26, 800, INK), opacity: Math.min(1, Math.max(0, k * 2)), transform: `scale(${0.6 + 0.4 * Math.max(0, k)})`, boxShadow: '0 0 30px rgba(227,195,124,0.45)', ...style}}>{children}</div>
);
// A simple product: a jar drawn in the accent colour.
export const Jar: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={w * 1.25} viewBox="0 0 200 250">
    <defs>
      <linearGradient id="jarG" x1="0" x2="1">
        <stop offset="0" stopColor="#8a7442" />
        <stop offset="0.3" stopColor="#f6e2ac" />
        <stop offset="0.62" stopColor="#d9b869" />
        <stop offset="1" stopColor="#7d6b3c" />
      </linearGradient>
    </defs>
    <rect x="28" y="62" width="144" height="170" rx="36" fill="url(#jarG)" />
    <rect x="40" y="24" width="120" height="44" rx="10" fill="#26231e" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
    <ellipse cx="100" cy="150" rx="46" ry="38" fill="#f4f1ea" />
    <path d="M100 128 L118 139 V161 L100 172 L82 161 V139 Z" fill="none" stroke="#141210" strokeWidth="5" strokeLinejoin="round" />
    <rect x="42" y="78" width="12" height="130" rx="6" fill="#fff" opacity="0.4" />
  </svg>
);

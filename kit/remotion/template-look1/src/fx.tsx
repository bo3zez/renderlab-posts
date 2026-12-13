import React from 'react';
import {interpolate, Easing, random} from 'remotion';

// Shared motion helpers only: timing, placement, gradients and three small effects.
// The objects of a reel are NOT kept here: every reel draws its own, in its own icons.tsx (see README, "Every reel is different").
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const out3 = Easing.bezier(0.16, 1, 0.3, 1);
export const back = Easing.bezier(0.34, 1.56, 0.64, 1);
export const io = Easing.inOut(Easing.cubic);
export const p = (t: number, a: number, d: number, e: (n: number) => number = out3) => interpolate(t, [a, a + d], [0, 1], {...clamp, easing: e});
// 0 before a, then overshoots and settles at 1.
export const pop = (t: number, a: number, d = 0.5) => (t < a ? 0 : interpolate(t, [a, a + d], [0, 1], {...clamp, easing: back}));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const rnd = (i: number, salt = 'r') => random(`${salt}-${i}`);
export const GOLD = {hi: '#ecd9a4', mid: '#b9a572', lo: '#7d6b3c'};

// Gradients used by every drawing; rendered once at the root.
export const Defs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      <linearGradient id="goldG" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f3e3b4" />
        <stop offset="0.5" stopColor="#b9a572" />
        <stop offset="1" stopColor="#7d6b3c" />
      </linearGradient>
      <linearGradient id="goldBand" x1="0" x2="1">
        <stop offset="0" stopColor="#6f5f33" />
        <stop offset="0.2" stopColor="#f3e3b4" />
        <stop offset="0.5" stopColor="#b9a572" />
        <stop offset="0.85" stopColor="#8a7742" />
        <stop offset="1" stopColor="#5d4f2a" />
      </linearGradient>
      <linearGradient id="canD" x1="0" x2="1">
        <stop offset="0" stopColor="#060606" />
        <stop offset="0.18" stopColor="#474747" />
        <stop offset="0.42" stopColor="#1e1e1e" />
        <stop offset="0.78" stopColor="#111" />
        <stop offset="1" stopColor="#000" />
      </linearGradient>
      <linearGradient id="canL" x1="0" x2="1">
        <stop offset="0" stopColor="#a39b85" />
        <stop offset="0.18" stopColor="#fffaf0" />
        <stop offset="0.5" stopColor="#ece6d8" />
        <stop offset="0.85" stopColor="#c4bba4" />
        <stop offset="1" stopColor="#8f8873" />
      </linearGradient>
      <linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c9b47c" stopOpacity="0.55" />
        <stop offset="1" stopColor="#c9b47c" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

export const At: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `translate(-50%,-50%) scale(${s}) rotate(${r}deg)`}}>{children}</div>
);

export const Sparkle: React.FC<{x: number; y: number; s: number; r?: number; fill: string; o?: number}> = ({x, y, s, r = 0, fill, o = 1}) => (
  <path d="M0 -1 C.08 -.32 .32 -.08 1 0 C.32 .08 .08 .32 0 1 C-.08 .32 -.32 .08 -1 0 C-.32 -.08 -.08 -.32 0 -1Z" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={fill} opacity={o} />
);

// Lines shooting out from a point. k 0..1.
export const Burst: React.FC<{x: number; y: number; k: number; n?: number; r0?: number; r1?: number; colors: string[]; w?: number}> = ({x, y, k, n = 16, r0 = 120, r1 = 420, colors, w = 10}) => {
  if (k <= 0 || k >= 1) return null;
  const e = 1 - (1 - k) ** 3;
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2 + 0.2;
        const len = 0.45 + 0.55 * rnd(i, 'bl');
        const a1 = r0 + (r1 - r0) * e * len;
        const a0 = r0 + (r1 - r0) * Math.max(0, e - 0.35) * len;
        return <line key={i} x1={x + Math.cos(a) * a0} y1={y + Math.sin(a) * a0} x2={x + Math.cos(a) * a1} y2={y + Math.sin(a) * a1} stroke={colors[i % colors.length]} strokeWidth={w * (1 - k * 0.6)} strokeLinecap="round" opacity={1 - k * k} />;
      })}
    </g>
  );
};

// Shockwave rings from time `from`, repeating every `every` seconds when set.
export const Rings: React.FC<{t: number; from: number; x: number; y: number; c: string; r0?: number; dr?: number; n?: number; dur?: number; every?: number; w?: number}> = ({t, from, x, y, c, r0 = 60, dr = 260, n = 2, dur = 0.9, every, w = 10}) => {
  if (t < from) return null;
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        let d = t - from - i * 0.16;
        if (every) d = ((d % every) + every) % every;
        const k = d / dur;
        if (d < 0 || k >= 1) return null;
        const e = 1 - (1 - k) ** 3;
        return <circle key={i} cx={x} cy={y} r={r0 + dr * e} fill="none" stroke={c} strokeWidth={w * (1 - k)} opacity={1 - k} />;
      })}
    </g>
  );
};

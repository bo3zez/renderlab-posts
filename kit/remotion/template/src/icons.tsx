import React from 'react';
import {interpolate, Easing} from 'remotion';
import type {Theme} from './theme';

// Every icon is a 400x400 line drawing that ACTS OUT the phrase and keeps moving.
// Props: t = current second, start/end = scene range, cue(i, fallbackWordIndex) = second a cue word is spoken.
export type IconProps = {t: number; start: number; end: number; theme: Theme; cue: (i: number, fallback: number) => number};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const out3 = Easing.bezier(0.16, 1, 0.3, 1);
const back = Easing.bezier(0.34, 1.56, 0.64, 1);
const p = (t: number, a: number, d: number, e = out3) => interpolate(t, [a, a + d], [0, 1], {...clamp, easing: e});
const S = {fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 7} as const;
// Draw-on line: pathLength=1 with a dash offset.
const draw = (k: number) => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - k});

const Phone: React.FC<{c: string; k: number}> = ({c, k}) => (
  <g stroke={c} {...S}>
    <rect x="105" y="20" width="190" height="360" rx="26" {...draw(k)} />
    <path d="M170 44 H230" {...draw(k)} />
  </g>
);
const Bottle: React.FC<{ink: string; gold: string; k: number}> = ({ink, gold, k}) => (
  <g {...S}>
    <rect stroke={ink} x="-78" y="-84" width="156" height="234" rx="14" {...draw(k)} />
    <path stroke={ink} d="M-22 -84 V-104 M22 -84 V-104" {...draw(k)} />
    <rect stroke={ink} x="-34" y="-150" width="68" height="46" rx="6" {...draw(k)} />
    <rect stroke={gold} x="-40" y="-6" width="80" height="62" rx="6" {...draw(k)} />
    <path stroke={gold} d="M-20 16 H20 M-20 34 H20" {...draw(k)} />
  </g>
);
const Pulse: React.FC<{t: number; from: number; cx: number; cy: number; c: string}> = ({t, from, cx, cy, c}) => {
  if (t < from) return null;
  const k = ((t - from) % 1.1) / 1.1;
  return <circle cx={cx} cy={cy} r={44 + k * 70} stroke={c} fill="none" strokeWidth={5} opacity={0.7 * (1 - k)} />;
};

// Phone with a dull video and a gold ring that drains: the viewer's patience running out.
const Timer: React.FC<IconProps> = ({t, start, end, theme}) => {
  const k = p(t, start, 0.5);
  const drain = interpolate(t, [start + 0.6, end - 0.05], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return (
    <svg viewBox="0 0 400 400" style={{overflow: 'visible', width: '100%', height: '100%'}}>
      <Phone c={theme.ink} k={k} />
      <g stroke={theme.dim} {...S} opacity={1 - 0.35 * drain}>
        <rect x="126" y="110" width="148" height="190" rx="12" {...draw(k)} />
        <path d="M184 176 L224 203 L184 230 Z" {...draw(k)} />
        <path d="M146 264 H254 M146 282 H214" {...draw(k)} />
      </g>
      <circle cx="200" cy="203" r="58" transform="rotate(-90 200 203)" stroke={theme.gold} fill="none" strokeWidth={10} strokeLinecap="round" {...draw(Math.min(k, 1 - drain))} />
    </svg>
  );
};

// A strong shot pops into the phone and holds attention. cue[0] = the hit word.
const Hook: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const k = p(t, start, 0.4);
  const hit = cue(0, 0);
  const pop = t >= hit ? interpolate(t, [hit, hit + 0.45], [0.4, 1], {...clamp, easing: back}) : 0;
  return (
    <svg viewBox="0 0 400 400" style={{overflow: 'visible', width: '100%', height: '100%', scale: String(1 + (t >= hit ? 0.06 * p(t, hit, 0.4, back) : 0))}}>
      <Phone c={theme.ink} k={k} />
      <g style={{transformOrigin: '200px 205px', scale: String(pop)}} opacity={t >= hit ? 1 : 0}>
        <rect x="126" y="110" width="148" height="190" rx="12" stroke={theme.gold} fill={theme.bg} strokeWidth={7} />
        <g transform="translate(200,210) scale(0.42)">
          <Bottle ink={theme.ink} gold={theme.gold} k={p(t, hit + 0.08, 0.45)} />
        </g>
      </g>
      <path d="M312 92 L340 64 M326 150 H362 M276 70 V34" stroke={theme.gold} {...S} strokeWidth={6} {...draw(p(t, cue(1, 0), 0.3))} />
      <Pulse t={t} from={hit + 0.2} cx={200} cy={205} c={theme.gold} />
    </svg>
  );
};

// Product draws itself, sways, then gold brackets lock onto it. cue[0] = lock, cue[1] = sparks.
const Focus: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const lock = cue(0, 0);
  const sway = interpolate(t, [lock - 0.5, lock], [1, 0], clamp);
  const corners: [string, number, number][] = [
    ['M40 110 V40 H110', -1, -1],
    ['M290 40 H360 V110', 1, -1],
    ['M360 290 V360 H290', 1, 1],
    ['M110 360 H40 V290', -1, 1],
  ];
  return (
    <svg viewBox="0 0 400 400" style={{overflow: 'visible', width: '100%', height: '100%'}}>
      <g style={{transformOrigin: '200px 205px', rotate: `${Math.sin((t - start) * 7) * 7 * sway}deg`, translate: `${Math.sin((t - start) * 5) * 16 * sway}px 0`, scale: String(1 + 0.04 * p(t, lock, 0.5))}}>
        <g transform="translate(200,205)">
          <Bottle ink={theme.ink} gold={theme.gold} k={p(t, start, 0.9, Easing.inOut(Easing.cubic))} />
        </g>
      </g>
      {corners.map(([d, dx, dy], i) => {
        const k = t >= lock ? interpolate(t, [lock + i * 0.05, lock + i * 0.05 + 0.4], [0, 1], {...clamp, easing: back}) : 0;
        return <path key={i} d={d} stroke={theme.gold} {...S} opacity={t >= lock ? 1 : 0} style={{translate: `${dx * (1 - k) * 70}px ${dy * (1 - k) * 70}px`}} />;
      })}
      <path d="M372 8 L398 -18 M388 60 H420 M340 -8 V-40" stroke={theme.gold} {...S} strokeWidth={6} {...draw(p(t, cue(1, 0) + 0.1, 0.3))} />
    </svg>
  );
};

// A mark slides to the end of a timeline: "keep it for the end". cue[0] = start moving, cue[1] = lands.
const Tail: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const k = p(t, start, 0.5);
  const move = interpolate(t, [cue(0, 0), cue(0, 0) + 0.75], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const land = cue(1, 0);
  const s = t >= land ? 1 + 0.3 * p(t, land, 0.4, back) : 1;
  return (
    <svg viewBox="0 0 400 400" style={{overflow: 'visible', width: '100%', height: '100%'}}>
      <g stroke={theme.dim} {...S}>
        <path d="M350 215 H50" strokeWidth={6} {...draw(k)} />
        <path d="M350 195 V235 M50 195 V235" {...draw(k)} />
      </g>
      <g stroke={theme.ink} {...S}>
        {[268, 178, 88].map((x) => (
          <rect key={x} x={x} y="110" width="74" height="62" rx="10" {...draw(k)} />
        ))}
      </g>
      <Pulse t={t} from={land + 0.1} cx={50} cy={215} c={theme.gold} />
      <g transform={`translate(${350 - 300 * move},215) scale(${s})`} stroke={theme.gold} {...S}>
        <circle r="28" fill={theme.bg} />
        <path d="M0 -15 L15 0 L0 15 L-15 0 Z" />
      </g>
    </svg>
  );
};

export const ICONS: Record<string, React.FC<IconProps>> = {timer: Timer, hook: Hook, focus: Focus, tail: Tail};

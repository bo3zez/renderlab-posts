import React from 'react';
import type {Theme} from './theme';
import {out3, io, p, pop, lerp, rnd, Rings, Sparkle} from './fx';

// Reel of 2026-12-13, "لا تبدأ إعلانك باللوغو". One world: two street billboards and passers-by shown as pins.
// The left board opens with an emblem and people walk past; the right board opens with the product and they stop.
export type IconProps = {t: number; start: number; end: number; theme: Theme; cue: (i: number, fallback: number) => number};
const full: React.CSSProperties = {position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible'};
const LX = 290;
const RX = 790;
const GY = 730;
// A light that stutters on.
const flick = (t: number, at: number) => (t < at ? 0 : t - at < 0.3 ? (Math.sin((t - at) * 70) > 0 ? 1 : 0.3) : 1);

const World: React.FC<{theme: Theme; cx: number; cy: number; s: number; children?: React.ReactNode}> = ({theme, cx, cy, s, children}) => (
  <svg viewBox="0 0 1080 800" style={full}>
    <defs>
      <radialGradient id="glowG">
        <stop offset="0" stopColor="#f3e3b4" stopOpacity="0.55" />
        <stop offset="1" stopColor="#f3e3b4" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="coneG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff7dd" stopOpacity="0.8" />
        <stop offset="1" stopColor="#fff7dd" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="poleG" x1="0" x2="1">
        <stop offset="0" stopColor="#5a5a5a" />
        <stop offset="1" stopColor="#141414" />
      </linearGradient>
      <radialGradient id="bFaceD" cx="0.5" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#443c25" />
        <stop offset="1" stopColor="#151515" />
      </radialGradient>
      <linearGradient id="bFaceC" x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stopColor="#fffaf0" />
        <stop offset="1" stopColor="#d6ccb3" />
      </linearGradient>
      <linearGradient id="cupG" x1="0" x2="1">
        <stop offset="0" stopColor="#070707" />
        <stop offset="0.2" stopColor="#4c4c4c" />
        <stop offset="0.45" stopColor="#202020" />
        <stop offset="0.8" stopColor="#111" />
        <stop offset="1" stopColor="#000" />
      </linearGradient>
    </defs>
    <g transform={`translate(540 400) scale(${s}) translate(${-cx} ${-cy})`}>
      {[[-260, 150, 330], [-80, 110, 210], [470, 130, 270], [560, 90, 180], [1010, 150, 300], [1190, 120, 220]].map(([x, w, h], i) => (
        <rect key={i} x={x} y={GY - h} width={w} height={h} fill={theme.ink} opacity={0.055} />
      ))}
      <line x1={-600} y1={GY} x2={1700} y2={GY} stroke={theme.dim} strokeWidth={6} opacity={0.7} />
      <line x1={-600} y1={GY + 26} x2={1700} y2={GY + 26} stroke={theme.dim} strokeWidth={4} strokeDasharray="40 46" opacity={0.35} />
      {children}
    </g>
  </svg>
);

// A billboard on two legs with three lamps. lit 0..1; children are drawn on its face.
const Board: React.FC<{x: number; lit: number; kind: 'dark' | 'cream'; children?: React.ReactNode}> = ({x, lit, kind, children}) => {
  const fx = x - 200;
  const fy = 80;
  return (
    <g>
      {lit > 0 ? <ellipse cx={x} cy={330} rx={350} ry={380} fill="url(#glowG)" opacity={0.6 * lit} /> : null}
      <rect x={x - 130} y={560} width={26} height={GY - 560} fill="url(#poleG)" />
      <rect x={x + 104} y={560} width={26} height={GY - 560} fill="url(#poleG)" />
      <rect x={fx - 16} y={fy - 16} width={432} height={512} rx={30} fill="#0b0b0b" stroke={lit > 0.5 ? 'url(#goldBand)' : '#4a4a4a'} strokeWidth={10} />
      <rect x={fx + 8} y={fy + 8} width={384} height={464} rx={16} fill="#1b1b1b" />
      <rect x={fx + 8} y={fy + 8} width={384} height={464} rx={16} fill={kind === 'cream' ? 'url(#bFaceC)' : 'url(#bFaceD)'} opacity={lit} />
      <clipPath id={`face${x}`}>
        <rect x={fx + 8} y={fy + 8} width={384} height={464} rx={16} />
      </clipPath>
      <g clipPath={`url(#face${x})`}>{children}</g>
      {[-120, 0, 120].map((dx) => (
        <g key={dx}>
          <line x1={x + dx} y1={fy - 16} x2={x + dx} y2={fy - 44} stroke="#666" strokeWidth={6} />
          <rect x={x + dx - 24} y={fy - 60} width={48} height={18} rx={7} fill="#2a2a2a" stroke="#777" strokeWidth={3} />
          <circle cx={x + dx} cy={fy - 40} r={8} fill="#fff7dd" opacity={lit} />
          {lit > 0 ? <polygon points={`${x + dx - 12},${fy - 38} ${x + dx + 12},${fy - 38} ${x + dx + 78},${fy + 320} ${x + dx - 78},${fy + 320}`} fill="url(#coneG)" opacity={0.32 * lit} /> : null}
        </g>
      ))}
    </g>
  );
};

// A generic emblem (stands for "a logo"; it is nobody's logo). turn = angle of its slow spin.
const Emblem: React.FC<{x: number; y: number; s: number; turn?: number; r?: number; o?: number; ink?: boolean}> = ({x, y, s, turn = 0, r = 0, o = 1, ink = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * Math.cos(turn)} ${s})`} opacity={o}>
    <rect x={-74} y={-74} width={148} height={148} rx={24} transform="rotate(45)" fill="none" stroke={ink ? '#1b1b1b' : 'url(#goldG)'} strokeWidth={ink ? 24 : 18} />
    <circle r={28} fill={ink ? '#1b1b1b' : 'url(#goldG)'} />
  </g>
);

// The product: a cup of coffee with rising steam.
const Cup: React.FC<{x: number; y: number; s: number; t: number; steam: number}> = ({x, y, s, t, steam}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-52, 0, 52].map((dx, i) => {
      const ph = (((t * 0.55 + i * 0.33) % 1) + 1) % 1;
      return <path key={i} d={`M${dx} -104 c -26 -34 26 -58 0 -92 c -26 -34 26 -58 0 -92`} fill="none" stroke="#8f7a3e" strokeWidth={13} strokeLinecap="round" opacity={steam * Math.sin(ph * Math.PI) * 0.85} transform={`translate(${8 * Math.sin(t * 2 + i)} ${-ph * 50})`} />;
    })}
    <ellipse cx={0} cy={122} rx={176} ry={28} fill="url(#cupG)" />
    <ellipse cx={0} cy={116} rx={150} ry={17} fill="#555" opacity={0.45} />
    <path d="M110 -24 C 196 -34 196 74 100 64" fill="none" stroke="url(#cupG)" strokeWidth={28} strokeLinecap="round" />
    <path d="M-122 -70 L122 -70 C 122 40 92 112 40 114 L-40 114 C -92 112 -122 40 -122 -70 Z" fill="url(#cupG)" />
    <path d="M-122 -30 L122 -30 C 121 -14 119 0 116 12 L-116 12 C -119 0 -121 -14 -122 -30 Z" fill="url(#goldBand)" />
    <ellipse cx={0} cy={-70} rx={122} ry={25} fill="#303030" />
    <ellipse cx={0} cy={-67} rx={106} ry={18} fill="#4b3f22" />
    <ellipse cx={-28} cy={-71} rx={44} ry={6} fill="#b9a572" opacity={0.55} />
    <path d="M-98 -50 C -98 30 -84 80 -56 100" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.16} />
  </g>
);

// The benefit, as a tag hanging beside the product.
const Tag: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-86 -40 L52 -40 L92 0 L52 40 L-86 40 Q-100 40 -100 26 L-100 -26 Q-100 -40 -86 -40 Z" fill="url(#goldG)" stroke="#1b1b1b" strokeWidth={6} strokeLinejoin="round" />
    <circle cx={58} cy={0} r={9} fill="#1b1b1b" />
    <Sparkle x={-30} y={0} s={26} fill="#1b1b1b" />
  </g>
);

// A passer-by, as a pin. st stretches it when it rushes off.
const Pin: React.FC<{x: number; y: number; c: string; o?: number; st?: number}> = ({x, y, c, o = 1, st = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${st} 1)`} opacity={o}>
    <ellipse cx={0} cy={36} rx={20} ry={5} fill="#000" opacity={0.22} />
    <rect x={-13} y={-4} width={26} height={38} rx={12} fill={c} />
    <circle cx={0} cy={-19} r={13} fill={c} />
  </g>
);
const pinC = (i: number, th: Theme) => (i % 4 === 1 ? th.gold : th.ink);
const spot = (i: number) => ({x: 606 + i * 42, y: 688 + (i % 2) * 14});

// 1. Two dark boards; on cue[0] the left one stutters on and shows only an emblem.
const Hook: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const on = cue(0, 3);
  const lit = flick(t, on);
  const k = p(t, start, 2.2, io);
  return (
    <World theme={theme} cx={lerp(540, 470, k)} cy={400} s={lerp(0.9, 1.04, k)}>
      <Board x={RX} lit={0} kind="cream" />
      <Board x={LX} lit={lit} kind="dark">
        <Emblem x={LX} y={320} s={pop(t, on + 0.05, 0.5)} />
      </Board>
      {[0, 1, 2].map((i) => (
        <Pin key={i} x={1180 - (t - start) * 190 - i * 260} y={690 + 5 * Math.sin(t * 9 + i)} c={pinC(i, theme)} />
      ))}
    </World>
  );
};

// 2. The emblem turns on the left board and people walk straight past it.
const Unknown: React.FC<IconProps> = ({t, start, theme}) => {
  const k = (t - start) / 4.2;
  return (
    <World theme={theme} cx={lerp(400, 360, k)} cy={375} s={lerp(1.1, 1.16, k)}>
      <Board x={RX} lit={0} kind="cream" />
      <Board x={LX} lit={0.9 + 0.1 * Math.sin(t * 5)} kind="dark">
        <Emblem x={LX} y={320} s={1} turn={(t - start) * 1.7} />
      </Board>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const x = 1250 - ((((t - start) * 210 + i * 200) % 1600) + 1600) % 1600;
        return <Pin key={i} x={x} y={690 + (i % 2) * 12 + 5 * Math.sin(t * 9 + i)} c={pinC(i, theme)} />;
      })}
    </World>
  );
};

// 3. A moment's pause, then on cue[0] everyone rushes off and the board fades.
const Swipe: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const go = cue(0, 14);
  const tau = Math.min(0.6, t - start);
  const walk = 210 * (tau - (tau * tau) / 1.2);
  const d = Math.max(0, t - go);
  const fade = p(t, go, 0.6);
  return (
    <World theme={theme} cx={360} cy={375} s={1.16 - 0.04 * fade}>
      <Board x={RX} lit={0} kind="cream" />
      <Board x={LX} lit={lerp(0.95, 0.2, fade) * (fade > 0 && fade < 1 ? (Math.sin(t * 60) > -0.3 ? 1 : 0.5) : 1)} kind="dark">
        <Emblem x={LX} y={320} s={1} turn={(t - start) * 1.7 + 1} o={1 - 0.6 * fade} />
      </Board>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <Pin key={i} x={860 - i * 125 - walk - 2800 * d * d * (1 + 0.15 * i)} y={690 + (i % 2) * 12} c={pinC(i, theme)} st={1 + Math.min(0.9, d * 5)} o={1 - Math.min(1, d * 1.3)} />
      ))}
      {d > 0
        ? [0, 1, 2, 3, 4].map((i) => <line key={i} x1={900 - i * 150 - 600 * d} y1={640 + i * 22} x2={1100 - i * 150 - 300 * d} y2={640 + i * 22} stroke={theme.dim} strokeWidth={7} strokeLinecap="round" opacity={Math.max(0, 0.8 - d * 1.4)} />)
        : null}
    </World>
  );
};

// 4. The right board opens with the product itself; the benefit tag lands on cue[0].
const Product: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const tagT = cue(0, 18);
  const lit = flick(t, start + 0.05);
  const k = pop(t, start + 0.2, 0.65);
  const kk = (t - start) / 3.4;
  return (
    <World theme={theme} cx={lerp(795, 780, kk)} cy={375} s={lerp(1.1, 1.16, kk)}>
      <Board x={LX} lit={0.12} kind="dark">
        <Emblem x={LX} y={320} s={1} o={0.25} />
      </Board>
      <Board x={RX} lit={lit} kind="cream">
        <Cup x={RX - 22} y={400 + (1 - Math.min(1, k)) * 330} s={0.98 * (0.7 + 0.3 * k)} t={t} steam={p(t, start + 0.7, 0.6)} />
      </Board>
      <Tag x={RX + 150} y={150 - 60 * (1 - Math.min(1, pop(t, tagT, 0.5)))} s={pop(t, tagT, 0.5)} r={-10 + 4 * Math.sin(t * 3)} />
      {[0, 1, 2].map((i) => (
        <Pin key={i} x={1300 - (t - start) * 95 - i * 150} y={690 + (i % 2) * 12 + 4 * Math.sin(t * 8 + i)} c={pinC(i, theme)} />
      ))}
    </World>
  );
};

// 5. People slow down, stop and gather under the right board; on cue[0] they are staying.
const Stay: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const stayT = cue(0, 26);
  const kk = (t - start) / 2.7;
  return (
    <World theme={theme} cx={775} cy={lerp(375, 385, kk)} s={lerp(1.08, 1.14, kk)}>
      <Board x={LX} lit={0.1} kind="dark">
        <Emblem x={LX} y={320} s={1} o={0.2} />
      </Board>
      <Board x={RX} lit={1} kind="cream">
        <Cup x={RX - 22} y={400} s={0.98} t={t} steam={1} />
      </Board>
      <Tag x={RX + 150} y={150} s={1} r={-10 + 4 * Math.sin(t * 3)} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const k = p(t, start + i * 0.09, 1.1, out3);
        const from = i % 2 ? 1320 + i * 40 : 180 - i * 50;
        const sp = spot(i);
        const d = t - stayT;
        const hop = d > 0 && d < 1.2 ? 18 * Math.max(0, Math.sin(d * 9 - i * 0.5)) * (1 - d / 1.2) : 0;
        return <Pin key={i} x={lerp(from, sp.x, k)} y={sp.y - hop + (1 - k) * 4 * Math.sin(t * 9 + i)} c={pinC(i, theme)} />;
      })}
    </World>
  );
};

// 6. The emblem leaves the left board and locks into the corner of the right one, after the product. cue[1] = the landing.
const LogoEnd: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const land = cue(1, 29);
  const k = p(t, land - 0.65, 0.65, io);
  const done = t >= land;
  const kk = (t - start) / 4;
  const ex = lerp(LX, RX - 132, k);
  const ey = lerp(320, 152, k) - 150 * Math.sin(k * Math.PI);
  return (
    <World theme={theme} cx={lerp(540, 600, kk)} cy={400} s={lerp(0.96, 1.04, kk)}>
      <Board x={LX} lit={lerp(0.3, 0.06, k)} kind="dark" />
      <Board x={RX} lit={1} kind="cream">
        <Cup x={RX - 22} y={400} s={0.98} t={t} steam={1} />
      </Board>
      <Tag x={RX + 150} y={150} s={1} r={-10 + 4 * Math.sin(t * 3)} />
      <Emblem x={ex} y={ey} s={lerp(1, 0.3, k) * (done ? 1 + 0.25 * (1 - p(t, land, 0.4)) : 1)} r={k * 360} turn={k > 0 ? 0 : (t - start) * 1.2} o={k > 0 ? 1 : 0.55} ink={k > 0.7} />
      <Rings t={t} from={land} x={RX - 132} y={152} c={theme.gold} r0={34} dr={120} n={2} dur={0.8} w={9} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const sp = spot(i);
        return <Pin key={i} x={sp.x} y={sp.y - 3 * Math.max(0, Math.sin(t * 3 + i))} c={pinC(i, theme)} />;
      })}
    </World>
  );
};

// 7. The crowd stays under the right board; on cue[0] one of them writes a comment.
const Cta: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const say = cue(0, 39);
  const kk = (t - start) / 6;
  const b = pop(t, say, 0.45);
  const d = t - start;
  return (
    <World theme={theme} cx={lerp(700, 760, kk)} cy={385} s={lerp(1.0, 1.1, kk)}>
      <Board x={LX} lit={0} kind="dark" />
      <Board x={RX} lit={0.92 + 0.08 * Math.sin(t * 2.4)} kind="cream">
        <Cup x={RX - 22} y={400} s={0.98} t={t} steam={1} />
        <Emblem x={RX - 132} y={152} s={0.3} ink />
      </Board>
      <Tag x={RX + 150} y={150} s={1} r={-10 + 4 * Math.sin(t * 3)} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
        const sp = i < 9 ? spot(i) : {x: 560 - (i - 9) * 46, y: 696};
        const join = i < 9 ? 1 : p(t, start + 0.3 + (i - 9) * 0.35, 0.9, out3);
        const hop = d < 1 ? 16 * Math.max(0, Math.sin(d * 10 - i * 0.45)) * (1 - d) : 3 * Math.max(0, Math.sin(t * 3 + i));
        return <Pin key={i} x={lerp(sp.x - 700, sp.x, join)} y={sp.y - hop} c={pinC(i, theme)} />;
      })}
      {b > 0 ? (
        <g transform={`translate(${spot(4).x + 10} ${spot(4).y - 92}) scale(${b})`}>
          <path d="M-66 -70 H66 Q92 -70 92 -44 V-6 Q92 20 66 20 H10 L-8 46 L-12 20 H-66 Q-92 20 -92 -6 V-44 Q-92 -70 -66 -70 Z" fill="url(#goldG)" stroke="#1b1b1b" strokeWidth={5} strokeLinejoin="round" />
          {[-38, 0, 38].map((dx, i) => (
            <circle key={dx} cx={dx} cy={-25} r={9 + 3 * Math.max(0, Math.sin(t * 7 - i * 0.9))} fill="#1b1b1b" />
          ))}
        </g>
      ) : null}
    </World>
  );
};

export const ICONS: Record<string, React.FC<IconProps>> = {hook: Hook, unknown: Unknown, swipe: Swipe, product: Product, stay: Stay, logoend: LogoEnd, cta: Cta, timer: Hook};

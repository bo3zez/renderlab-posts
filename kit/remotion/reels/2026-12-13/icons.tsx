import React from 'react';
import {interpolate, Easing} from 'remotion';
import type {Theme} from './theme';
import {clamp, out3, back, io, p, pop, lerp, rnd} from './fx';

// Reel of 2026-12-13, "لا تبدأ إعلانك باللوغو" (second version).
// Saud: the first two seconds must be a strong hook, and no shape may repeat. So every scene here is a full frame
// with its own background and its own main shape: a smashed emblem, a wall of marks, a whip-away, a cup with a
// rising sun, a magnet, a path with three stops, and a follow button with a comment field.
export type IconProps = {t: number; start: number; end: number; theme: Theme; cue: (i: number, fallback: number) => number};
const full: React.CSSProperties = {position: 'absolute', inset: 0, width: '100%', height: '100%'};
const INK = '#181818';
const CREAM = '#ece6d8';
const Frame: React.FC<{bg: string; children?: React.ReactNode}> = ({bg, children}) => (
  <svg viewBox="0 0 1080 1920" style={full}>
    <defs>
      <linearGradient id="bgGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f3e3b4" />
        <stop offset="0.55" stopColor="#c9b47c" />
        <stop offset="1" stopColor="#a8935a" />
      </linearGradient>
      <radialGradient id="bgDark" cx="0.5" cy="0.55" r="0.75">
        <stop offset="0" stopColor="#2a2721" />
        <stop offset="1" stopColor="#141414" />
      </radialGradient>
      <radialGradient id="bgCream" cx="0.5" cy="0.6" r="0.8">
        <stop offset="0" stopColor="#fffaf0" />
        <stop offset="1" stopColor="#ddd4bd" />
      </radialGradient>
      <linearGradient id="cupG" x1="0" x2="1">
        <stop offset="0" stopColor="#070707" />
        <stop offset="0.2" stopColor="#4c4c4c" />
        <stop offset="0.45" stopColor="#202020" />
        <stop offset="0.8" stopColor="#111" />
        <stop offset="1" stopColor="#000" />
      </linearGradient>
      <radialGradient id="sunG" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff3cc" />
        <stop offset="0.7" stopColor="#d9c58c" />
        <stop offset="1" stopColor="#b9a572" />
      </radialGradient>
      <linearGradient id="fadeTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#151515" />
        <stop offset="1" stopColor="#151515" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill={bg} />
    {children}
  </svg>
);

// A generic emblem: it stands for "a logo" and is nobody's logo.
const Emblem: React.FC<{x: number; y: number; s: number; r?: number; c: string; o?: number}> = ({x, y, s, r = 0, c, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-74} y={-74} width={148} height={148} rx={22} transform="rotate(45)" fill="none" stroke={c} strokeWidth={26} />
    <circle r={30} fill={c} />
  </g>
);

// 1. HOOK. A giant emblem is on screen from the first frame; a bar slams across it at once and on cue[0] it shatters.
const Hook: React.FC<IconProps> = ({t, cue}) => {
  const hit = cue(0, 3);
  const bar = interpolate(t, [0.04, 0.2], [0, 1], {...clamp, easing: out3});
  const d = Math.max(0, t - hit);
  const cx = 540;
  const cy = 1260;
  const R = 330;
  const wob = t < hit ? 1 + 0.035 * Math.sin(t * 22) * Math.max(0, 1 - t * 1.2) : 1;
  return (
    <Frame bg="url(#bgGold)">
      {Array.from({length: 14}, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const len = 2400;
        return <polygon key={i} points={`${cx},${cy} ${cx + Math.cos(a) * len},${cy + Math.sin(a) * len} ${cx + Math.cos(a + 0.11) * len},${cy + Math.sin(a + 0.11) * len}`} fill="#fff" opacity={0.1} transform={`rotate(${t * 14} ${cx} ${cy})`} />;
      })}
      {d === 0 ? (
        <Emblem x={cx} y={cy} s={3.1 * wob} c={INK} />
      ) : (
        Array.from({length: 18}, (_, i) => {
          const a = (i / 18) * Math.PI * 2 + 0.2;
          const rr = R / (Math.abs(Math.cos(a)) + Math.abs(Math.sin(a)));
          const v = 900 + 900 * rnd(i, 'hv');
          const x = cx + Math.cos(a) * (rr + v * d);
          const y = cy + Math.sin(a) * (rr + v * d) + 1500 * d * d;
          const sz = 70 + 90 * rnd(i, 'hs');
          return <polygon key={i} points={`${-sz},${sz * 0.5} ${sz * 0.7},${-sz * 0.6} ${sz * 0.3},${sz * 0.8}`} fill={INK} transform={`translate(${x} ${y}) rotate(${a * 57 + d * (300 + 500 * rnd(i, 'hr'))})`} opacity={Math.max(0, 1 - d * 0.9)} />;
        })
      )}
      {d > 0 && d < 0.5 ? <circle cx={cx} cy={cy} r={120 + 1500 * d} fill="none" stroke={INK} strokeWidth={40 * (1 - d * 2)} opacity={1 - d * 2} /> : null}
      <g transform={`translate(${cx} ${cy + 1700 * d * d}) rotate(${-33 + d * 60})`} opacity={Math.max(0, 1 - d * 1.2)}>
        <rect x={-520 * bar} y={-52} width={1040 * bar} height={104} rx={18} fill={CREAM} stroke={INK} strokeWidth={12} />
      </g>
    </Frame>
  );
};

const MARKS = 5;
// One small mark of the wall. k picks its shape.
const Mark: React.FC<{x: number; y: number; k: number; c: string; o: number}> = ({x, y, k, c, o}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      {k === 0 ? <circle r={44} {...st} /> : null}
      {k === 1 ? <path d="M0 -48 L46 36 L-46 36 Z" {...st} /> : null}
      {k === 2 ? <rect x={-40} y={-40} width={80} height={80} rx={12} {...st} /> : null}
      {k === 3 ? <path d="M0 -46 V46 M-46 0 H46" {...st} /> : null}
      {k === 4 ? <path d="M-46 20 C-20 -60 20 -60 46 20 M-30 34 H30" {...st} /> : null}
    </g>
  );
};
// A wall of other people's marks, scrolling slowly. dy shifts it, grey 0..1 turns "yours" into one of them.
const Wall: React.FC<{t: number; grey: number; dy?: number; skew?: number; o?: number}> = ({t, grey, dy = 0, skew = 0, o = 1}) => {
  const scroll = (t * 34) % 190;
  return (
    <g transform={`translate(0 ${dy}) skewX(${skew})`} opacity={o}>
      {Array.from({length: 6}, (_, r) =>
        Array.from({length: 5}, (_, c) => {
          const x = 140 + c * 200;
          const y = 800 + r * 190 - scroll;
          if (Math.abs(x - 540) < 110 && Math.abs(y - 1180) < 150) return null;
          const edge = Math.min(1, Math.max(0, (y - 720) / 120)) * Math.min(1, Math.max(0, (1640 - y) / 140));
          return <Mark key={`${r}-${c}`} x={x} y={y} k={(c + r * 2) % MARKS} c="#6f6a61" o={edge * 0.9} />;
        }),
      )}
      <circle cx={540} cy={1180} r={210} fill="#c9b47c" opacity={0.2 * (1 - grey)} />
      <Emblem x={540} y={1180} s={lerp(1.45, 0.62, grey) * (1 + 0.05 * Math.sin(t * 5) * (1 - grey))} c={grey > 0.5 ? '#6f6a61' : '#d9c58c'} />
    </g>
  );
};

// 2. Your emblem among everyone else's: bright at first, and on cue[0] it becomes just another mark.
const WallScene: React.FC<IconProps> = ({t, cue}) => {
  const fade = p(t, cue(0, 8), 0.9, io);
  return (
    <Frame bg="url(#bgDark)">
      <Wall t={t} grey={fade} />
    </Frame>
  );
};

// 3. A beat of waiting, then on cue[0] the whole wall is whipped up and away.
const Swipe: React.FC<IconProps> = ({t, start, cue}) => {
  const go = cue(0, 14);
  const d = Math.max(0, t - go);
  return (
    <Frame bg="url(#bgDark)">
      <Wall t={t} grey={1} dy={-5200 * d * d} skew={-d * 26} o={1 - Math.min(1, d * 1.6)} />
      {d === 0
        ? [0, 1, 2].map((i) => <circle key={i} cx={640 - i * 100} cy={640} r={20 + 12 * Math.max(0, Math.sin((t - start) * 9 - i * 1.1))} fill={CREAM} opacity={0.9} />)
        : Array.from({length: 9}, (_, i) => {
            const x = 110 + i * 108;
            const k = Math.min(1, d * 2.2 + rnd(i, 'sw') * 0.2);
            return <line key={i} x1={x} y1={1700 - 1500 * k} x2={x} y2={1700 - 1500 * k + 520 * (1 - k * 0.5)} stroke={i % 3 === 0 ? '#c9b47c' : '#6f6a61'} strokeWidth={12} strokeLinecap="round" opacity={Math.max(0, 1 - d * 1.5)} />;
          })}
    </Frame>
  );
};

// The product: a cup of coffee with rising steam.
const Cup: React.FC<{x: number; y: number; s: number; sy?: number; t: number; steam: number}> = ({x, y, s, sy = 1, t, steam}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * sy})`}>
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
const Sun: React.FC<{x: number; y: number; r: number; t: number; rays: number}> = ({x, y, r, t, rays}) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({length: 16}, (_, i) => {
      const a = (i / 16) * 360 + t * 10;
      return <rect key={i} x={-16} y={-(r + 40 + 190 * rays)} width={32} height={150 * rays} rx={16} fill="#c9b47c" opacity={0.85 * rays} transform={`rotate(${a})`} />;
    })}
    <circle r={r} fill="url(#sunG)" />
  </g>
);

// 4. Start with the product itself: the cup lands big, and on cue[0] the benefit rises behind it like a sun.
const Product: React.FC<IconProps> = ({t, start, cue}) => {
  const sunT = cue(0, 18);
  const land = interpolate(t, [start + 0.05, start + 0.55], [0, 1], {...clamp, easing: back});
  const sq = t > start + 0.4 && t < start + 0.75 ? 1 - 0.08 * Math.sin(((t - start - 0.4) / 0.35) * Math.PI) : 1;
  const sun = interpolate(t, [sunT - 0.05, sunT + 0.6], [0, 1], {...clamp, easing: out3});
  return (
    <Frame bg="url(#bgCream)">
      <Sun x={540} y={lerp(1640, 1190, sun)} r={330} t={t} rays={p(t, sunT + 0.25, 0.6)} />
      <rect x={0} y={1500} width={1080} height={420} fill="#ddd4bd" />
      <rect x={0} y={1496} width={1080} height={8} fill="#b9a572" opacity={0.7} />
      <ellipse cx={540} cy={1532} rx={420 * Math.min(1, land)} ry={34} fill="#000" opacity={0.16} />
      <Cup x={540} y={lerp(2360, 1270, land)} s={1.8} sy={sq} t={t} steam={p(t, start + 0.8, 0.6)} />
    </Frame>
  );
};

// 5. Something he cares about pulls him in: a magnet drops in and the loose dots fly to it; on cue[0] they are stuck.
const Magnet: React.FC<IconProps> = ({t, start, cue}) => {
  const stay = cue(0, 26);
  const drop = interpolate(t, [start, start + 0.5], [0, 1], {...clamp, easing: back});
  const my = lerp(-500, 0, drop) + (t > stay ? 10 * Math.sin((t - stay) * 30) * Math.max(0, 1 - (t - stay) * 2.5) : 0);
  return (
    <Frame bg="url(#bgDark)">
      {[0, 1, 2].map((i) => {
        const h = 150 + i * 120;
        const ph = (((t * 1.3 - i * 0.25) % 1) + 1) % 1;
        return <path key={i} d={`M350 ${860 + my} C 350 ${860 + h + my} 730 ${860 + h + my} 730 ${860 + my}`} fill="none" stroke="#c9b47c" strokeWidth={7} strokeDasharray="18 22" strokeDashoffset={-ph * 80} opacity={0.5 * drop * (1 - i * 0.22)} />;
      })}
      {Array.from({length: 30}, (_, i) => {
        const x0 = 110 + 860 * rnd(i, 'mx');
        const y0 = 930 + 190 * rnd(i, 'my');
        const pole = i % 2;
        const tx = (pole ? 730 : 350) + (rnd(i, 'tx') - 0.5) * 150;
        const ty = 852 + 22 + rnd(i, 'ty') * 110;
        const k = interpolate(t, [start + 0.45 + rnd(i, 'mk') * 0.7, start + 1.0 + rnd(i, 'mk') * 0.7], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
        const fx = x0 + 14 * Math.sin(t * 2 + i);
        const fy = y0 + 10 * Math.cos(t * 2.4 + i);
        return <circle key={i} cx={lerp(fx, tx, k)} cy={lerp(fy, ty + my, k)} r={15 + 9 * rnd(i, 'mr')} fill={i % 3 === 0 ? '#d9c58c' : CREAM} opacity={0.95} />;
      })}
      <g transform={`translate(0 ${my})`}>
        <path d="M290 850 L290 570 A250 250 0 0 1 790 570 L790 850 L670 850 L670 570 A130 130 0 0 0 410 570 L410 850 Z" fill="url(#goldG)" stroke="#0e0e0e" strokeWidth={8} strokeLinejoin="round" />
        <rect x={290} y={770} width={120} height={80} fill={CREAM} stroke="#0e0e0e" strokeWidth={8} />
        <rect x={670} y={770} width={120} height={80} fill={CREAM} stroke="#0e0e0e" strokeWidth={8} />
        <path d="M330 590 A210 210 0 0 1 560 362" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.35} />
      </g>
    </Frame>
  );
};

const bez = (a: number[], b: number[], c: number[], d: number[], u: number) => {
  const v = 1 - u;
  return [v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1]];
};
const S1 = [850, 850];
const S2 = [240, 1120];
const S3 = [640, 1400];
const along = (g: number) => (g < 0.5 ? bez(S1, [600, 760], [300, 900], S2, g * 2) : bez(S2, [190, 1310], [430, 1430], S3, (g - 0.5) * 2));

// 6. The order of an ad as a path with three stops: product, benefit, and the emblem only at the end. cue[1] = it lands.
const Order: React.FC<IconProps> = ({t, start, cue}) => {
  const land = cue(1, 29);
  const g = p(t, start + 0.1, Math.max(0.5, land - start - 0.1), io);
  const np = Math.max(2, Math.round(70 * g) + 1);
  const pts = Array.from({length: np}, (_, i) => along((g * i) / (np - 1)).join(','));
  const head = along(g);
  const done = t >= land;
  const d = Math.max(0, t - land);
  const k = pop(t, land, 0.5);
  const orbit = done ? [S3[0] + Math.cos(d * 3.2 - 1.2) * 190, S3[1] + Math.sin(d * 3.2 - 1.2) * 190] : head;
  return (
    <Frame bg="url(#bgCream)">
      <polyline points={Array.from({length: 71}, (_, i) => along(i / 70).join(',')).join(' ')} fill="none" stroke="#b9a572" strokeWidth={10} strokeDasharray="4 26" strokeLinecap="round" opacity={0.8} />
      <polyline points={pts.join(' ')} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(${S1[0]} ${S1[1]}) scale(${pop(t, start + 0.1, 0.45)})`}>
        <circle r={104} fill="#fffaf0" stroke={INK} strokeWidth={12} />
        <Cup x={-6} y={8} s={0.42} t={t} steam={0} />
      </g>
      <g transform={`translate(${S2[0]} ${S2[1]}) scale(${pop(t, start + 0.1 + (land - start - 0.1) * 0.5, 0.45)})`}>
        <circle r={104} fill="#fffaf0" stroke={INK} strokeWidth={12} />
        <Sun x={0} y={0} r={50} t={t} rays={0.16} />
      </g>
      <circle cx={S3[0]} cy={S3[1]} r={132} fill="none" stroke={INK} strokeWidth={10} strokeDasharray="20 20" opacity={done ? 0 : 0.6} transform={`rotate(${t * 30} ${S3[0]} ${S3[1]})`} />
      {done ? (
        <g transform={`translate(${S3[0]} ${S3[1] - 600 * (1 - Math.min(1, k))}) scale(${Math.min(1.12, k) * (1 + 0.04 * Math.sin(d * 4))})`}>
          <circle r={150} fill={INK} />
          <circle r={150} fill="none" stroke="#c9b47c" strokeWidth={12} />
          <Emblem x={0} y={0} s={0.82} c="#d9c58c" />
        </g>
      ) : null}
      <circle cx={orbit[0]} cy={orbit[1]} r={26} fill="#c9b47c" stroke={INK} strokeWidth={9} />
    </Frame>
  );
};

// 7. Follow, then write the word: a follow button is pressed, then on cue[0] the comment is typed and on cue[1] a reply pops.
const Cta: React.FC<IconProps> = ({t, start, cue}) => {
  const press = start + 0.5;
  const typeT = cue(0, 39);
  const replyT = cue(1, 42);
  const inn = pop(t, start + 0.05, 0.5);
  const pk = p(t, press, 0.35);
  const on = t >= press + 0.12;
  const dip = t > press && t < press + 0.3 ? 1 - 0.07 * Math.sin(((t - press) / 0.3) * Math.PI) : 1;
  const word = 'إعلان';
  const n = Math.max(0, Math.min(word.length, Math.floor((t - typeT) / 0.09) + 1));
  const typed = t >= typeT ? word.slice(0, n) : '';
  const bar = pop(t, start + 0.9, 0.45);
  const rep = pop(t, replyT, 0.5);
  return (
    <Frame bg="url(#bgDark)">
      {on ? <circle cx={540} cy={900} r={120 + 500 * pk} fill="none" stroke="#c9b47c" strokeWidth={10 * (1 - pk)} opacity={1 - pk} /> : null}
      <g transform={`translate(540 900) scale(${inn * dip})`}>
        <rect x={-330} y={-84} width={660} height={168} rx={84} fill={on ? '#1f1f1f' : 'url(#goldG)'} stroke="#c9b47c" strokeWidth={10} />
        {on ? (
          <path d="M-46 4 L-12 38 L52 -34" fill="none" stroke="#d9c58c" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p(t, press + 0.12, 0.3)} />
        ) : (
          <>
            <path d="M-190 0 H-130 M-160 -30 V30" stroke={INK} strokeWidth={18} strokeLinecap="round" />
            <text x={30} y={26} textAnchor="middle" direction="rtl" fontFamily="Tajawal, sans-serif" fontWeight={800} fontSize={78} fill={INK}>
              متابعة
            </text>
          </>
        )}
      </g>
      <g transform={`translate(540 1170) scale(${bar})`}>
        <rect x={-400} y={-70} width={800} height={140} rx={70} fill="#232323" stroke="#6f6a61" strokeWidth={7} />
        <circle cx={-320} cy={0} r={46} fill={n >= word.length ? 'url(#goldG)' : '#3a3a3a'} />
        <path d="M-300 0 H-340 M-326 -16 L-342 0 L-326 16" fill="none" stroke={n >= word.length ? INK : '#8a8479'} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <text x={340} y={24} textAnchor="start" direction="rtl" fontFamily="Tajawal, sans-serif" fontWeight={700} fontSize={70} fill={CREAM}>
          {typed}
        </text>
        {Math.sin(t * 9) > 0 && t < replyT ? <rect x={330 - n * 37} y={-36} width={7} height={72} rx={3} fill="#d9c58c" /> : null}
      </g>
      {rep > 0 ? (
        <g transform={`translate(400 1400) scale(${rep})`}>
          <path d="M-250 -90 H250 Q290 -90 290 -50 V50 Q290 90 250 90 H-150 L-196 140 L-200 90 H-250 Q-290 90 -290 50 V-50 Q-290 -90 -250 -90 Z" fill="url(#goldG)" stroke="#0e0e0e" strokeWidth={7} strokeLinejoin="round" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={i === 2 ? -30 : -220} y={-48 + i * 38} width={(i === 2 ? 250 : 440) * p(t, replyT + 0.2 + i * 0.14, 0.35)} height={18} rx={9} fill={INK} opacity={0.8} transform={i === 2 ? '' : ''} />
          ))}
        </g>
      ) : null}
    </Frame>
  );
};

export const ICONS: Record<string, React.FC<IconProps>> = {hook: Hook, wall: WallScene, swipe: Swipe, product: Product, magnet: Magnet, order: Order, cta: Cta, timer: Hook};

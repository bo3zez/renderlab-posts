import React from 'react';
import {interpolate, Easing} from 'remotion';
import type {Theme} from './theme';
import {clamp, out3, back, io, p, pop, lerp, rnd} from './fx';

// Reel "سكّر الصوت… وشوف إعلانك" (the mute test), written on the eight blocks of reel-8-blocks.
// Eleven full-frame scenes, each with its own background and its own main shape, none used in an earlier reel:
// a muted speaker, volume sliders, a clipboard, a viewfinder with a jar, stairs, lines of type, a padlock,
// a signpost, three bulbs, a comment being typed, and a reply with a bell.
export type IconProps = {t: number; start: number; end: number; theme: Theme; cue: (i: number, fallback: number) => number};
const full: React.CSSProperties = {position: 'absolute', inset: 0, width: '100%', height: '100%'};
const INK = '#181818';
const CREAM = '#ece6d8';
const GOLD = '#c9b47c';
const GREY = '#6f6a61';
const Frame: React.FC<{bg: 'gold' | 'dark' | 'cream'; children?: React.ReactNode}> = ({bg, children}) => (
  <svg viewBox="0 0 1080 1920" style={full}>
    <defs>
      <linearGradient id="bgGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f3e3b4" />
        <stop offset="0.55" stopColor="#c9b47c" />
        <stop offset="1" stopColor="#a8935a" />
      </linearGradient>
      <radialGradient id="bgDark" cx="0.5" cy="0.6" r="0.75">
        <stop offset="0" stopColor="#2b2822" />
        <stop offset="1" stopColor="#141414" />
      </radialGradient>
      <radialGradient id="bgCream" cx="0.5" cy="0.6" r="0.8">
        <stop offset="0" stopColor="#fffaf0" />
        <stop offset="1" stopColor="#ddd4bd" />
      </radialGradient>
      <linearGradient id="honey" x1="0" x2="1">
        <stop offset="0" stopColor="#8a7742" />
        <stop offset="0.3" stopColor="#f3e3b4" />
        <stop offset="0.6" stopColor="#c9b47c" />
        <stop offset="1" stopColor="#7d6b3c" />
      </linearGradient>
      <radialGradient id="bulbOn" cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stopColor="#fff7dd" />
        <stop offset="1" stopColor="#c9b47c" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill={bg === 'gold' ? 'url(#bgGold)' : bg === 'dark' ? 'url(#bgDark)' : 'url(#bgCream)'} />
    {children}
  </svg>
);

// 1. HOOK. A giant speaker blasting from the first frame; a bar slams across it at once and on cue[0] its sound waves fall off.
const Mute: React.FC<IconProps> = ({t, cue}) => {
  const off = cue(0, 1);
  const bar = interpolate(t, [0.03, 0.2], [0, 1], {...clamp, easing: out3});
  const d = Math.max(0, t - off);
  const cx = 420;
  const cy = 1240;
  const shake = t < 0.5 ? 14 * Math.sin(t * 60) * (1 - t * 2) : 0;
  const see = cue(1, 3);
  const thump = t > see ? 0.09 * Math.exp(-(t - see) * 6) * Math.cos((t - see) * 18) : 0;
  return (
    <Frame bg="gold">
      {Array.from({length: 14}, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return <polygon key={i} points={`${cx},${cy} ${cx + Math.cos(a) * 2600},${cy + Math.sin(a) * 2600} ${cx + Math.cos(a + 0.11) * 2600},${cy + Math.sin(a + 0.11) * 2600}`} fill="#fff" opacity={0.1} transform={`rotate(${t * 14} ${cx} ${cy})`} />;
      })}
      <g transform={`translate(${cx + shake} ${cy}) scale(${1 + thump})`}>
        {[0, 1, 2].map((i) => {
          const r = 190 + i * 115;
          const beat = d === 0 ? 1 + 0.07 * Math.sin(t * 34 - i * 0.9) : 1;
          const x1 = 90 + Math.cos(-0.72) * r;
          const y1 = Math.sin(-0.72) * r;
          const y2 = Math.sin(0.72) * r;
          return (
            <g key={i} transform={`translate(${d * (260 + i * 150)} ${1700 * d * d}) rotate(${d * (120 + i * 70)} ${90 + r} 0) scale(${beat})`} opacity={Math.max(0, 1 - d * 1.3)}>
              <path d={`M${x1} ${y1} A${r} ${r} 0 0 1 ${x1} ${y2}`} fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" />
            </g>
          );
        })}
        <rect x={-300} y={-110} width={170} height={220} rx={26} fill={INK} />
        <path d="M-150 -110 L70 -290 Q100 -310 100 -270 L100 270 Q100 310 70 290 L-150 110 Z" fill={INK} />
      </g>
      <g transform={`translate(${cx + 120} ${cy}) rotate(-38)`}>
        <rect x={-560 * bar} y={-54} width={1120 * bar} height={108} rx={20} fill={CREAM} stroke={INK} strokeWidth={12} />
      </g>
    </Frame>
  );
};

// 2. Lots of people scroll with the sound off: a stack of volume sliders, lively at first, all drop to zero by cue[0].
const Sliders: React.FC<IconProps> = ({t, start, cue}) => {
  const off = cue(0, 8);
  return (
    <Frame bg="dark">
      {[0, 1, 2, 3, 4].map((i) => {
        const y = 800 + i * 150;
        const inn = pop(t, start + i * 0.07, 0.4);
        const live = 0.45 + 0.4 * Math.abs(Math.sin(t * (5 + i) + i * 1.7));
        const k = interpolate(t, [off - 0.9 + i * 0.16, off - 0.45 + i * 0.16], [0, 1], {...clamp, easing: out3});
        const v = lerp(live, 0, k);
        const x0 = 190;
        const w = 740;
        return (
          <g key={i} opacity={Math.min(1, inn)} transform={`translate(${(1 - Math.min(1, inn)) * 300} 0)`}>
            <rect x={x0} y={y - 14} width={w} height={28} rx={14} fill="#3a3731" />
            <rect x={x0} y={y - 14} width={w * v} height={28} rx={14} fill={GOLD} />
            <circle cx={x0 + w * v} cy={y} r={40} fill={k > 0.98 ? GREY : CREAM} stroke="#0e0e0e" strokeWidth={8} />
            <path d={`M${x0 - 78} ${y - 20} L${x0 - 38} ${y + 20} M${x0 - 38} ${y - 20} L${x0 - 78} ${y + 20}`} stroke={GOLD} strokeWidth={12} strokeLinecap="round" opacity={k} />
          </g>
        );
      })}
    </Frame>
  );
};

// 3. A test of three questions: a clipboard drops in and its three empty boxes pop on cue[0]; a light sweeps it on cue[1].
const Test: React.FC<IconProps> = ({t, start, cue}) => {
  const three = cue(0, 12);
  const quick = cue(1, 16);
  const drop = interpolate(t, [start, start + 0.5], [0, 1], {...clamp, easing: back});
  const sw = p(t, quick, 0.5);
  return (
    <Frame bg="cream">
      <g transform={`translate(540 ${lerp(-700, 1170, drop)}) rotate(${-4 + 2 * Math.sin(t * 2)})`}>
        <rect x={-300} y={-400} width={600} height={800} rx={40} fill={INK} />
        <rect x={-256} y={-350} width={512} height={706} rx={18} fill="#fffaf0" />
        <rect x={-130} y={-450} width={260} height={110} rx={26} fill="url(#goldG)" stroke={INK} strokeWidth={10} />
        {[0, 1, 2].map((i) => {
          const k = pop(t, three - 0.25 + i * 0.22, 0.4);
          return (
            <g key={i} transform={`translate(0 ${-190 + i * 190})`}>
              <rect x={90} y={-55} width={110} height={110} rx={20} fill="none" stroke={INK} strokeWidth={12} transform={`translate(145 0) scale(${k}) translate(-145 0)`} />
              <rect x={-200} y={-34} width={250 * Math.min(1, k)} height={26} rx={13} fill={INK} opacity={0.85} />
              <rect x={-200} y={14} width={160 * Math.min(1, k)} height={22} rx={11} fill={GREY} opacity={0.6} />
            </g>
          );
        })}
        {sw > 0 && sw < 1 ? <rect x={-256 + 512 * sw - 60} y={-350} width={120} height={706} fill="#c9b47c" opacity={0.35} /> : null}
      </g>
    </Frame>
  );
};

// A honey jar: the product of this reel.
const Jar: React.FC<{s: number}> = ({s}) => (
  <g transform={`scale(${s})`}>
    <rect x={-150} y={-120} width={300} height={330} rx={70} fill="url(#honey)" stroke="#0e0e0e" strokeWidth={8} />
    <rect x={-128} y={-196} width={256} height={84} rx={18} fill={INK} stroke="#0e0e0e" strokeWidth={8} />
    <rect x={-128} y={-176} width={256} height={12} fill="#444" />
    <ellipse cx={0} cy={50} rx={98} ry={76} fill="#fffaf0" stroke="#0e0e0e" strokeWidth={7} />
    <path d="M0 6 L34 26 V66 L0 86 L-34 66 V26 Z" fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <rect x={-118} y={-96} width={26} height={270} rx={13} fill="#fff" opacity={0.4} />
  </g>
);

// 4. What is the product? Viewfinder corners hunt around a blurred shape; on cue[1] it snaps sharp and the corners lock.
const Focus: React.FC<IconProps> = ({t, start, cue}) => {
  const ask = cue(0, 22);
  const show = cue(1, 25);
  const k = interpolate(t, [show - 0.1, show + 0.25], [0, 1], {...clamp, easing: out3});
  const blur = lerp(34, 0, k);
  const hunt = (1 - k) * (0.08 * Math.sin((t - start) * 7) + (t > ask && t < ask + 0.4 ? 0.05 * Math.sin((t - ask) * 50) : 0));
  const half = 330 * (1.12 + hunt - 0.14 * k);
  const c = k > 0.5 ? '#d9c58c' : CREAM;
  const cy = 1280;
  return (
    <Frame bg="dark">
      <defs>
        <filter id="jarBlur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>
      <circle cx={540} cy={cy} r={300 + 60 * k} fill={GOLD} opacity={0.12 + 0.12 * k} />
      <g transform={`translate(540 ${cy + 10 * Math.sin(t * 2.2)})`} filter={blur > 0.3 ? 'url(#jarBlur)' : undefined}>
        <Jar s={1.25 + 0.1 * k} />
      </g>
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => (
        <path key={i} d={`M${540 + sx * half} ${cy + sy * (half - 110)} V${cy + sy * half} H${540 + sx * (half - 110)}`} fill="none" stroke={c} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {k > 0 && k < 1 ? <rect x={540 - half} y={cy - half} width={half * 2} height={half * 2} rx={30} fill="none" stroke="#d9c58c" strokeWidth={10 * (1 - k)} opacity={1 - k} transform={`translate(540 ${cy}) scale(${1 + 0.3 * k}) translate(-540 ${-cy})`} /> : null}
    </Frame>
  );
};

// 5. That was the easiest one: a ball lands on the lowest of three steps, and the taller ones loom.
const Stairs: React.FC<IconProps> = ({t, start}) => {
  const base = 1540;
  const steps = [
    {x: 640, w: 300, h: 190},
    {x: 380, w: 260, h: 400},
    {x: 120, w: 260, h: 640},
  ];
  const d = t - start;
  const fall = interpolate(d, [0.05, 0.4], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const bounce = d > 0.4 ? Math.abs(Math.sin((d - 0.4) * 6)) * 110 * Math.max(0.25, 1 - (d - 0.4) * 0.8) : 0;
  const by = lerp(760, base - 190 - 70, fall) - bounce;
  const bx = lerp(1180, 790, interpolate(d, [0.05, 0.4], [0, 1], {...clamp, easing: out3}));
  return (
    <Frame bg="cream">
      {steps.map((s, i) => {
        const up = interpolate(d, [i * 0.1, 0.35 + i * 0.1], [0, 1], {...clamp, easing: out3});
        const loom = i > 0 ? 1 + 0.03 * Math.sin(t * 4 + i) : 1;
        return (
          <g key={i}>
            <rect x={s.x} y={base - s.h * up * loom} width={s.w} height={s.h * up * loom} fill={i === 0 ? '#2a2a2a' : INK} />
            <rect x={s.x} y={base - s.h * up * loom} width={s.w} height={22} fill={i === 0 ? '#d9c58c' : GREY} />
          </g>
        );
      })}
      <rect x={60} y={base} width={960} height={10} rx={5} fill={INK} />
      <ellipse cx={790} cy={base - 190 + 6} rx={70 - bounce * 0.3} ry={10} fill="#000" opacity={0.25 * fall} />
      <circle cx={bx} cy={by} r={70} fill="url(#goldG)" stroke={INK} strokeWidth={9} />
    </Frame>
  );
};

// 6. Can I read what is written? A crowd of thin lines shrinks to few on cue[0], grows big on cue[1], and is read at a glance on cue[2].
const Type: React.FC<IconProps> = ({t, start, cue}) => {
  const few = cue(0, 35);
  const big = cue(1, 36);
  const glance = cue(2, 38);
  const a = p(t, few - 0.1, 0.4);
  const b = p(t, big - 0.1, 0.45, back);
  const g = p(t, glance, 0.5);
  return (
    <Frame bg="dark">
      {Array.from({length: 11}, (_, i) => {
        const keep = i === 3 || i === 7;
        const inn = p(t, start + i * 0.03, 0.3);
        const w0 = 460 + 300 * rnd(i, 'tw');
        const y0 = 1010 + i * 50;
        if (!keep) return <rect key={i} x={890 - w0 * inn} y={y0 + 3 * Math.sin(t * 9 + i)} width={w0 * inn} height={16} rx={8} fill={GREY} opacity={(1 - a) * 0.9} />;
        const row = i === 3 ? 0 : 1;
        const y = lerp(y0, 1140 + row * 220, a);
        const h = lerp(16, 120, Math.max(0, b));
        const w = lerp(w0, row === 0 ? 700 : 460, a);
        return <rect key={i} x={890 - w * inn} y={y - h / 2 + 8} width={w * inn} height={h} rx={h / 2 > 26 ? 26 : h / 2} fill={g > 0 ? '#d9c58c' : CREAM} />;
      })}
      {g > 0 && g < 1 ? <rect x={1100 - 1300 * g} y={1010} width={160} height={480} fill="#fff" opacity={0.28} transform="skewX(-14)" /> : null}
    </Frame>
  );
};

// 7. The most important question is still locked: a key pushes into a padlock and it springs open at the end.
const Lock: React.FC<IconProps> = ({t, start, end}) => {
  const inn = pop(t, start, 0.5);
  const key = interpolate(t, [start + 0.2, start + 0.65], [0, 1], {...clamp, easing: out3});
  const open = interpolate(t, [start + 0.8, start + 1.1], [0, 1], {...clamp, easing: back});
  const jig = key >= 1 && open === 0 ? 5 * Math.sin(t * 40) : 0;
  return (
    <Frame bg="gold">
      <g transform={`translate(540 1230) scale(${inn})`}>
        <path d={`M-150 -150 V-270 A150 150 0 0 1 150 -270 V-150`} fill="none" stroke={INK} strokeWidth={62} strokeLinecap="round" transform={`translate(0 ${-90 * open}) rotate(${-18 * open} 150 -150)`} />
        <rect x={-250} y={-160} width={500} height={400} rx={56} fill={INK} />
        <circle cx={0} cy={-10} r={46} fill="#d9c58c" />
        <rect x={-18} y={-10} width={36} height={110} rx={12} fill="#d9c58c" />
        <g transform={`translate(${lerp(620, 150, key) + jig} 20)`}>
          <rect x={-150} y={-16} width={300} height={32} rx={12} fill={CREAM} stroke={INK} strokeWidth={8} />
          <rect x={-120} y={12} width={30} height={46} fill={CREAM} stroke={INK} strokeWidth={8} />
          <rect x={-66} y={12} width={30} height={32} fill={CREAM} stroke={INK} strokeWidth={8} />
          <circle cx={200} cy={0} r={74} fill={CREAM} stroke={INK} strokeWidth={8} />
          <circle cx={212} cy={0} r={26} fill="#c9b47c" stroke={INK} strokeWidth={8} />
        </g>
      </g>
    </Frame>
  );
};

// 8. One step: a signpost crowded with small arrows; on cue[0] they fall off and one big arrow is left.
const Sign: React.FC<IconProps> = ({t, start, cue}) => {
  const one = cue(0, 45);
  const inn = pop(t, start, 0.5);
  const d = Math.max(0, t - one);
  const big = pop(t, one, 0.5);
  const arrow = (w: number, h: number) => `M${-w / 2} ${-h / 2} H${w / 2 - h * 0.6} L${w / 2} 0 L${w / 2 - h * 0.6} ${h / 2} H${-w / 2} Z`;
  return (
    <Frame bg="cream">
      <rect x={520} y={lerp(1900, 860, Math.min(1, inn))} width={40} height={720} rx={12} fill={INK} />
      <ellipse cx={540} cy={1580} rx={180 * Math.min(1, inn)} ry={20} fill="#000" opacity={0.16} />
      {[0, 1, 2, 3].map((i) => {
        const y = 930 + i * 120;
        const dir = i % 2 ? -1 : 1;
        const a = pop(t, start + 0.15 + i * 0.08, 0.4);
        return (
          <g key={i} transform={`translate(${540 + dir * 150 + dir * 500 * d * d} ${y + 1500 * d * d}) rotate(${dir * d * 220 + 3 * Math.sin(t * 5 + i)}) scale(${a * dir} ${a})`} opacity={Math.max(0, 1 - d * 1.2)}>
            <path d={arrow(300, 84)} fill={i % 2 ? GREY : '#3a3731'} stroke="#0e0e0e" strokeWidth={7} strokeLinejoin="round" />
          </g>
        );
      })}
      {big > 0 ? (
        <g transform={`translate(${520 + 16 * Math.sin(t * 6)} 1080) scale(${-big} ${big})`}>
          <path d={arrow(720, 200)} fill="url(#goldG)" stroke="#0e0e0e" strokeWidth={10} strokeLinejoin="round" />
        </g>
      ) : null}
    </Frame>
  );
};

// 9. All three answered: three bulbs switch on, on cue[0], cue[1] and cue[2], and blaze together on cue[3].
const Bulbs: React.FC<IconProps> = ({t, cue}) => {
  const ons = [cue(0, 49), cue(1, 50), cue(2, 52)];
  const all = cue(3, 54);
  const blaze = p(t, all, 0.5);
  return (
    <Frame bg="dark">
      {[840, 540, 240].map((x, i) => {
        const k = p(t, ons[i], 0.25);
        const y = 1270;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${0.86 + 0.04 * blaze})`}>
            {k > 0
              ? Array.from({length: 10}, (_, j) => {
                  const a = (j / 10) * Math.PI * 2 + t * 0.6;
                  const r0 = 160;
                  const r1 = 184 + 16 * blaze + 5 * Math.sin(t * 6 + j);
                  return <line key={j} x1={Math.cos(a) * r0} y1={-30 + Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={-30 + Math.sin(a) * r1} stroke="#d9c58c" strokeWidth={12} strokeLinecap="round" opacity={k} />;
                })
              : null}
            <circle cx={0} cy={-30} r={128} fill={k > 0 ? 'url(#bulbOn)' : '#2c2a26'} stroke={k > 0 ? '#fff7dd' : GREY} strokeWidth={9} />
            <path d="M-40 -10 L-18 -60 L0 -10 L18 -60 L40 -10" fill="none" stroke={k > 0 ? '#8a7742' : GREY} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
            <rect x={-62} y={92} width={124} height={34} rx={10} fill={GREY} />
            <rect x={-50} y={130} width={100} height={30} rx={10} fill="#4a463f" />
            <rect x={-34} y={164} width={68} height={24} rx={10} fill={GREY} />
          </g>
        );
      })}
    </Frame>
  );
};

// 10. Write the word in the comments: a comment bubble types it from cue[0], then a send arrow flies off on cue[1].
const Comment: React.FC<IconProps> = ({t, start, cue}) => {
  const typeT = cue(0, 60);
  const sendT = cue(1, 61);
  const word = 'إعلان';
  const n = Math.max(0, Math.min(word.length, Math.floor((t - typeT) / 0.09) + 1));
  const send = p(t, sendT, 0.6, out3);
  return (
    <Frame bg="cream">
      <g transform={`translate(540 1150) scale(${pop(t, start + 0.05, 0.45)}) rotate(${-3 + 1.5 * Math.sin(t * 3)})`}>
        <path d="M-360 -150 H360 Q420 -150 420 -90 V90 Q420 150 360 150 H290 L320 240 L200 150 H-360 Q-420 150 -420 90 V-90 Q-420 -150 -360 -150 Z" fill={INK} />
        <text x={350} y={48} textAnchor="start" direction="rtl" fontFamily="Tajawal, sans-serif" fontWeight={800} fontSize={150} fill="#f3e3b4">
          {t >= typeT ? word.slice(0, n) : ''}
        </text>
        {Math.sin(t * 9) > 0 ? <rect x={t >= typeT ? 330 - n * 76 : 330} y={-80} width={11} height={160} rx={5} fill="#d9c58c" /> : null}
      </g>
      <g transform={`translate(${lerp(230, -260, send)} ${lerp(1480, 1180, send)}) rotate(${-30 - 20 * send}) scale(${pop(t, start + 0.3, 0.4)})`} opacity={1 - send * 0.2}>
        <path d="M-90 0 L90 -70 L50 0 L90 70 Z" fill="url(#goldG)" stroke="#0e0e0e" strokeWidth={9} strokeLinejoin="round" />
      </g>
    </Frame>
  );
};

// 11. I give you my opinion, and follow me: a reply bubble writes itself, and a bell swings in and rings on cue[0].
const Reply: React.FC<IconProps> = ({t, start, cue}) => {
  const bellT = cue(0, 65);
  const rep = pop(t, start + 0.05, 0.5);
  const bell = pop(t, bellT, 0.5);
  const ring = t > bellT ? 18 * Math.sin((t - bellT) * 20) * Math.max(0.15, 1 - (t - bellT) * 0.5) : 0;
  return (
    <Frame bg="dark">
      <g transform={`translate(470 950) scale(${rep})`}>
        <path d="M-330 -130 H330 Q390 -130 390 -70 V70 Q390 130 330 130 H-200 L-300 210 L-270 130 H-330 Q-390 130 -390 70 V-70 Q-390 -130 -330 -130 Z" fill="url(#goldG)" stroke="#0e0e0e" strokeWidth={8} strokeLinejoin="round" />
        {[0, 1, 2].map((i) => {
          const w = (i === 2 ? 320 : 620) * p(t, start + 0.3 + i * 0.2, 0.4);
          return <rect key={i} x={310 - w} y={-72 + i * 56} width={w} height={26} rx={13} fill={INK} opacity={0.85} />;
        })}
      </g>
      {bell > 0 ? (
        <g transform={`translate(640 1420)`}>
          {[0, 1].map((i) => {
            const k = ((t - bellT) * 0.9 + i * 0.5) % 1;
            return <circle key={i} r={140 + 150 * k} fill="none" stroke="#c9b47c" strokeWidth={7} opacity={(1 - k) * 0.6} />;
          })}
          <g transform={`scale(${bell * 1.4}) rotate(${ring} 0 -130)`}>
            <path d="M0 -120 C 70 -120 96 -60 96 0 C 96 50 110 70 132 92 H-132 C -110 70 -96 50 -96 0 C -96 -60 -70 -120 0 -120 Z" fill="url(#goldG)" stroke="#0e0e0e" strokeWidth={7} />
            <circle cx={0} cy={-128} r={18} fill="#d9c58c" stroke="#0e0e0e" strokeWidth={6} />
            <path d="M-34 100 A34 30 0 0 0 34 100 Z" fill={CREAM} stroke="#0e0e0e" strokeWidth={7} />
          </g>
        </g>
      ) : null}
    </Frame>
  );
};

export const ICONS: Record<string, React.FC<IconProps>> = {mute: Mute, sliders: Sliders, test: Test, focus: Focus, stairs: Stairs, type: Type, lock: Lock, sign: Sign, bulbs: Bulbs, comment: Comment, reply: Reply, timer: Mute};

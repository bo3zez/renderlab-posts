import React from 'react';
import {interpolate, Easing} from 'remotion';
import type {Theme} from './theme';
import {clamp, out3, back, io, p, pop, lerp, rnd, GOLD, At, Sparkle, Burst, Rings} from './fx';
import {Phone, Can, Eye} from './old_parts';

// Every visual fills a 1080x800 stage above the text, ACTS OUT its sentence and never stops moving.
// Props: t = current second, start/end = scene range, cue(i, fallbackWordIndex) = second a cue word is spoken.
export type IconProps = {t: number; start: number; end: number; theme: Theme; cue: (i: number, fallback: number) => number};
const full: React.CSSProperties = {position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible'};
const Svg: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1080 800" style={{...full, ...style}}>
    {children}
  </svg>
);
const glow = (a = 0.8, r = 22) => `drop-shadow(0 0 ${r}px rgba(201,180,124,${a}))`;

const CARD_BG = ['linear-gradient(160deg,#f3e3b4,#8a7742)', 'linear-gradient(160deg,#444,#151515)', 'linear-gradient(160deg,#ece6d8,#a59c86)', 'linear-gradient(160deg,#5d4f2a,#1d1a12)', 'linear-gradient(160deg,#d9c58c,#6f5f33)'];
// A video card: play button and two caption bars. dead 0..1 drains its colour.
const AdCard: React.FC<{w: number; h: number; i: number; dead?: number}> = ({w, h, i, dead = 0}) => (
  <div style={{width: w, height: h, borderRadius: w * 0.13, background: CARD_BG[i % 5], position: 'relative', overflow: 'hidden', boxShadow: '0 26px 50px rgba(0,0,0,.5)', border: '3px solid rgba(236,230,216,.3)', filter: dead > 0 ? `grayscale(${dead}) brightness(${1 - 0.55 * dead})` : 'none'}}>
    <div style={{position: 'absolute', left: '50%', top: '40%', width: w * 0.36, height: w * 0.36, marginLeft: -w * 0.18, marginTop: -w * 0.18, borderRadius: '50%', background: 'rgba(0,0,0,.38)'}}>
      <div style={{position: 'absolute', left: '40%', top: '27%', width: 0, height: 0, borderLeft: `${w * 0.13}px solid #fff`, borderTop: `${w * 0.083}px solid transparent`, borderBottom: `${w * 0.083}px solid transparent`}} />
    </div>
    <div style={{position: 'absolute', left: '12%', right: '30%', bottom: '17%', height: w * 0.05, borderRadius: 99, background: 'rgba(255,255,255,.6)'}} />
    <div style={{position: 'absolute', left: '12%', right: '52%', bottom: '9%', height: w * 0.05, borderRadius: 99, background: 'rgba(255,255,255,.32)'}} />
  </div>
);
const Check: React.FC<{r: number}> = ({r}) => (
  <svg viewBox="-50 -50 100 100" style={{width: r * 2, height: r * 2, display: 'block', filter: glow(0.7, 18)}}>
    <circle r={48} fill="url(#goldG)" />
    <path d="M-22 2 L-6 18 L24 -16" fill="none" stroke="#141414" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Filled shopping cart. fill = basket paint, spin = wheel angle.
const Cart: React.FC<{w: number; ink: string; fill: string; spin?: number; lit?: number}> = ({w, ink, fill, spin = 0, lit = 0}) => (
  <svg viewBox="-170 -140 340 280" style={{width: w, height: (w * 280) / 340, display: 'block', overflow: 'visible', filter: `drop-shadow(0 26px 26px rgba(0,0,0,.4))${lit > 0 ? ` drop-shadow(0 0 ${34 * lit}px rgba(201,180,124,${0.85 * lit}))` : ''}`}}>
    <path d="M-158 -112 L-122 -112 L-104 -58" fill="none" stroke={ink} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-116 -62 L136 -62 L108 46 L-86 46 Z" fill={fill} stroke={ink} strokeWidth={9} strokeLinejoin="round" />
    {[-58, -6, 46, 96].map((x) => (
      <line key={x} x1={x} y1={-50} x2={x * 0.86} y2={36} stroke="#141414" strokeWidth={6} opacity={0.3} strokeLinecap="round" />
    ))}
    <line x1={-104} y1={-8} x2={122} y2={-8} stroke="#141414" strokeWidth={6} opacity={0.3} />
    <path d="M-86 46 L-74 80 L104 80" fill="none" stroke={ink} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
    {[-54, 86].map((x) => (
      <g key={x} transform={`translate(${x} 106) rotate(${spin})`}>
        <circle r={23} fill={ink} />
        <line x1={-20} y1={0} x2={20} y2={0} stroke="#b9a572" strokeWidth={5} />
        <line x1={0} y1={-20} x2={0} y2={20} stroke="#b9a572" strokeWidth={5} />
        <circle r={8} fill="#b9a572" />
      </g>
    ))}
  </svg>
);
const Heart: React.FC<{r: number; fill?: string}> = ({r, fill = 'url(#goldG)'}) => (
  <svg viewBox="-70 -64 140 120" style={{width: r * 2, height: (r * 2 * 120) / 140, display: 'block', overflow: 'visible', filter: glow(0.7, 20)}}>
    <path d="M0 46 C-74 0 -56 -60 -26 -52 C-11 -48 -3 -38 0 -27 C3 -38 11 -48 26 -52 C56 -60 74 0 0 46 Z" fill={fill} stroke="#141414" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-36 -30 C-28 -40 -18 -40 -12 -34" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
  </svg>
);
const Play: React.FC<{s: number}> = ({s}) => (
  <div style={{position: 'absolute', left: '50%', top: '44%', width: s, height: s, margin: `${-s / 2}px 0 0 ${-s / 2}px`, borderRadius: '50%', background: 'rgba(0,0,0,.4)'}}>
    <div style={{position: 'absolute', left: s * 0.39, top: s * 0.27, width: 0, height: 0, borderLeft: `${s * 0.35}px solid #fff`, borderTop: `${s * 0.23}px solid transparent`, borderBottom: `${s * 0.23}px solid transparent`}} />
  </div>
);

// 1. The ad reached many people: the phone broadcasts, eyes pop around it on cue[0], a second crowd on cue[1].
const Reach: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const a = cue(0, 2);
  const b = cue(1, 3);
  const inn = pop(t, start, 0.5);
  const d = t - start;
  return (
    <div style={full}>
      <Svg>
        <Rings t={t} from={start} x={540} y={400} c={theme.gold} r0={130} dr={400} n={2} dur={1.1} every={1.1} w={12} />
        <Burst x={540} y={400} k={p(t, b, 0.6)} colors={[theme.gold, theme.ink]} n={22} r0={150} r1={520} w={11} />
      </Svg>
      {Array.from({length: 8}, (_, i) => {
        const ang = ((i * 45 + 22.5) * Math.PI) / 180;
        const k = pop(t, a + i * 0.055, 0.45);
        const x = 540 + Math.cos(ang) * 362;
        const y = 400 + Math.sin(ang) * 266;
        return (
          <At key={i} x={x + 8 * Math.sin(d * 2.2 + i)} y={y + 10 * Math.cos(d * 2.6 + i * 1.3)} s={k * (1 + 0.06 * Math.sin(d * 4 + i))}>
            <Eye w={142} id={`eyeR${i}`} ink={theme.ink} open={0.8 + 0.2 * Math.sin(d * 3 + i * 2)} look={-Math.cos(ang) * 0.9} />
          </At>
        );
      })}
      {Array.from({length: 6}, (_, i) => {
        const ang = (i * 60 * Math.PI) / 180;
        const k = pop(t, b + i * 0.05, 0.4);
        return (
          <At key={i} x={540 + Math.cos(ang) * 452 + 6 * Math.sin(d * 3 + i)} y={400 + Math.sin(ang) * 345 + 8 * Math.cos(d * 2.4 + i)} s={k} o={0.9}>
            <Eye w={84} id={`eyeS${i}`} ink={theme.gold} open={0.9} look={-Math.cos(ang) * 0.9} />
          </At>
        );
      })}
      <At x={540} y={400 + 10 * Math.sin(d * 2.2)} s={inn * (1 + 0.05 * (t >= b ? 1 - p(t, b, 0.5) : 0))}>
        <Phone w={188} h={386} ry={-12 + 8 * Math.sin(d * 1.8)} rx={6} glow={0.5 + 0.3 * Math.sin(d * 5)}>
          <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${130 + d * 60}deg,#1d1a12,#b9a572 55%,#f3e3b4)`}} />
          <Play s={84} />
        </Phone>
      </At>
    </div>
  );
};

// 2. Sales stay the same: an empty grey cart rolls on the spot while eyes pass over it. cue[1] = the shrug.
const Flat: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const b = cue(1, 8);
  const d = t - start;
  const inn = pop(t, start, 0.5);
  const sh = t >= b ? 16 * Math.sin((t - b) * 55) * (1 - p(t, b, 0.5)) : 0;
  return (
    <div style={full}>
      {[0, 1, 2].map((i) => {
        const x = ((i * 440 + d * 380) % 1320) - 120;
        return (
          <At key={i} x={x} y={120 + (i % 2) * 70} s={0.9 + 0.1 * Math.sin(d * 3 + i)} o={Math.min(1, inn * 2)}>
            <Eye w={150} id={`eyeF${i}`} ink={theme.ink} open={0.9} look={Math.max(-1, Math.min(1, (540 - x) / 380))} />
          </At>
        );
      })}
      <Svg>
        <line x1={40} y1={672} x2={1040} y2={672} stroke={theme.dim} strokeWidth={10} strokeLinecap="round" />
        {Array.from({length: 12}, (_, i) => {
          const x = ((((i * 110 - d * 300) % 1320) + 1320) % 1320) - 120;
          return <rect key={i} x={x} y={696} width={56} height={10} rx={5} fill={theme.dim} opacity={0.6} />;
        })}
        <Rings t={t} from={b} x={540} y={470} c={theme.dim} r0={200} dr={220} n={2} dur={0.8} />
      </Svg>
      <At x={540 + sh} y={478 + 5 * Math.sin(d * 11)} s={inn} r={2 * Math.sin(d * 5)}>
        <Cart w={470} ink={theme.ink} fill="#5b574f" spin={d * 320} />
      </At>
    </div>
  );
};

// 3. A view is not a purchase: eye on one side, cart on the other, the "not equal" sign builds on cue[0] and slams on cue[1].
const NotEq: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const a = cue(0, 10);
  const b = cue(1, 11);
  const d = t - start;
  const bars = p(t, a, 0.3);
  const slash = pop(t, b, 0.35);
  const sh = t >= b ? 14 * Math.sin((t - b) * 60) * (1 - p(t, b, 0.5)) : 0;
  return (
    <div style={full}>
      <Svg>
        <Rings t={t} from={b} x={540} y={400} c={theme.gold} r0={120} dr={380} n={3} dur={0.9} w={13} />
        <Burst x={540} y={400} k={p(t, b, 0.55)} colors={[theme.gold, theme.ink]} n={18} r0={140} r1={470} w={12} />
      </Svg>
      <At x={232} y={400 + 12 * Math.sin(d * 2.6)} s={pop(t, start, 0.5) * (1 + 0.05 * Math.sin(d * 4))}>
        <Eye w={330} id="eyeNE" ink={theme.ink} open={0.85 + 0.15 * Math.sin(d * 2.3)} look={0.55 + 0.35 * Math.sin(d * 3)} />
      </At>
      <At x={850 + sh} y={410 + 10 * Math.cos(d * 2.4)} s={pop(t, start + 0.18, 0.5)} r={3 * Math.sin(d * 3)}>
        <Cart w={320} ink={theme.ink} fill="#5b574f" spin={d * 120} />
      </At>
      <At x={540} y={400} s={1 + 0.06 * Math.sin(d * 6)}>
        <div style={{width: 190, height: 190, position: 'relative', filter: glow(0.8, 22)}}>
          <div style={{position: 'absolute', left: 10, top: 48, width: 170, height: 34, borderRadius: 17, background: 'linear-gradient(100deg,#f3e3b4,#b9a572)', transform: `scaleX(${bars})`}} />
          <div style={{position: 'absolute', left: 10, top: 108, width: 170, height: 34, borderRadius: 17, background: 'linear-gradient(100deg,#f3e3b4,#b9a572)', transform: `scaleX(${p(t, a + 0.08, 0.3)})`}} />
          <div style={{position: 'absolute', left: -20, top: 80, width: 230, height: 30, borderRadius: 15, background: theme.ink, transform: `rotate(-58deg) scale(${slash})`, boxShadow: '0 8px 20px rgba(0,0,0,.5)'}} />
        </div>
      </At>
    </div>
  );
};

// 4. The viewer saw nice shots: the eye opens on cue[0], shiny cards stream past from cue[1], sparkles on cue[2].
const Shots: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const saw = cue(0, 13);
  const shots = cue(1, 14);
  const nice = cue(2, 15);
  const d = t - start;
  const up = p(t, shots - 0.12, 0.45, io);
  const kN = p(t, nice, 0.4);
  const idle = Math.max(0, t - nice);
  return (
    <div style={full}>
      {Array.from({length: 6}, (_, i) => {
        const x = ((((i * 250 - (t - shots) * 230) % 1500) + 1500) % 1500) - 200;
        const k = pop(t, shots + i * 0.04, 0.4);
        return (
          <At key={i} x={x} y={500 + 14 * Math.sin(d * 3 + i * 1.4)} s={k * (1 + 0.05 * kN)} r={(i % 2 ? 4 : -4) + 2 * Math.sin(d * 2 + i)}>
            <div style={{filter: kN > 0 ? glow(0.6 * kN, 26) : 'none'}}>
              <AdCard w={196} h={340} i={i} />
            </div>
          </At>
        );
      })}
      <Svg>
        <Rings t={t} from={saw} x={540} y={lerp(380, 130, up)} c={theme.gold} r0={150} dr={260} n={2} dur={0.8} />
        <Burst x={540} y={500} k={p(t, nice, 0.55)} colors={[theme.gold, theme.ink]} n={18} r0={120} r1={520} w={10} />
        {kN > 0
          ? Array.from({length: 9}, (_, i) => <Sparkle key={i} x={90 + i * 112 + 30 * rnd(i, 'sx')} y={i % 2 ? 300 + 40 * rnd(i, 'sy') : 700 + 40 * rnd(i, 'sy')} s={(18 + 24 * rnd(i, 'sz')) * (0.45 + 0.55 * Math.sin(idle * 8 + i * 2)) * kN} r={idle * 80} fill={i % 2 ? theme.ink : GOLD.hi} />)
          : null}
      </Svg>
      <At x={540} y={lerp(380, 130, up) + 8 * Math.sin(d * 3)} s={pop(t, start, 0.5) * lerp(1.7, 1, up)}>
        <Eye w={240} id="eyeSh" ink={theme.ink} open={t < saw ? 0.35 + 0.1 * Math.sin(d * 6) : 0.35 + 0.65 * pop(t, saw, 0.3)} look={t < shots ? 0 : Math.sin((t - shots) * 3.2)} />
      </At>
    </div>
  );
};

// 5. He did not get what the product is, or why he needs it: the product blurs out, question marks land on cue[0] and cue[1].
const Unknown: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const what = cue(0, 19);
  const why = cue(1, 21);
  const d = t - start;
  const fog = p(t, start + 0.1, 0.6);
  const q = (at: number, x: number, y: number, size: number, color: string, rot: number, i: number) => {
    const k = pop(t, at, 0.45);
    if (k <= 0) return null;
    return (
      <At key={i} x={x + 8 * Math.sin(d * 2.4 + i)} y={y + 14 * Math.sin(d * 3 + i * 2)} s={k * (1 + 0.07 * Math.sin(d * 6 + i))} r={rot + 7 * Math.sin(d * 2.8 + i)}>
        <div style={{fontFamily: 'Tajawal, sans-serif', fontWeight: 800, fontSize: size, lineHeight: 1, color, textShadow: `0 0 40px ${theme.glow}, 0 14px 0 rgba(0,0,0,.45)`}}>؟</div>
      </At>
    );
  };
  const scan = 540 + 150 * Math.sin(d * 2.6);
  return (
    <div style={full}>
      <Svg>
        <ellipse cx={540} cy={680} rx={210 + 10 * Math.sin(d * 3)} ry={30} fill="#000" opacity={0.45} />
        <Rings t={t} from={what} x={540} y={400} c={theme.gold} r0={170} dr={230} n={2} dur={0.9} />
        <Rings t={t} from={why} x={540} y={400} c={theme.ink} r0={170} dr={230} n={2} dur={0.9} />
      </Svg>
      <At x={540} y={410 + 10 * Math.sin(d * 2.2)} s={pop(t, start, 0.5)} r={5 * Math.sin(d * 1.9)}>
        <div style={{filter: `blur(${fog * (7 + 3 * Math.sin(d * 4))}px) grayscale(${fog}) brightness(${1 - 0.5 * fog})`, opacity: 1 - 0.15 * fog}}>
          <Can h={480} tone="light" />
        </div>
      </At>
      <div style={{position: 'absolute', left: scan - 9, top: 150, width: 18, height: 520, borderRadius: 9, background: 'linear-gradient(180deg,transparent,#f3e3b4,transparent)', opacity: 0.55 * fog, filter: 'blur(2px)'}} />
      {q(what, 835, 300, 380, '#c9b47c', 10, 0)}
      {q(why, 235, 330, 280, theme.ink, -14, 1)}
      {q(why + 0.14, 300, 640, 150, theme.dim, 8, 2)}
      {q(what + 0.14, 800, 660, 130, theme.dim, -10, 3)}
    </div>
  );
};

// 6. He likes the video and keeps scrolling: a heart bursts on cue[0], then the whole thing is flicked away on cue[1].
const LikeSwipe: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const like = cue(0, 25);
  const no = cue(1, 28);
  const d = t - start;
  const inn = pop(t, start, 0.5);
  const kNo = p(t, no - 0.05, 0.3);
  const sw = 240;
  const sh = 520;
  const scroll = t < no ? 0 : (1 - (1 - p(t, no, 0.3)) ** 2) + Math.max(0, t - no - 0.3) * 3.4;
  const hk = pop(t, like, 0.5);
  return (
    <div style={full}>
      <Svg>
        <Rings t={t} from={like} x={540} y={380} c={theme.gold} r0={150} dr={300} n={3} dur={0.9} w={12} />
        <Burst x={540} y={380} k={p(t, like, 0.55)} colors={[theme.gold, theme.ink]} n={16} r0={150} r1={430} w={11} />
        {[0, 1, 2].map((i) =>
          [222, 858].map((x) => {
            const dd = ((t - no + 0.05 - i * 0.11) % 0.62) / 0.62;
            if (t < no - 0.05 || dd < 0) return null;
            const y = 610 - dd * 420;
            return <path key={`${i}-${x}`} d={`M${x - 50} ${y + 38} L${x} ${y} L${x + 50} ${y + 38}`} fill="none" stroke={i === 0 ? theme.ink : theme.dim} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(dd * Math.PI)} />;
          }),
        )}
      </Svg>
      <At x={540} y={400 - 24 * kNo + 8 * Math.sin(d * 2.4)} s={inn}>
        <Phone w={270} h={552} ry={-9 + 6 * Math.sin(d * 1.8)} rx={6} rz={-5 * kNo} glow={0.7 * Math.min(1, hk) * (1 - kNo)}>
          <div style={{position: 'absolute', left: 0, top: 0, width: sw + 8, transform: `translateY(${-((scroll % 4) * (sh + 14))}px)`}}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} style={{height: sh, marginBottom: 14, position: 'relative'}}>
                <div style={{position: 'absolute', inset: 0, background: i === 0 ? `linear-gradient(${150 + t * 40}deg,#1d1a12,#b9a572 55%,#f3e3b4)` : CARD_BG[(i % 4) + 1], filter: i === 0 ? 'none' : 'grayscale(.7) brightness(.7)'}} />
                <Play s={92} />
              </div>
            ))}
          </div>
        </Phone>
      </At>
      {Array.from({length: 6}, (_, i) => {
        const dd = t - like - 0.1 - i * 0.16;
        if (dd < 0) return null;
        const c = (dd % 1.3) / 1.3;
        const x = 540 + (rnd(i, 'hx') - 0.5) * 560;
        return (
          <At key={i} x={x + 20 * Math.sin(dd * 4 + i)} y={560 - c * 470 - 300 * kNo} s={(0.5 + 0.5 * rnd(i, 'hs')) * Math.sin(c * Math.PI)} o={(1 - kNo) * Math.sin(c * Math.PI)} r={(rnd(i, 'hr') - 0.5) * 40}>
            <Heart r={44} />
          </At>
        );
      })}
      <At x={540} y={370 - 420 * kNo} s={hk * (1 + 0.08 * Math.sin(d * 7)) * (1 - 0.5 * kNo)} o={1 - kNo} r={-8 + 4 * Math.sin(d * 3)}>
        <Heart r={128} />
      </At>
    </div>
  );
};

// 7. Make the product the hero of the shot: spotlights search, lock on the product as it lands on cue[0], and it is crowned on cue[1].
const Hero: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const prod = cue(0, 31);
  const hero = cue(1, 33);
  const d = t - start;
  const lock = p(t, prod - 0.1, 0.35, io);
  const land = p(t, prod - 0.12, 0.32, Easing.in(Easing.quad));
  const sq = t >= prod + 0.2 ? 1 - p(t, prod + 0.2, 0.35) : 0;
  const k = pop(t, hero, 0.5);
  const idle = Math.max(0, t - hero);
  const beam = (sx: number, ph: number, i: number) => {
    const tx = lerp(540 + 250 * Math.sin(d * 3.2 + ph), 540 + 14 * Math.sin(d * 2 + ph), lock);
    return <polygon key={i} points={`${sx - 22},-70 ${sx + 22},-70 ${tx + 190},668 ${tx - 190},668`} fill="url(#beamG)" opacity={0.5 + 0.25 * lock + 0.08 * Math.sin(d * 9 + i)} />;
  };
  return (
    <div style={full}>
      <Svg>
        <defs>
          <linearGradient id="beamG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b9a572" stopOpacity="0.95" />
            <stop offset="1" stopColor="#f3e3b4" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        {beam(170, 0, 0)}
        {beam(910, 2.1, 1)}
        <Rings t={t} from={start + 0.1} x={540} y={664} c={theme.gold} r0={60} dr={110} n={1} dur={0.8} every={0.8} w={8} />
        <ellipse cx={540} cy={724} rx={262} ry={44} fill="#3b3424" />
        <rect x={278} y={664} width={524} height={60} fill="url(#goldBand)" />
        <ellipse cx={540} cy={664} rx={262} ry={44} fill="url(#goldG)" stroke="#1b1b1b" strokeWidth={5} />
        <ellipse cx={540} cy={664} rx={190} ry={30} fill="#fff7dd" opacity={0.35 + 0.3 * lock} />
        <Burst x={540} y={400} k={p(t, hero, 0.6)} colors={[theme.gold, theme.ink]} n={22} r0={200} r1={560} w={13} />
        <Rings t={t} from={hero} x={540} y={400} c={theme.gold} r0={200} dr={230} n={3} dur={0.95} w={14} />
      </Svg>
      <At x={540} y={lerp(-330, 440, land) + 26 * sq * 0.5 + 6 * Math.sin(idle * 2.6)} s={(1 + 0.08 * (t >= hero ? 1 - p(t, hero, 0.5) : 0)) * (1 - 0.05 * sq)} r={lerp(-14, 0, land) + (t >= hero ? 3 * Math.sin(idle * 2.2) : 0)}>
        <Can h={440} tone="dark" />
      </At>
      <At x={540} y={lerp(40, 222, Math.min(1.08, k)) + 6 * Math.sin(idle * 2.6)} s={k} r={-3 + 3 * Math.sin(idle * 2.2)}>
        <svg viewBox="-90 -60 180 120" style={{width: 230, height: 153, display: 'block', overflow: 'visible', filter: glow(0.8, 20)}}>
          <path d="M-70 44 L-82 -30 L-38 6 L0 -50 L38 6 L82 -30 L70 44 Z" fill="url(#goldG)" stroke="#1b1b1b" strokeWidth={6} strokeLinejoin="round" />
          <rect x={-70} y={30} width={140} height={16} fill="#1b1b1b" opacity={0.35} />
          {[[-82, -30], [0, -50], [82, -30]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={11} fill="#fff7dd" stroke="#1b1b1b" strokeWidth={5} />
          ))}
        </svg>
      </At>
      <Svg>
        {t >= hero
          ? Array.from({length: 8}, (_, i) => {
              const a = (i / 8) * Math.PI * 2 + idle * 0.5;
              const rr = 300 + 60 * rnd(i, 'hr');
              return <Sparkle key={i} x={540 + Math.cos(a) * rr * 1.15} y={400 + Math.sin(a) * rr * 0.95} s={(18 + 26 * rnd(i, 'hs')) * (0.5 + 0.5 * Math.sin(idle * 7 + i * 1.7)) * Math.min(1, k)} r={idle * 70} fill={i % 2 ? theme.ink : theme.gold} />;
            })
          : null}
      </Svg>
    </div>
  );
};

// 8. Show what it does and the benefit it gives the customer: the product powers up on cue[0], a benefit seal lands on cue[1], confirmed on cue[2].
const Benefit: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const does = cue(0, 37);
  const gain = cue(1, 39);
  const cust = cue(2, 42);
  const d = t - start;
  const sh = t >= does ? 12 * Math.sin((t - does) * 50) * (1 - p(t, does, 0.5)) : 0;
  const bolt = pop(t, does, 0.45);
  const seal = pop(t, gain, 0.5);
  const idle = Math.max(0, t - gain);
  const SX = 800;
  const SY = 430;
  return (
    <div style={full}>
      <Svg>
        <Rings t={t} from={does} x={285} y={420} c={theme.gold} r0={150} dr={210} n={2} dur={0.9} every={0.9} w={10} />
        {t >= does
          ? Array.from({length: 7}, (_, i) => {
              const c = ((((t - does) * 0.9 + i / 7) % 1) + 1) % 1;
              const x = lerp(400, SX - 150 * Math.min(1, seal), c);
              return <circle key={i} cx={x} cy={SY - 10 - 90 * Math.sin(c * Math.PI)} r={15 * (1 - c * 0.4)} fill={i % 2 ? theme.ink : 'url(#goldG)'} opacity={Math.sin(c * Math.PI)} />;
            })
          : null}
        <Burst x={SX} y={SY} k={p(t, gain, 0.55)} colors={[theme.gold, theme.ink]} n={18} r0={150} r1={400} w={11} />
        <Rings t={t} from={gain} x={SX} y={SY} c={theme.gold} r0={150} dr={240} n={3} dur={0.9} w={12} />
        {seal > 0 ? (
          <g transform={`translate(${SX} ${SY + 8 * Math.sin(idle * 3)}) scale(${seal * 2.25}) rotate(${idle * 22})`} style={{filter: glow(0.75, 12)}}>
            <path d="M0 -70 L20 -52 L46 -54 L52 -28 L72 -10 L58 12 L62 38 L36 44 L22 66 L0 54 L-22 66 L-36 44 L-62 38 L-58 12 L-72 -10 L-52 -28 L-46 -54 L-20 -52 Z" fill="url(#goldG)" stroke="#1b1b1b" strokeWidth={4} strokeLinejoin="round" />
            <circle r={40} fill="#1b1b1b" opacity={0.9} />
            <Sparkle x={0} y={0} s={30} r={-idle * 22} fill="#f3e3b4" />
          </g>
        ) : null}
        {seal > 0 ? [0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={SX - 200 + i * 100 + 20 * rnd(i, 'ba')} y={i % 2 ? SY - 240 + 30 * rnd(i, 'bb') : SY + 230 + 30 * rnd(i, 'bb')} s={(16 + 18 * rnd(i, 'bc')) * (0.5 + 0.5 * Math.sin(idle * 7 + i * 2))} r={idle * 70} fill={i % 2 ? theme.gold : theme.ink} />) : null}
      </Svg>
      <At x={285 + sh} y={420 + 10 * Math.sin(d * 2.4)} s={pop(t, start, 0.5)} r={-6 + 4 * Math.sin(d * 2)}>
        <Can h={470} tone="dark" />
      </At>
      <At x={445} y={175 + 8 * Math.sin(d * 4)} s={bolt * (1 + 0.08 * Math.sin(d * 9))} r={10}>
        <svg viewBox="-60 -60 120 120" style={{width: 170, height: 170, display: 'block', filter: glow(0.8, 18)}}>
          <circle r={54} fill="url(#goldG)" stroke="#1b1b1b" strokeWidth={5} />
          <path d="M9 -42 L-26 6 L-3 6 L-11 42 L26 -8 L3 -8 Z" fill="#141414" />
        </svg>
      </At>
      <At x={SX + 140} y={SY - 150} s={pop(t, cust, 0.45) * (1 + 0.05 * Math.sin(d * 5))}>
        <Check r={62} />
      </At>
    </div>
  );
};

// 9. Then whoever sees it, buys: the eye locks on the product on cue[0], and it drops into the cart on cue[1].
const Buy: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const see = cue(0, 45);
  const buy = cue(1, 46);
  const d = t - start;
  const drop = p(t, buy, 0.2, Easing.in(Easing.quad));
  const landT = buy + 0.2;
  const done = t >= landT;
  const idle = Math.max(0, t - landT);
  const sq = done ? 1 - p(t, landT, 0.4) : 0;
  const CX = 600;
  const cy = lerp(215 + 12 * Math.sin(d * 2.6), 438, drop);
  return (
    <div style={full}>
      <Svg>
        <Rings t={t} from={see} x={205} y={170} c={theme.gold} r0={130} dr={200} n={2} dur={0.8} />
        {t >= see && !done
          ? Array.from({length: 5}, (_, i) => {
              const c = ((((t - see) * 1.6 + i / 5) % 1) + 1) % 1;
              return <circle key={i} cx={lerp(330, CX - 110, c)} cy={lerp(180, cy, c)} r={12} fill="url(#goldG)" opacity={Math.sin(c * Math.PI)} />;
            })
          : null}
        <ellipse cx={CX - 6} cy={720} rx={230} ry={24} fill="#000" opacity={0.4} />
      </Svg>
      <At x={205} y={170 + 8 * Math.sin(d * 3)} s={pop(t, start, 0.5) * (1 + 0.08 * (t >= see ? 1 - p(t, see, 0.4) : 0))}>
        <Eye w={260} id="eyeBuy" ink={theme.ink} open={t < see ? 0.55 + 0.08 * Math.sin(d * 5) : 0.55 + 0.45 * pop(t, see, 0.3)} look={0.8} />
      </At>
      <At x={CX + 8} y={cy} s={pop(t, start + 0.12, 0.5)} r={done ? 4 : 7 * Math.sin(d * 2.2)}>
        <Can h={300} tone="light" />
      </At>
      <At x={CX} y={548 + 22 * sq + 5 * Math.sin(idle * 3)} s={pop(t, start + 0.2, 0.5) * (1 + 0.07 * sq)} r={done ? 2 * Math.sin(idle * 3) : 0}>
        <Cart w={460} ink={theme.ink} fill={done ? 'url(#goldG)' : '#5b574f'} spin={done ? idle * 200 : 0} lit={done ? 0.8 : 0} />
      </At>
      <Svg>
        <Burst x={CX} y={470} k={p(t, landT, 0.6)} colors={[theme.gold, theme.ink]} n={22} r0={180} r1={560} w={13} />
        <Rings t={t} from={landT} x={CX} y={480} c={theme.gold} r0={200} dr={230} n={3} dur={1} w={14} />
        {done ? <Rings t={t} from={landT + 1} x={CX} y={480} c={theme.gold} r0={200} dr={110} n={1} dur={1.2} every={1.2} w={8} /> : null}
        {done
          ? Array.from({length: 34}, (_, i) => {
              const a = -Math.PI * (0.1 + 0.8 * rnd(i, 'ca'));
              const v = 420 + 560 * rnd(i, 'cv');
              const x = CX + Math.cos(a) * v * idle * 0.9;
              const y = 430 + Math.sin(a) * v * idle + 560 * idle * idle;
              const o = Math.max(0, 1 - idle / 2);
              return <rect key={i} x={-9} y={-5} width={18 + 10 * rnd(i, 'cw')} height={10} rx={3} fill={i % 3 === 0 ? theme.ink : i % 3 === 1 ? GOLD.hi : GOLD.mid} opacity={o} transform={`translate(${x} ${y}) rotate(${idle * (300 + 400 * rnd(i, 'cr')) + i * 40})`} />;
            })
          : null}
        {done ? [0, 1, 2, 3, 4, 5].map((i) => <Sparkle key={i} x={[150, 330, 930, 980, 120, 900][i]} y={[430, 640, 150, 520, 650, 700][i]} s={(18 + 20 * rnd(i, 'zz')) * (0.5 + 0.5 * Math.sin(idle * 6 + i * 2))} r={idle * 70} fill={i % 2 ? theme.ink : GOLD.hi} />) : null}
      </Svg>
      <At x={885} y={255} s={pop(t, landT + 0.05, 0.5) * (1 + 0.05 * Math.sin(idle * 4))}>
        <Check r={78} />
      </At>
    </div>
  );
};

export const ICONS: Record<string, React.FC<IconProps>> = {reach: Reach, flat: Flat, noteq: NotEq, shots: Shots, unknown: Unknown, likeswipe: LikeSwipe, hero: Hero, benefit: Benefit, buy: Buy, timer: Reach};

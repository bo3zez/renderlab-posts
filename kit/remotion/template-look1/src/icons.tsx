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

// 1. A stopwatch ring drains around the phone: the first seconds are running out. cue[0] = punch word.
const Timer: React.FC<IconProps> = ({t, start, end, theme, cue}) => {
  const inn = pop(t, start, 0.7);
  const hit = cue(0, 3);
  const drain = interpolate(t, [start + 0.25, end], [0, 0.84], clamp);
  const punch = t >= hit ? 1 + 0.09 * (1 - p(t, hit, 0.5)) : 1;
  const R = 268;
  const C = 2 * Math.PI * R;
  const ha = (-90 + 360 * drain) * (Math.PI / 180);
  const ry = -15 + 9 * Math.sin((t - start) * 1.7);
  return (
    <div style={full}>
      <Svg>
        <g transform={`translate(540 410) scale(${inn * punch})`}>
          {Array.from({length: 48}, (_, i) => {
            const a = (i / 48) * Math.PI * 2 - Math.PI / 2;
            const on = i / 48 >= drain;
            const r1 = R + 34;
            const r2 = R + (i % 4 === 0 ? 66 : 52);
            return <line key={i} x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * r2} y2={Math.sin(a) * r2} stroke={on ? theme.gold : theme.dim} strokeWidth={i % 4 === 0 ? 8 : 5} strokeLinecap="round" opacity={on ? 1 : 0.4} />;
          })}
          <rect x={-30} y={-R - 122} width={60} height={46} rx={12} fill="url(#goldG)" />
          <rect x={-12} y={-R - 80} width={24} height={30} fill={theme.gold} />
          <circle r={R} fill="none" stroke={theme.dim} strokeWidth={16} opacity={0.3} />
          <g style={{filter: glow(0.75, 20)}}>
            <circle r={R} fill="none" stroke="url(#goldG)" strokeWidth={22} strokeLinecap="round" strokeDasharray={`${C * (1 - drain)} ${C}`} strokeDashoffset={-C * drain} transform="rotate(-90)" />
            <circle cx={Math.cos(ha) * R} cy={Math.sin(ha) * R} r={20} fill="#fff7dd" />
          </g>
        </g>
        <Rings t={t} from={hit} x={540} y={410} c={theme.gold} r0={268} dr={110} n={2} />
      </Svg>
      <At x={540} y={410 + 14 * Math.sin((t - start) * 2.2)} s={inn}>
        <Phone w={228} h={456} ry={ry} rx={7}>
          <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${130 + (t - start) * 45}deg,#1d1a12,#b9a572 55%,#f3e3b4)`}} />
          <div style={{position: 'absolute', left: '50%', top: '46%', width: 96, height: 96, margin: '-48px 0 0 -48px', borderRadius: '50%', background: 'rgba(0,0,0,.4)', transform: `scale(${1 + 0.08 * Math.sin((t - start) * 7)})`}}>
            <div style={{position: 'absolute', left: 38, top: 26, width: 0, height: 0, borderLeft: '34px solid #fff', borderTop: '22px solid transparent', borderBottom: '22px solid transparent'}} />
          </div>
          <div style={{position: 'absolute', left: 18, right: 18, bottom: 26, height: 8, borderRadius: 9, background: 'rgba(0,0,0,.4)'}}>
            <div style={{width: `${(drain / 0.84) * 100}%`, height: '100%', borderRadius: 9, background: '#fff'}} />
          </div>
        </Phone>
      </At>
    </div>
  );
};

// 2. Stay or swipe: the phone lights up on cue[0], then the feed is flicked away on cue[1].
const Decide: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const yes = cue(0, 4);
  const no = cue(1, 6);
  const inn = pop(t, start, 0.55);
  const kNo = p(t, no - 0.05, 0.3);
  const g = p(t, yes, 0.35) * (1 - kNo);
  const sw = 232;
  const sh = 512;
  const scroll = t < no ? 0 : (1 - (1 - p(t, no, 0.3)) ** 2) * 1 + Math.max(0, t - no - 0.3) * 3.2;
  const fill = interpolate(t, [yes, no], [0.08, 0.7], clamp);
  const touch = interpolate(t, [no - 0.12, no + 0.22], [0, 1], {...clamp, easing: io});
  return (
    <div style={full}>
      <Svg>
        <Rings t={t} from={yes} x={540} y={400} c={theme.gold} r0={210} dr={230} n={3} dur={1} />
        {[0, 1, 2].map((i) =>
          [250, 830].map((x) => {
            const d = ((t - no + 0.05 - i * 0.11) % 0.62) / 0.62;
            if (t < no - 0.05 || d < 0) return null;
            const y = 590 - d * 400;
            return <path key={`${i}-${x}`} d={`M${x - 46} ${y + 34} L${x} ${y} L${x + 46} ${y + 34}`} fill="none" stroke={i === 0 ? theme.ink : theme.dim} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(d * Math.PI)} />;
          }),
        )}
      </Svg>
      <At x={540} y={400 - 26 * kNo} s={inn * (1 + 0.05 * g)}>
        <Phone w={262} h={544} ry={-10 + 6 * Math.sin(t * 1.9)} rx={6} rz={-5 * kNo} glow={g}>
          <div style={{position: 'absolute', left: 0, top: 0, width: sw + 8, transform: `translateY(${-((scroll % 4) * (sh + 14))}px)`}}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} style={{height: sh, marginBottom: 14, position: 'relative'}}>
                <div style={{position: 'absolute', inset: 0, background: i === 0 ? `linear-gradient(${150 + t * 40}deg,#1d1a12,#b9a572 55%,#f3e3b4)` : CARD_BG[(i % 4) + 1], filter: i === 0 ? 'none' : 'grayscale(.7) brightness(.7)'}} />
                <div style={{position: 'absolute', left: '50%', top: '44%', width: 92, height: 92, margin: '-46px 0 0 -46px', borderRadius: '50%', background: 'rgba(0,0,0,.4)'}}>
                  <div style={{position: 'absolute', left: 36, top: 25, width: 0, height: 0, borderLeft: '32px solid #fff', borderTop: '21px solid transparent', borderBottom: '21px solid transparent'}} />
                </div>
                {i === 0 ? (
                  <div style={{position: 'absolute', left: 18, right: 18, bottom: 28, height: 9, borderRadius: 9, background: 'rgba(0,0,0,.4)'}}>
                    <div style={{width: `${fill * 100}%`, height: '100%', borderRadius: 9, background: '#fff'}} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          {touch > 0 && touch < 1 ? <div style={{position: 'absolute', left: sw / 2 - 30, top: lerp(400, 90, touch), width: 76, height: 76, borderRadius: '50%', background: 'rgba(255,253,246,.55)', border: '4px solid #fff', opacity: Math.sin(touch * Math.PI)}} /> : null}
        </Phone>
      </At>
      <At x={676} y={150} s={pop(t, yes + 0.05, 0.45) * (1 - kNo)}>
        <Check r={62} />
      </At>
    </div>
  );
};

// 3. Many ads, and the viewer is lost: cards fan out under a watching eye, then go grey as it shuts on cue[0].
const Lost: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const lose = cue(0, 9);
  const kL = p(t, lose, 0.3);
  const away = p(t, lose + 0.25, 0.6, io);
  return (
    <div style={full}>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = pop(t, start + 0.08 + i * 0.14, 0.5);
        const d = p(t, lose + 0.05 * i, 0.4);
        const off = i - 2;
        const bob = 10 * Math.sin((t - start) * 2.4 + i);
        return (
          <At key={i} x={540 + off * 186} y={500 + Math.abs(off) * 30 + bob * (1 - d) + (1 - a) * 260 + d * (40 + 30 * rnd(i, 'f'))} s={a * (1 - 0.08 * d)} r={off * 8 + d * (rnd(i, 'rt') - 0.5) * 34} o={Math.min(1, a * 2) * (1 - 0.35 * d)}>
            <AdCard w={176} h={310} i={i} dead={d} />
          </At>
        );
      })}
      <Svg>
        {kL > 0 ? <path d="M70 690 L1010 330" stroke={theme.ink} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p(t, lose, 0.22)} opacity={0.9 * (1 - p(t, lose + 0.5, 0.5))} /> : null}
        <Rings t={t} from={lose} x={540} y={480} c={theme.dim} r0={110} dr={250} n={2} dur={0.8} />
      </Svg>
      <At x={540} y={150 - 140 * away} s={pop(t, start, 0.5) * (1 + 0.06 * Math.sin(t * 3))} o={1 - away}>
        <Eye w={250} id="eyeLost" ink={theme.ink} open={(1 - kL) * (0.85 + 0.15 * Math.sin(t * 2.1))} look={Math.sin((t - start) * 3.4)} />
      </At>
    </div>
  );
};

// 4. A logo, then a long intro: the logo spins on cue[0], a slow bar crawls on cue[1], while the viewer's attention drains.
const Intro: React.FC<IconProps> = ({t, start, end, theme, cue}) => {
  const logoT = cue(0, 14);
  const introT = cue(1, 16);
  const inn = pop(t, start, 0.55);
  const drain = interpolate(t, [logoT - 0.1, end - 0.25], [0, 0.94], {...clamp, easing: Easing.in(Easing.quad)});
  const lg = pop(t, logoT, 0.5);
  const bar = p(t, introT, 0.3);
  const crawl = 0.06 + 0.2 * interpolate(t, [introT, end], [0, 1], clamp);
  const low = drain > 0.75 ? 0.55 + 0.45 * Math.sin(t * 22) : 1;
  return (
    <div style={full}>
      <At x={390} y={410 + 10 * Math.sin(t * 2)} s={inn}>
        <Phone w={280} h={560} ry={13 + 5 * Math.sin(t * 1.5)} rx={6}>
          <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 40%, #2a2a2a, #0b0b0b 70%)'}} />
          <div style={{position: 'absolute', left: '50%', top: '38%', transform: `translate(-50%,-50%) scale(${lg}) rotate(${(t - logoT) * 50}deg)`}}>
            <svg viewBox="-60 -60 120 120" style={{width: 150, height: 150, display: 'block', filter: glow(0.5, 14)}}>
              <path d="M0 -52 L45 -26 L45 26 L0 52 L-45 26 L-45 -26 Z" fill="none" stroke="url(#goldG)" strokeWidth={9} strokeLinejoin="round" />
              <circle r={17} fill="url(#goldG)" />
            </svg>
          </div>
          <div style={{position: 'absolute', left: 34, right: 34, top: '63%', height: 14, borderRadius: 9, background: 'rgba(236,230,216,.16)', opacity: bar}}>
            <div style={{width: `${crawl * 100}%`, height: '100%', borderRadius: 9, background: '#ece6d8'}} />
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{position: 'absolute', left: 105 + i * 26, top: '72%', width: 13, height: 13, borderRadius: '50%', background: '#ece6d8', opacity: bar * (0.35 + 0.65 * Math.max(0, Math.sin(t * 6 - i * 0.9))), transform: `translateY(${-8 * Math.max(0, Math.sin(t * 6 - i * 0.9))}px)`}} />
          ))}
        </Phone>
      </At>
      <At x={770} y={150} s={pop(t, start + 0.15, 0.5)}>
        <Eye w={210} id="eyeIntro" ink={theme.ink} open={1 - 0.82 * drain} look={-0.75} />
      </At>
      <At x={770} y={470} s={pop(t, start + 0.25, 0.5)}>
        <div style={{width: 150, height: 400, position: 'relative'}}>
          <div style={{position: 'absolute', left: 48, top: -22, width: 54, height: 26, borderRadius: '10px 10px 0 0', background: theme.ink}} />
          <div style={{position: 'absolute', inset: 0, borderRadius: 38, border: `9px solid ${theme.ink}`, boxSizing: 'border-box', overflow: 'hidden', background: 'rgba(0,0,0,.25)'}}>
            <div style={{position: 'absolute', left: 12, right: 12, bottom: 12, height: `calc(${(1 - drain) * 100}% - 24px)`, minHeight: 8, borderRadius: 22, background: drain > 0.75 ? theme.dim : 'linear-gradient(180deg,#f3e3b4,#b9a572 60%,#7d6b3c)', opacity: low, boxShadow: drain > 0.75 ? 'none' : '0 0 40px rgba(201,180,124,.6)'}} />
          </div>
        </div>
      </At>
      <Svg>
        {[0, 1, 2, 3].map((i) => {
          const d = (((t - logoT) * 0.9 + i * 0.25) % 1 + 1) % 1;
          if (t < logoT) return null;
          return <circle key={i} cx={lerp(700, 560, d)} cy={470 - 60 * Math.sin(d * Math.PI)} r={9 * (1 - d * 0.5)} fill={theme.gold} opacity={(1 - drain) * Math.sin(d * Math.PI)} />;
        })}
      </Svg>
    </div>
  );
};

// 5. Start with the strongest shot: the product bursts out of the phone on cue[1] (cue[0] = the play press).
const Hook: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const playT = cue(0, 20);
  const hit = cue(1, 21);
  const inn = pop(t, start, 0.55);
  const k = pop(t, hit, 0.6);
  const on = t >= hit;
  const idle = on ? t - hit : 0;
  return (
    <div style={full}>
      {on ? <div style={{position: 'absolute', left: 540 - 520, top: 400 - 520, width: 1040, height: 1040, borderRadius: '50%', background: 'repeating-conic-gradient(rgba(143,122,62,.30) 0deg 9deg, transparent 9deg 22deg)', WebkitMaskImage: 'radial-gradient(circle, #000 22%, transparent 68%)', maskImage: 'radial-gradient(circle, #000 22%, transparent 68%)', transform: `rotate(${idle * 22}deg) scale(${Math.min(1, k)})`, opacity: Math.min(1, k)}} /> : null}
      <Svg>
        <Burst x={540} y={400} k={p(t, hit, 0.6)} colors={[theme.ink, theme.gold]} n={20} r0={170} r1={560} w={13} />
        <Rings t={t} from={hit} x={540} y={400} c={theme.gold} r0={170} dr={380} n={3} dur={0.95} w={14} />
      </Svg>
      <At x={540} y={420 + 22 * Math.min(1, k)} s={inn * (1 - 0.06 * Math.min(1, k))}>
        <Phone w={290} h={580} ry={-9 + 5 * Math.sin(t * 1.6)} rx={9} glow={Math.min(1, k) * 0.8}>
          <div style={{position: 'absolute', inset: 0, background: on ? 'radial-gradient(circle at 50% 45%, #fff7dd, #b9a572 55%, #3a321c)' : 'radial-gradient(circle at 50% 40%, #2a2a2a, #0b0b0b 70%)'}} />
          {!on ? (
            <div style={{position: 'absolute', left: '50%', top: '44%', width: 110, height: 110, margin: '-55px 0 0 -55px', borderRadius: '50%', background: 'linear-gradient(140deg,#f3e3b4,#8a7742)', transform: `scale(${pop(t, playT, 0.4) * (1 + 0.1 * Math.sin(t * 9))})`, boxShadow: '0 0 50px rgba(201,180,124,.7)'}}>
              <div style={{position: 'absolute', left: 43, top: 30, width: 0, height: 0, borderLeft: '38px solid #141414', borderTop: '25px solid transparent', borderBottom: '25px solid transparent'}} />
            </div>
          ) : null}
        </Phone>
      </At>
      {on ? (
        <At x={540} y={390 - 30 * Math.min(1, k) + 12 * Math.sin(idle * 2.6)} s={lerp(0.3, 1, k)} r={lerp(-22, 7, Math.min(1, k)) + 3 * Math.sin(idle * 2)}>
          <Can h={560} tone="dark" />
        </At>
      ) : null}
      <Svg>
        {on
          ? [0, 1, 2, 3, 4, 5, 6].map((i) => {
              const a = (i / 7) * Math.PI * 2 + idle * 0.35;
              const rr = 300 + 70 * rnd(i, 'sr');
              const tw = 0.5 + 0.5 * Math.sin(idle * 6 + i * 1.7);
              return <Sparkle key={i} x={540 + Math.cos(a) * rr} y={400 + Math.sin(a) * rr * 0.9} s={(16 + 26 * rnd(i, 'ss')) * tw * Math.min(1, k)} r={idle * 60} fill={i % 2 ? theme.ink : theme.gold} />;
            })
          : null}
      </Svg>
    </div>
  );
};

// 6. Motion that pulls the eye, or a detail that shows value: orbits around the product, then a lens lands on cue[1] and a seal pops on cue[2]. cue[0] = the eye.
const Detail: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const eyeT = cue(0, 26);
  const detT = cue(1, 28);
  const valT = cue(2, 30);
  const inn = pop(t, start, 0.55);
  const m = 1 - p(t, detT - 0.15, 0.35);
  const sway = Math.sin((t - start) * 5.2);
  const cx = 540 + 34 * Math.sin((t - start) * 2.6) * m - 120 * (1 - m);
  const lens = p(t, detT - 0.05, 0.5);
  const lx = lerp(1260, 610, lens);
  const ly = 450;
  const val = pop(t, valT, 0.5);
  const idle = Math.max(0, t - valT);
  const H = 540;
  return (
    <div style={full}>
      <Svg style={{opacity: m}}>
        {[-28, 0, 26].map((tilt, i) => {
          const a = (t - start) * (5.2 + i * 0.9) + i * 2.1;
          const rx = 330 - i * 26;
          const ry = 92 + i * 16;
          const pts = Array.from({length: 22}, (_, j) => {
            const aa = a - j * 0.075;
            return `${Math.cos(aa) * rx},${Math.sin(aa) * ry}`;
          }).join(' ');
          return (
            <g key={i} transform={`translate(${cx} 410) rotate(${tilt})`}>
              <ellipse rx={rx} ry={ry} fill="none" stroke={theme.dim} strokeWidth={3} opacity={0.45} />
              <polyline points={pts} fill="none" stroke={i === 1 ? theme.ink : theme.gold} strokeWidth={11} strokeLinecap="round" opacity={0.9} />
              <circle cx={Math.cos(a) * rx} cy={Math.sin(a) * ry} r={15} fill={i === 1 ? theme.ink : theme.gold} />
            </g>
          );
        })}
      </Svg>
      <At x={cx} y={410 + 10 * Math.sin(t * 2.4)} s={inn * (1 + 0.04 * (1 - m))} r={9 * sway * m}>
        <Can h={H} tone="dark" />
      </At>
      <At x={170} y={130} s={pop(t, eyeT, 0.5)}>
        <Eye w={220} id="eyeDetail" ink={theme.ink} open={0.9 + 0.1 * Math.sin(t * 2)} look={m > 0.05 ? sway * 0.8 : 0.9} />
      </At>
      {lens > 0 ? (
        <div style={{position: 'absolute', left: lx, top: ly, transform: 'translate(-50%,-50%)'}}>
          <div style={{position: 'absolute', left: 122, top: 122, width: 190, height: 44, borderRadius: 22, background: 'linear-gradient(180deg,#3b3b3b,#111)', transform: 'rotate(45deg)', transformOrigin: 'left center', boxShadow: '0 20px 30px rgba(0,0,0,.35)'}} />
          <div style={{width: 340, height: 340, marginLeft: -170, marginTop: -170, borderRadius: '50%', overflow: 'hidden', position: 'relative', background: '#d9cfb6', boxShadow: '0 0 0 18px #1b1b1b, 0 0 0 26px #8f7a3e, 0 30px 60px rgba(0,0,0,.4)'}}>
            <div style={{position: 'absolute', left: 150, top: 170 + (410 - ly) * 2.3 - 62, transform: 'translate(-50%,-50%) scale(2.3)'}}>
              <Can h={H} tone="dark" shadow={false} />
            </div>
            <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'linear-gradient(135deg, rgba(255,255,255,.5) 0%, transparent 38%)'}} />
          </div>
        </div>
      ) : null}
      <Svg>
        <Rings t={t} from={valT} x={lx} y={ly} c={theme.gold} r0={190} dr={200} n={2} w={12} />
        <Burst x={lx + 150} y={ly - 160} k={p(t, valT, 0.55)} colors={[theme.gold, theme.ink]} n={12} r0={70} r1={190} w={9} />
        {val > 0 ? (
          <g transform={`translate(${lx + 150} ${ly - 160}) scale(${val}) rotate(${-12 + 5 * Math.sin(idle * 3)})`} style={{filter: glow(0.7, 16)}}>
            <path d="M0 -70 L20 -52 L46 -54 L52 -28 L72 -10 L58 12 L62 38 L36 44 L22 66 L0 54 L-22 66 L-36 44 L-62 38 L-58 12 L-72 -10 L-52 -28 L-46 -54 L-20 -52 Z" fill="url(#goldG)" stroke="#1b1b1b" strokeWidth={5} strokeLinejoin="round" />
            <Sparkle x={0} y={0} s={30} fill="#1b1b1b" />
          </g>
        ) : null}
        {val > 0 ? [0, 1, 2, 3].map((i) => <Sparkle key={i} x={lx - 200 + i * 130 + 20 * rnd(i, 'a')} y={ly + (i % 2 ? -230 : 220) + 30 * rnd(i, 'b')} s={(18 + 16 * rnd(i, 'c')) * (0.5 + 0.5 * Math.sin(idle * 7 + i * 2))} r={idle * 70} fill={i % 2 ? theme.gold : theme.ink} />) : null}
      </Svg>
    </div>
  );
};

// 7. Keep the brand name for the end: the name chip leaves the first frame on cue[0] and lands on the last on cue[1].
const Tail: React.FC<IconProps> = ({t, start, end, theme, cue}) => {
  const moveT = cue(0, 34);
  const landT = cue(1, 35);
  const fx = (i: number) => 150 + i * 195;
  const fly = p(t, moveT, Math.max(0.2, landT - moveT), io);
  const land = pop(t, landT, 0.45);
  const landed = t >= landT;
  const chipX = lerp(fx(0), fx(4), fly);
  const chipY = landed ? lerp(180, 420, Math.min(1.1, land)) : 180 - 110 * Math.sin(fly * Math.PI) + 8 * Math.sin(t * 5);
  const head = interpolate(t, [start + 0.2, end - 0.1], [66, 1014], clamp);
  return (
    <div style={full}>
      <div style={{position: 'absolute', inset: 0, transform: 'perspective(1500px) rotateX(13deg)', transformOrigin: '540px 520px'}}>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = pop(t, start + 0.05 + i * 0.07, 0.45);
          const last = i === 4;
          const lit = last && landed;
          return (
            <At key={i} x={fx(i)} y={420 + (1 - a) * 120} s={a * (lit ? 1 + 0.07 * (1 - p(t, landT, 0.5)) + 0.04 : 1)} o={Math.min(1, a * 2)}>
              <div style={{width: 176, height: 310, borderRadius: 24, position: 'relative', overflow: 'hidden', boxSizing: 'border-box', background: lit ? 'linear-gradient(160deg,#f3e3b4,#8a7742)' : i === 0 ? 'radial-gradient(circle at 50% 45%, #4b4226, #151515 75%)' : 'linear-gradient(160deg,#333,#151515)', border: last && !landed ? `5px dashed ${theme.gold}` : `3px solid rgba(236,230,216,${i === 0 ? 0.8 : 0.3})`, boxShadow: lit ? '0 0 70px rgba(201,180,124,.85)' : '0 26px 44px rgba(0,0,0,.5)'}}>
                {i === 0 ? (
                  <div style={{position: 'absolute', left: '50%', top: '52%', transform: `translate(-50%,-50%) scale(${pop(t, start + 0.45, 0.5)}) rotate(${6 * Math.sin(t * 3)}deg)`}}>
                    <Can h={236} tone="light" shadow={false} />
                  </div>
                ) : null}
                {i > 0 && i < 4 ? (
                  <>
                    <div style={{position: 'absolute', left: 22, right: 22, top: 46, height: 128, borderRadius: 14, background: 'rgba(236,230,216,.12)'}} />
                    <div style={{position: 'absolute', left: 22, right: 54, top: 204, height: 15, borderRadius: 9, background: 'rgba(236,230,216,.28)'}} />
                    <div style={{position: 'absolute', left: 22, right: 86, top: 236, height: 15, borderRadius: 9, background: 'rgba(236,230,216,.16)'}} />
                  </>
                ) : null}
              </div>
            </At>
          );
        })}
        <Svg>
          <line x1={66} y1={650} x2={1014} y2={650} stroke={theme.dim} strokeWidth={10} strokeLinecap="round" opacity={0.5} />
          <line x1={66} y1={650} x2={head} y2={650} stroke="url(#goldG)" strokeWidth={10} strokeLinecap="round" style={{filter: glow(0.7, 12)}} />
          <circle cx={head} cy={650} r={19} fill="#fff7dd" style={{filter: glow(0.9, 16)}} />
          <Rings t={t} from={landT} x={fx(4)} y={420} c={theme.gold} r0={110} dr={240} n={3} dur={0.9} />
          <Burst x={fx(4)} y={420} k={p(t, landT, 0.5)} colors={[theme.gold, theme.ink]} n={14} r0={130} r1={330} w={9} />
        </Svg>
      </div>
      <At x={chipX} y={chipY} s={pop(t, start + 0.3, 0.45) * (landed ? 0.74 + 0.1 * (1 - p(t, landT, 0.4)) : 1)} r={landed ? 0 : lerp(-7, 9, fly) + 4 * Math.sin(t * 6) * (1 - fly)}>
        <div dir="rtl" style={{padding: '12px 34px 16px', borderRadius: 99, background: landed ? '#181818' : 'linear-gradient(100deg,#f3e3b4,#b9a572)', color: landed ? '#f3e3b4' : '#181818', fontFamily: 'Tajawal, sans-serif', fontWeight: 800, fontSize: 54, lineHeight: 1.1, whiteSpace: 'nowrap', boxShadow: landed ? '0 10px 30px rgba(0,0,0,.4)' : '0 18px 50px rgba(201,180,124,.55)'}}>براندك</div>
      </At>
    </div>
  );
};

// 8. Hooked from the first moment, he stays to the end: a weak curve drops, the gold one snaps on at cue[0], runs to the finish from cue[1] and bursts at cue[2].
const Stay: React.FC<IconProps> = ({t, start, theme, cue}) => {
  const hookT = cue(0, 37);
  const runT = cue(1, 41);
  const endT = cue(2, 43);
  const X0 = 130;
  const X1 = 950;
  const base = 660;
  const f = (x: number) => 215 + 20 * Math.sin((x - X0) / 105) - 18 * ((x - X0) / (X1 - X0));
  const fg = (x: number) => 215 + 400 * (1 - Math.exp(-(x - X0) / 150));
  const axes = p(t, start, 0.5);
  const ghost = p(t, start + 0.1, 0.7, io);
  const g = t < hookT ? 0 : Math.min(1, 0.16 * pop(t, hookT, 0.4) + 0.84 * p(t, runT, Math.max(0.4, endT - runT), io));
  const line = (fn: (x: number) => number, k: number) => {
    const n = Math.max(2, Math.round(90 * k));
    return Array.from({length: n + 1}, (_, i) => {
      const x = X0 + ((X1 - X0) * k * i) / n;
      return `${x},${fn(x)}`;
    });
  };
  const gp = line(f, Math.max(0.001, g));
  const hx = X0 + (X1 - X0) * g;
  const hy = f(hx);
  const done = t >= endT;
  const idle = Math.max(0, t - endT);
  return (
    <div style={full}>
      <Svg>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={X0} y1={base - i * 150} x2={X0 + (X1 - X0) * axes} y2={base - i * 150} stroke={theme.dim} strokeWidth={i === 0 ? 7 : 3} strokeLinecap="round" opacity={i === 0 ? 0.9 : 0.3} strokeDasharray={i === 0 ? undefined : '6 16'} />
        ))}
        <line x1={X1} y1={base} x2={X1} y2={base - 520 * axes} stroke={theme.ink} strokeWidth={5} strokeDasharray="14 14" opacity={0.7} />
        <polyline points={line(fg, Math.max(0.001, ghost)).join(' ')} fill="none" stroke={theme.dim} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 20" opacity={0.85} />
        {g > 0 ? (
          <>
            <polygon points={`${X0},${base} ${gp.join(' ')} ${hx},${base}`} fill="url(#areaG)" opacity={0.9} />
            <polyline points={gp.join(' ')} fill="none" stroke="url(#goldG)" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" style={{filter: glow(0.8, 18)}} />
            <Rings t={t} from={hookT} x={hx} y={hy} c={theme.gold} r0={22} dr={70} n={1} dur={0.9} every={0.9} w={7} />
            <circle cx={hx} cy={hy} r={done ? 0 : 24} fill="#fff7dd" style={{filter: glow(1, 20)}} />
          </>
        ) : null}
        <Rings t={t} from={hookT} x={X0} y={f(X0)} c={theme.ink} r0={30} dr={170} n={2} dur={0.7} />
        <Burst x={X1} y={f(X1)} k={p(t, endT, 0.6)} colors={[theme.gold, theme.ink]} n={18} r0={80} r1={330} w={11} />
        <Rings t={t} from={endT} x={X1} y={f(X1)} c={theme.gold} r0={70} dr={260} n={3} dur={1} w={12} />
        {done
          ? Array.from({length: 30}, (_, i) => {
              const a = -Math.PI * (0.15 + 0.7 * rnd(i, 'ca')) - 0.2;
              const v = 380 + 520 * rnd(i, 'cv');
              const x = X1 - 40 + Math.cos(a) * v * idle * 0.9;
              const y = f(X1) + Math.sin(a) * v * idle + 520 * idle * idle;
              const o = Math.max(0, 1 - idle / 1.9);
              return <rect key={i} x={-9} y={-5} width={18 + 10 * rnd(i, 'cw')} height={10} rx={3} fill={i % 3 === 0 ? theme.ink : i % 3 === 1 ? GOLD.hi : GOLD.mid} opacity={o} transform={`translate(${x} ${y}) rotate(${idle * (300 + 400 * rnd(i, 'cr')) + i * 40})`} />;
            })
          : null}
      </Svg>
      <At x={540} y={70} s={pop(t, hookT, 0.5)}>
        <Eye w={190} id="eyeStay" ink={theme.ink} open={0.95} look={lerp(-0.9, 0.9, g)} />
      </At>
      <At x={X1} y={f(X1)} s={pop(t, endT, 0.5) * (1 + 0.05 * Math.sin(idle * 4))}>
        <Check r={74} />
      </At>
    </div>
  );
};

export const ICONS: Record<string, React.FC<IconProps>> = {timer: Timer, decide: Decide, lost: Lost, intro: Intro, hook: Hook, detail: Detail, tail: Tail, stay: Stay};

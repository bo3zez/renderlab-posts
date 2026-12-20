import React from 'react';
import {Easing} from 'remotion';
import type {VisProps} from './types';
import {GOLD, GOLD2, GOLDHI, WHITE, MUTED, INK, card, mono, ar, p, io, back, ease} from './ui';

// Reel "منافسك مو أحسن منك" (made 2026-12-20 under Saud's direction of that day: marketing that brings orders, never the steps).
// Seven visuals, each a different component with its own main motion:
// one disc split into your half and the rival's half with quality marks, a track with a customer dot and two sockets, three sense tokens,
// two cells whose wall retracts into one window, a balance that tips to the look, two plates pulled apart,
// and a before/after divider dragged across the product.
// Kept out on purpose (kit/remotion/USED.md): phone, feed, podium, spotlight, question-mark glyph, stopwatch ring, bar chart, dial.
const c01 = (v: number) => Math.max(0, Math.min(1, v));

// The product: a bottle. plain = how it is shown today (flat, dull); rich = how it deserves to be shown; line = outline only.
const Bottle: React.FC<{w: number; kind: 'plain' | 'rich' | 'line'}> = ({w, kind}) => (
  <svg width={w} height={(w * 260) / 120} viewBox="0 0 120 260" style={{display: 'block', overflow: 'visible'}}>
    <defs>
      <linearGradient id="btR" x1="0" x2="1">
        <stop offset="0" stopColor="#7d6b3c" />
        <stop offset="0.28" stopColor="#f6e2ac" />
        <stop offset="0.6" stopColor="#d9b869" />
        <stop offset="1" stopColor="#6e5c31" />
      </linearGradient>
      <linearGradient id="btC" x1="0" x2="1">
        <stop offset="0" stopColor="#2a251b" />
        <stop offset="0.4" stopColor="#5d5137" />
        <stop offset="1" stopColor="#241f16" />
      </linearGradient>
    </defs>
    {kind === 'line' ? (
      <g fill="none" stroke={WHITE} strokeWidth="4" strokeLinejoin="round" opacity="0.85">
        <rect x="40" y="4" width="40" height="22" rx="5" />
        <path d="M46 26 V52 C46 62 14 66 14 92 V236 C14 246 22 254 32 254 H88 C98 254 106 246 106 236 V92 C106 66 74 62 74 52 V26" />
        <rect x="30" y="126" width="60" height="70" rx="6" />
      </g>
    ) : (
      <g>
        <path d="M46 24 V52 C46 62 14 66 14 92 V236 C14 246 22 254 32 254 H88 C98 254 106 246 106 236 V92 C106 66 74 62 74 52 V24 Z" fill={kind === 'rich' ? 'url(#btR)' : '#4d4a43'} />
        <rect x="40" y="4" width="40" height="24" rx="5" fill={kind === 'rich' ? 'url(#btC)' : '#3a3833'} />
        <rect x="28" y="124" width="64" height="74" rx="6" fill={kind === 'rich' ? '#f4f1ea' : '#66625a'} />
        {kind === 'rich' ? (
          <>
            <path d="M60 140 L76 161 L60 182 L44 161 Z" fill="none" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="24" y="96" width="9" height="140" rx="4.5" fill="#fff" opacity="0.4" />
          </>
        ) : (
          <path d="M60 144 L72 161 L60 178 L48 161 Z" fill="none" stroke="#4d4a43" strokeWidth="4" strokeLinejoin="round" />
        )}
      </g>
    )}
  </svg>
);

const Diamonds: React.FC<{n: number; lit: number; size?: number; dimTo?: number}> = ({n, lit, size = 26, dimTo = 0.16}) => (
  <div style={{display: 'flex', gap: size * 0.5, direction: 'rtl'}}>
    {Array.from({length: n}, (_, i) => {
      const k = c01(lit - i);
      return <div key={i} style={{width: size, height: size, transform: `rotate(45deg) scale(${0.8 + 0.25 * Math.sin(k * Math.PI) + 0.2 * k})`, borderRadius: 5, background: GOLD, opacity: dimTo + (1 - dimTo) * k, boxShadow: k > 0.5 ? '0 0 18px rgba(227,195,124,0.55)' : 'none'}} />;
    })}
  </div>
);

// 1. One disc split down the middle: your half and the rival's half, both complete from the first frame.
// On cue 0 the rival's half pushes out and answers its name. On cue 1 the quality marks fill on both halves:
// his stop one short, yours go to the end.
const Duel: React.FC<VisProps> = ({t, cue}) => {
  const c0 = cue(0);
  const c1 = cue(1);
  const R = 262;
  const CY = 976;
  const pulse = t > c0 && t < c0 + 0.55 ? Math.sin(((t - c0) / 0.55) * Math.PI) : 0;
  const halves = [
    {side: 1, name: 'أنت', tag: 'YOU', marks: 5},
    {side: -1, name: 'منافسك', tag: 'RIVAL', marks: 4},
  ];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
      {halves.map((h, i) => {
        const rival = h.side === -1;
        const gap = 9 + (rival ? 34 * pulse : 0);
        const lit = h.marks * p(t, c1 - 0.05 + i * 0.1, 0.5, Easing.linear);
        const bob = 5 * Math.sin(t * 1.7 + i * 1.9);
        return (
          <div key={i} style={{position: 'absolute', left: h.side === 1 ? 540 + gap : 540 - gap - R, top: CY - R + bob, width: R, height: R * 2, boxSizing: 'border-box', borderRadius: h.side === 1 ? `0 ${R}px ${R}px 0` : `${R}px 0 0 ${R}px`, background: 'linear-gradient(180deg, rgba(255,255,255,0.09), rgba(255,255,255,0.025))', border: `3px solid ${rival && pulse > 0.05 ? GOLD : 'rgba(255,255,255,0.16)'}`, boxShadow: rival && pulse > 0.05 ? '0 0 70px rgba(227,195,124,0.35)' : '0 30px 80px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: h.side === 1 ? 30 : 14, right: h.side === 1 ? 14 : 30, top: 108, textAlign: 'center', ...mono(20, MUTED)}}>{h.tag}</div>
            <div style={{position: 'absolute', left: h.side === 1 ? 30 : 14, right: h.side === 1 ? 14 : 30, top: 138, textAlign: 'center', ...ar(54, 900, WHITE)}}>{h.name}</div>
            <div style={{position: 'absolute', left: h.side === 1 ? 30 : 14, right: h.side === 1 ? 14 : 30, top: 334, display: 'flex', justifyContent: 'center'}}>
              <Diamonds n={5} lit={lit} size={22} />
            </div>
            <div style={{position: 'absolute', left: h.side === 1 ? 30 : 14, right: h.side === 1 ? 14 : 30, top: 380, textAlign: 'center', ...mono(16, MUTED)}}>QUALITY</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 500, top: CY - 40, width: 80, height: 80, borderRadius: 40, background: INK, border: `2px solid ${GOLD}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.06 * Math.sin(t * 4.2)})`, ...mono(22, GOLD), letterSpacing: 2}}>VS</div>
    </div>
  );
};

// 2. A track with a square socket at each end: you and the rival. The customer dot hesitates in the middle,
// leans your way for a moment, then on cue 0 slides to the rival's socket and docks. On cue 1 your empty socket
// shakes and sends out hollow rings.
const Track: React.FC<VisProps> = ({t, start, cue}) => {
  const c0 = cue(0);
  const c1 = cue(1);
  const Y = 980;
  const R = 850;
  const L = 230;
  const sway = 46 * Math.sin((t - start) * 3.1);
  const lean = 70 * p(t, c0 - 0.34, 0.2, io) * (1 - p(t, c0 - 0.12, 0.12, io));
  const go = p(t, c0 - 0.1, 0.46, Easing.out(Easing.back(1.4)));
  const x = 540 + (sway + lean) * (1 - c01(go * 1.4)) + (L - 540) * go;
  const dock = p(t, c0 + 0.3, 0.3, back);
  const d1 = t - c1;
  const shake = d1 > 0 ? 16 * Math.exp(-d1 * 4) * Math.sin(d1 * 30) : 0;
  const S = 164;
  const socket = (cx: number, name: string, k: number, dx: number, dim: number) => (
    <>
      <div style={{position: 'absolute', left: cx - S / 2 + dx, top: Y - S / 2, width: S, height: S, borderRadius: 38, border: `3px ${k > 0.5 ? 'solid' : 'dashed'} ${k > 0.5 ? GOLD : 'rgba(255,255,255,0.3)'}`, background: k > 0.5 ? 'rgba(227,195,124,0.16)' : 'rgba(255,255,255,0.03)', transform: `scale(${1 + 0.16 * Math.sin(c01(k) * Math.PI)})`, opacity: 1 - 0.45 * dim, boxShadow: k > 0.5 ? '0 0 60px rgba(227,195,124,0.4)' : 'none'}} />
      <div style={{position: 'absolute', left: cx - 150 + dx, width: 300, top: Y + 106, textAlign: 'center', ...ar(46, 800, k > 0.5 ? GOLD : WHITE), opacity: 1 - 0.45 * dim}}>{name}</div>
    </>
  );
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={L + 96} y1={Y} x2={R - 96} y2={Y} stroke="rgba(255,255,255,0.28)" strokeWidth={4} strokeDasharray="4 18" strokeLinecap="round" />
        {[0, 1, 2].map((i) => {
          const k = d1 > 0 ? c01((d1 - i * 0.22) / 0.9) : 0;
          return k > 0 && k < 1 ? <rect key={i} x={R - S / 2 - 70 * k} y={Y - S / 2 - 70 * k} width={S + 140 * k} height={S + 140 * k} rx={38 + 30 * k} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={3} opacity={1 - k} /> : null;
        })}
      </svg>
      {socket(R, 'أنت', 0, shake, c01(dock))}
      {socket(L, 'منافسك', dock, 0, 0)}
      <div style={{position: 'absolute', left: x - 30, top: Y - 30, width: 60, height: 60, borderRadius: 30, background: GOLD, boxShadow: '0 0 0 12px rgba(227,195,124,0.18), 0 0 50px rgba(227,195,124,0.7)'}} />
      <div style={{position: 'absolute', left: x - 110, width: 220, top: Y - 150, textAlign: 'center', ...ar(36, 700, GOLDHI)}}>زبونك</div>
    </div>
  );
};

// 3. Three sense tokens. On cues 0 and 1 the first two are struck through and sink; on cue 2 the last one,
// seeing, turns gold, slides to the centre and swells.
const Senses: React.FC<VisProps> = ({t, cue}) => {
  const items = [
    {x: 840, s: 'يذوق'},
    {x: 540, s: 'يلمس'},
    {x: 240, s: 'يشوف'},
  ];
  const win = p(t, cue(2) - 0.05, 0.5, back);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
      {items.map((it, i) => {
        const last = i === 2;
        const k = last ? 0 : p(t, cue(i) - 0.04, 0.3, io);
        const fall = last ? 0 : p(t, cue(i) + 0.12, 0.45, io);
        const gone = last ? 0 : c01(win);
        const x = last ? it.x + (540 - it.x) * c01(win) : it.x;
        const y = 970 + 9 * Math.sin(t * 1.7 + i * 1.4) + 70 * fall + (last ? 0 : 40 * gone);
        const sc = last ? 1 + 0.55 * win : 1 - 0.14 * fall;
        const D = 236;
        return (
          <div key={i} style={{position: 'absolute', left: x - D / 2, top: y - D / 2, width: D, height: D, borderRadius: D / 2, border: `3px solid ${last && win > 0.3 ? GOLD : 'rgba(255,255,255,0.2)'}`, background: last && win > 0.3 ? GOLD : 'linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))', transform: `scale(${sc})`, opacity: (1 - 0.62 * fall) * (1 - 0.9 * gone), boxShadow: last && win > 0.3 ? '0 0 90px rgba(227,195,124,0.55)' : '0 30px 70px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: last ? 2 : 1}}>
            <div style={{...ar(64, 900, last && win > 0.3 ? INK : WHITE)}}>{it.s}</div>
            {!last ? (
              <svg width={D} height={D} style={{position: 'absolute', left: 0, top: 0}}>
                <line x1={D - 40} y1={52} x2={40} y2={D - 52} stroke={GOLD} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
              </svg>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

// 4. Two separate cells, you in one and the rival in the other, slide together until they touch. On cue 0 the wall
// between them retracts and they become one window. On cue 1 the window gets its title bar and the two get their names.
const Merge: React.FC<VisProps> = ({t, start, cue}) => {
  const c0 = cue(0);
  const c1 = cue(1);
  const CW = 250;
  const CH = 330;
  const TOP = 830;
  const tc = c0 - 0.12;
  const k = p(t, start + 0.05, Math.max(0.3, tc - start - 0.05), Easing.in(Easing.cubic));
  const gap = 150 * (1 - k);
  const hit = t > tc ? Math.exp(-(t - tc) * 9) * Math.sin((t - tc) * 30) : 0;
  const merged = t >= tc;
  const wall = 1 - p(t, c0, 0.36, io);
  const bar = p(t, c1 - 0.06, 0.4, back);
  const tag = p(t, c1 + 0.05, 0.34, back);
  const sc = 1 + 0.07 * p(t, c1 - 0.06, 0.5);
  const BARH = 62;
  const cell = (side: 1 | -1, kind: 'plain' | 'rich') => {
    const left = side === 1 ? 540 + gap / 2 : 540 - gap / 2 - CW;
    const edge = '3px solid rgba(255,255,255,0.26)';
    return (
      <div style={{position: 'absolute', left: left + side * -10 * hit, top: TOP, width: CW, height: CH, boxSizing: 'border-box', background: '#11100e', borderTop: edge, borderBottom: edge, borderRight: side === 1 || !merged ? edge : 'none', borderLeft: side === -1 || !merged ? edge : 'none', borderRadius: merged ? (side === 1 ? '0 34px 34px 0' : '34px 0 0 34px') : 34}}>
        <div style={{position: 'absolute', left: (CW - 92) / 2 - 3, top: 30, transform: `translateY(${5 * Math.sin(t * 2 + side)}px)`}}>
          {kind === 'rich' ? <div style={{position: 'absolute', left: -44, top: 10, width: 180, height: 180, borderRadius: 90, background: 'radial-gradient(circle, rgba(227,195,124,0.38), rgba(227,195,124,0) 70%)'}} /> : null}
          <div style={{position: 'relative'}}>
            <Bottle w={92} kind={kind} />
          </div>
        </div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${sc})`, transformOrigin: '540px 990px'}}>
      <div style={{position: 'absolute', left: 540 - CW, top: TOP - BARH * c01(bar), width: CW * 2, height: BARH * c01(bar) + 20, boxSizing: 'border-box', borderRadius: '30px 30px 0 0', background: '#1d1b17', border: '3px solid rgba(255,255,255,0.26)', borderBottom: 'none', opacity: c01(bar * 3), overflow: 'hidden'}}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{position: 'absolute', right: 26 + i * 30, top: 22, width: 16, height: 16, borderRadius: 8, background: i === 0 ? GOLD : 'rgba(255,255,255,0.3)'}} />
        ))}
        <div style={{position: 'absolute', left: 30, top: 24, width: 250, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.14)'}} />
      </div>
      {cell(1, 'plain')}
      {cell(-1, 'rich')}
      {merged ? <div style={{position: 'absolute', left: 540 - 1.5, top: TOP + 3 + ((CH - 6) * (1 - wall)) / 2, width: 3, height: (CH - 6) * wall, background: 'rgba(255,255,255,0.26)'}} /> : null}
      <div style={{position: 'absolute', left: 540 + CW / 2 - 70, width: 140, top: TOP + CH - 74, textAlign: 'center', borderRadius: 22, background: 'rgba(20,18,16,0.92)', border: '1.5px solid rgba(255,255,255,0.3)', ...ar(36, 800, WHITE), opacity: c01(tag * 2), transform: `scale(${0.6 + 0.4 * tag})`}}>أنت</div>
      <div style={{position: 'absolute', left: 540 - CW / 2 - 70, width: 140, top: TOP + CH - 74, textAlign: 'center', borderRadius: 22, background: GOLD, ...ar(36, 800, INK), opacity: c01(tag * 2), transform: `scale(${0.6 + 0.4 * tag})`}}>هو</div>
    </div>
  );
};

// 5. A balance. His pan carries a small light: the look. Yours carries a big block: the quality. The beam trembles level.
// On cue 0 the stage blinks, and the look lights up. On cue 1 the beam tips to the look and swings to rest, and he wins.
// On cue 2 your block of quality swells, the beam gives a little, and comes back to his side.
const Scale: React.FC<VisProps> = ({t, start, cue}) => {
  const c0 = cue(0);
  const c1 = cue(1);
  const c2 = cue(2);
  const PX = 540;
  const PY = 800;
  const ARM = 300;
  const DROP = 170;
  const lid = t < c0 ? p(t, c0 - 0.13, 0.13, Easing.in(Easing.cubic)) : 1 - p(t, c0 + 0.05, 0.2, Easing.out(Easing.cubic));
  const lit = t > c0 + 0.04 ? 1 : 0;
  const d1 = t - c1;
  const d2 = t - c2;
  const tremble = (1.2 + 1.6 * c01((t - start) / 2.5)) * Math.sin(t * 6.5) * (d1 < 0 ? 1 : Math.exp(-d1 * 6));
  const tip = d1 > 0 ? -14 * (1 - Math.exp(-d1 * 3.2) * Math.cos(d1 * 7.5)) : 0;
  const give = d2 > 0 ? 5 * Math.exp(-d2 * 3.5) * Math.sin(d2 * 8) : 0;
  const a = tremble + tip + give;
  const rad = (a * Math.PI) / 180;
  const rx = PX + ARM * Math.cos(rad);
  const ry = PY + ARM * Math.sin(rad);
  const lx = PX - ARM * Math.cos(rad);
  const ly = PY - ARM * Math.sin(rad);
  const win = p(t, c1 + 0.3, 0.34, back);
  const grow = 1 + 0.36 * p(t, c2 - 0.08, 0.5, back);
  const PW = 210;
  const pan = (x: number, y: number, gold: boolean) => (
    <g>
      <line x1={x} y1={y} x2={x - PW / 2 + 14} y2={y + DROP} stroke="rgba(255,255,255,0.35)" strokeWidth={3} />
      <line x1={x} y1={y} x2={x + PW / 2 - 14} y2={y + DROP} stroke="rgba(255,255,255,0.35)" strokeWidth={3} />
      <rect x={x - PW / 2} y={y + DROP} width={PW} height={12} rx={6} fill={gold ? GOLD : 'rgba(255,255,255,0.6)'} />
      <circle cx={x} cy={y} r={9} fill={GOLD} />
    </g>
  );
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M${PX} ${PY} L${PX} 1196`} stroke="rgba(255,255,255,0.4)" strokeWidth={6} strokeLinecap="round" />
        <path d={`M${PX - 90} 1200 H${PX + 90}`} stroke="rgba(255,255,255,0.4)" strokeWidth={8} strokeLinecap="round" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={WHITE} strokeWidth={7} strokeLinecap="round" />
        <path d={`M${PX - 22} ${PY + 30} L${PX} ${PY - 6} L${PX + 22} ${PY + 30} Z`} fill={GOLD} />
        {pan(lx, ly, win > 0.4)}
        {pan(rx, ry, false)}
      </svg>
      <div style={{position: 'absolute', left: lx - 50, top: ly + DROP - 100, width: 100, height: 100, borderRadius: 50, background: lit ? `radial-gradient(circle at 38% 34%, ${GOLDHI}, ${GOLD} 60%, ${GOLD2})` : '#3a372f', boxShadow: lit ? `0 0 ${60 + 20 * Math.sin(t * 4)}px rgba(227,195,124,0.75)` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${lit ? 1 + 0.25 * (1 - p(t, c0 + 0.05, 0.4, ease)) : 1})`}}>
        <div style={{...ar(38, 900, lit ? INK : '#8f897c')}}>شكل</div>
      </div>
      <div style={{position: 'absolute', left: rx - 85, top: ry + DROP - 112, width: 170, height: 112, borderRadius: 18, background: 'linear-gradient(180deg, #5a564d, #3b3832)', border: '2px solid rgba(255,255,255,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${grow})`, transformOrigin: '50% 100%'}}>
        <div style={{...ar(44, 900, WHITE)}}>جودة</div>
      </div>
      <div style={{position: 'absolute', left: lx - 130, width: 260, top: ly + DROP + 22, textAlign: 'center', ...ar(40, 800, win > 0.4 ? GOLD : WHITE)}}>منافسك</div>
      <div style={{position: 'absolute', left: rx - 130, width: 260, top: ry + DROP + 22, textAlign: 'center', ...ar(40, 800, WHITE)}}>أنت</div>
      <div style={{position: 'absolute', left: lx - 80, width: 160, top: ly + DROP - 176, textAlign: 'center', borderRadius: 24, background: GOLD, ...ar(38, 900, INK), opacity: c01(win * 2), transform: `scale(${0.5 + 0.5 * win}) rotate(${-6 + 6 * win}deg)`}}>يفوز</div>
      <div style={{position: 'absolute', left: 60, top: 690, width: 960, height: 286 * lid, background: '#070606'}} />
      <div style={{position: 'absolute', left: 60, top: 1262 - 286 * lid, width: 960, height: 286 * lid, background: '#070606'}} />
    </div>
  );
};

// 6. Two plates stacked as one thing: the product underneath, its look on top. On cue 0 they are pulled apart and the product is marked sound.
// On cue 1 the look shakes and is marked as the fault.
const Layers: React.FC<VisProps> = ({t, cue}) => {
  const c0 = cue(0);
  const c1 = cue(1);
  const open = p(t, c0 - 0.3, 0.6, Easing.out(Easing.back(1.3)));
  const ok = p(t, c0 + 0.1, 0.32, back);
  const d = t - c1;
  const shake = d > 0 ? 26 * Math.exp(-d * 5) * Math.sin(d * 46) : 0;
  const bad = p(t, c1 + 0.04, 0.32, back);
  const CY = 978 + 6 * Math.sin(t * 1.6);
  const W = 560;
  const H = 150;
  const plate = (y: number, gold: boolean, dx: number) => (
    <div style={{position: 'absolute', left: 540 - W / 2 + dx, top: y, width: W, height: H, borderRadius: 26, transform: 'skewX(-16deg)', background: gold ? 'linear-gradient(100deg, #8a7442, #f6e2ac 34%, #d9b869 64%, #7d6b3c)' : `linear-gradient(100deg, #2f2d28, ${bad > 0.4 ? '#3a3731' : '#45423b'} 50%, #2a2824)`, border: gold ? 'none' : `2px ${bad > 0.4 ? 'dashed' : 'solid'} rgba(255,255,255,${bad > 0.4 ? 0.4 : 0.12})`, boxShadow: '0 30px 70px rgba(0,0,0,0.55)'}} />
  );
  const yTop = CY - H - 8 - 96 * open;
  const yBot = CY + 8 + 96 * open;
  const badge = (x: number, y: number, k: number, good: boolean) => (
    <div style={{position: 'absolute', left: x, top: y, width: 76, height: 76, borderRadius: 38, background: good ? INK : GOLD, border: good ? `3px solid ${GOLD}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: c01(k * 2), transform: `scale(${0.4 + 0.6 * k})`}}>
      <svg width={40} height={40} viewBox="0 0 40 40">
        {good ? <path d="M8 21 L17 30 L32 11" fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M10 10 L30 30 M30 10 L10 30" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />}
      </svg>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
      {plate(yBot, true, 0)}
      {plate(yTop, false, shake)}
      <div style={{position: 'absolute', left: 0, right: 0, top: yBot + 38, textAlign: 'center', ...ar(58, 900, INK)}}>منتجك</div>
      <div style={{position: 'absolute', left: shake, right: -shake, top: yTop + 38, textAlign: 'center', ...ar(58, 900, bad > 0.4 ? GOLD : '#b8b2a4')}}>شكله</div>
      {badge(540 - W / 2 - 30, yBot + 37, ok, true)}
      {badge(540 - W / 2 + 14 + shake, yTop + 37, bad, false)}
    </div>
  );
};

// 7. The product as it is shown today: flat and dull. On cue 0 a before/after divider is dragged across it, and behind the
// divider the same product stands lit and rich. On cue 1 it punches forward as 3D. On cues 2 and 3 two tags drop in.
// After the voice ends, the product steps back and the one written request rises as a comment bubble.
const Reveal: React.FC<VisProps> = ({t, start, cue}) => {
  const c0 = cue(0);
  const c1 = cue(1);
  const c2 = cue(2);
  const c3 = cue(3);
  const tc = (data.audio_end as number) + 0.25;
  const BW = 176;
  const BH = (BW * 260) / 120;
  const BX = 540 - BW / 2;
  const BY = 774;
  const k = p(t, c0 - 0.15, 0.95, Easing.out(Easing.back(1.15)));
  const divX = BX + BW + 70 - (BW + 140) * k;
  const handle = 1 - p(t, c0 + 0.85, 0.3);
  const punch = t > c1 && t < c1 + 0.4 ? Math.sin(((t - c1) / 0.4) * Math.PI) : 0;
  const tag3 = p(t, c1, 0.32, back);
  const k2 = p(t, c2 - 0.05, 0.4, Easing.out(Easing.bounce));
  const k3 = p(t, c3 - 0.05, 0.4, Easing.out(Easing.bounce));
  const cta = p(t, tc, 0.5, back);
  const away = p(t, tc - 0.15, 0.4, io);
  const cutL = Math.max(-300, divX - BX);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${1 - 0.3 * away})`, transformOrigin: '540px 700px'}}>
        <div style={{position: 'absolute', left: 540 - 300, top: 960 - 300, width: 600, height: 600, borderRadius: 300, background: 'radial-gradient(circle, rgba(227,195,124,0.34), rgba(227,195,124,0) 68%)', opacity: c01(k) * (0.85 + 0.15 * Math.sin(t * 3)), transform: `scale(${1 + 0.1 * punch})`}} />
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <ellipse cx="540" cy="1176" rx={150 + 60 * c01(k) + 18 * tag3} ry="20" fill="none" stroke={k > 0.5 ? GOLD : 'rgba(255,255,255,0.3)'} strokeWidth="3" opacity={0.6} />
        </svg>
        <div style={{position: 'absolute', left: BX, top: BY + 6 * Math.sin((t - start) * 1.8), width: BW, height: BH, transform: `scale(${1 + 0.08 * punch})`}}>
          <div style={{position: 'absolute', left: 0, top: 0, clipPath: `inset(-20% ${Math.max(-300, BW - cutL)}px -20% -300px)`}}>
            <Bottle w={BW} kind="plain" />
          </div>
          <div style={{position: 'absolute', left: 0, top: 0, clipPath: `inset(-20% -300px -20% ${cutL}px)`}}>
            <Bottle w={BW} kind="rich" />
          </div>
        </div>
        <div style={{position: 'absolute', left: divX - 2, top: 742, width: 4, height: 452, borderRadius: 2, background: GOLDHI, opacity: handle, boxShadow: '0 0 24px rgba(246,226,172,0.9)'}} />
        <div style={{position: 'absolute', left: divX - 34, top: 968 - 34, width: 68, height: 68, borderRadius: 34, background: INK, border: `3px solid ${GOLDHI}`, opacity: handle, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={40} height={24} viewBox="0 0 40 24">
            <path d="M14 4 L6 12 L14 20 M26 4 L34 12 L26 20" fill="none" stroke={GOLDHI} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{position: 'absolute', left: 236, top: 760, padding: '0 20px', borderRadius: 20, border: '1.5px solid rgba(255,255,255,0.25)', ...ar(32, 700, MUTED), opacity: (1 - c01(k * 1.2)) * handle}}>قبل</div>
        <div style={{position: 'absolute', left: 744, top: 760, padding: '0 20px', borderRadius: 20, background: GOLD, ...ar(32, 800, INK), opacity: c01(k * 2 - 0.3) * (1 - tag3)}}>بعد</div>
        <div style={{position: 'absolute', left: 700, top: 792, padding: '2px 24px', borderRadius: 24, border: `2px solid ${GOLD}`, ...mono(36, GOLD), letterSpacing: 4, opacity: c01(tag3 * 2), transform: `scale(${0.5 + 0.5 * tag3})`}}>3D</div>
        <div style={{position: 'absolute', left: 676, top: 1010 - 150 * (1 - k2), padding: '4px 26px', borderRadius: 26, background: 'rgba(20,18,16,0.9)', border: '2px solid rgba(255,255,255,0.28)', ...ar(38, 800, WHITE), opacity: c01(k2 * 3) * (1 - away)}}>بدون تصوير</div>
        <div style={{position: 'absolute', left: 136, top: 1010 - 150 * (1 - k3), padding: '4px 26px', borderRadius: 26, background: 'rgba(20,18,16,0.9)', border: '2px solid rgba(255,255,255,0.28)', ...ar(38, 800, WHITE), opacity: c01(k3 * 3) * (1 - away)}}>بدون استوديو</div>
      </div>
      <div style={{position: 'absolute', left: 190, top: 1086 + 90 * (1 - cta), width: 700, height: 150, opacity: c01(cta * 2), transform: `scale(${0.86 + 0.14 * cta}) rotate(${-2 + 2 * cta}deg)`, filter: 'drop-shadow(0 0 40px rgba(227,195,124,0.45))'}}>
        <svg width={700} height={150} viewBox="0 0 700 150" style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <linearGradient id="ctaG" x1="0" x2="1">
              <stop offset="0" stopColor={GOLD2} />
              <stop offset="0.45" stopColor={GOLDHI} />
              <stop offset="1" stopColor={GOLD} />
            </linearGradient>
          </defs>
          <path d="M40 0 H660 A40 40 0 0 1 700 40 V84 A40 40 0 0 1 660 124 H610 L636 150 L566 124 H40 A40 40 0 0 1 0 84 V40 A40 40 0 0 1 40 0 Z" fill="url(#ctaG)" />
        </svg>
        <div style={{position: 'absolute', left: 0, top: 0, width: 700, height: 124, display: 'flex', alignItems: 'center', justifyContent: 'center', ...ar(70, 900, INK)}}>اكتب «إعلان»</div>
      </div>
    </div>
  );
};

import data from './scenes.json';

export const ICONS: Record<string, React.FC<VisProps>> = {duel: Duel, track: Track, senses: Senses, merge: Merge, scale: Scale, layers: Layers, reveal: Reveal};

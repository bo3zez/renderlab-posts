import React from 'react';
import {Easing} from 'remotion';
import type {VisProps} from './types';
import {GOLD, GOLD2, GOLDHI, WHITE, MUTED, INK, card, mono, ar, p, io, back, Chip} from './ui';
import data from './scenes.json';

// Reel of 2026-12-17, "وين ظله؟" (the shadow test), look v2. Eight visuals, each a different interface or diagram:
// a pinned photo print with a tape measure, a top-view lighting plan, a macro loupe, an aperture iris,
// a panel of sliders, twin outlines, a light set (light bar, product, floor) and a balance with a follow button.
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const HI = [251, 234, 186];
const MID = [207, 174, 98];
const LOW = [84, 69, 38];
// Colour of the product's surface at a distance d (0..1) from where the light hits it.
const shade = (d: number) => (d < 0.35 ? mix(HI, MID, d / 0.35) : mix(MID, LOW, c01((d - 0.35) / 0.5)));
const BODY = 'M36 54 H164 L150 238 Q149 250 138 250 H62 Q51 250 50 238 Z';
const SIL = 'M28 31 Q28 22 37 22 H163 Q172 22 172 31 V47 Q172 56 164 56 L150 238 Q149 250 138 250 H62 Q51 250 50 238 L36 56 Q28 56 28 47 Z';

// The product: a simple cup in the accent colour, drawn flat. lit = how much directional light it takes (0 = flat front light),
// hx = where the light hits (0 left, 1 right), tex = ribs of texture rising from the bottom, dark + rim = lit from behind.
const Cup: React.FC<{w: number; id: string; lit?: number; hx?: number; tex?: number; detail?: number; dark?: number; rim?: number}> = ({w, id, lit = 0, hx = 0.5, tex = 0, detail = 0, dark = 0, rim = 0}) => {
  const offs = [0, Math.max(0.02, hx - 0.35), hx, Math.min(0.98, hx + 0.35), 1];
  const rows = 12;
  return (
    <svg width={w} height={w * 1.3} viewBox="0 0 200 260" style={{overflow: 'visible', display: 'block'}}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" x2="1">
          {offs.map((o, i) => (
            <stop key={i} offset={o} stopColor={shade(Math.abs(o - hx))} />
          ))}
        </linearGradient>
        <clipPath id={`${id}c`}>
          <path d={BODY} />
        </clipPath>
      </defs>
      {rim > 0 ? <path d={SIL} fill={GOLDHI} opacity={0.75 * rim} transform={`translate(100 136) scale(${1.05 + 0.012 * Math.sin(rim * 40)}) translate(-100 -136)`} style={{filter: 'blur(13px)'}} /> : null}
      <path d={BODY} fill="#c6a65a" />
      <path d={BODY} fill={`url(#${id}g)`} opacity={lit} />
      <g clipPath={`url(#${id}c)`}>
        {Array.from({length: rows}, (_, i) => {
          const y = 232 - i * 15;
          const k = c01(tex * (rows + 2) - i);
          return k > 0 ? (
            <g key={i} opacity={k}>
              <path d={`M30 ${y + 2.5} H170`} stroke="rgba(46,34,10,0.62)" strokeWidth={3.4} />
              <path d={`M30 ${y - 1} H170`} stroke="rgba(255,247,220,0.75)" strokeWidth={1.8} />
            </g>
          ) : null;
        })}
      </g>
      <circle cx="100" cy="150" r="35" fill="#f4f1ea" />
      <path d="M100 133 L116 161 H84 Z" fill="none" stroke="#141210" strokeWidth="5" strokeLinejoin="round" />
      <g opacity={detail}>
        <circle cx="100" cy="150" r="29" fill="none" stroke="#b9995a" strokeWidth="1.4" strokeDasharray="2 3" />
        <path d="M88 170 H112 M92 175 H108" stroke="#141210" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="100" cy="152" r="3" fill="#b9995a" />
      </g>
      <rect x="28" y="22" width="144" height="34" rx="9" fill="#26231e" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
      <rect x={34 + 112 * hx} y="27" width="20" height="5" rx="2.5" fill="#fff" opacity={0.5 * lit} />
      <path d={SIL} fill="#0d0b09" opacity={0.94 * dark} />
      {rim > 0 ? <path d={SIL} fill="none" stroke={GOLDHI} strokeWidth={1.5 + 4 * rim} strokeLinejoin="round" opacity={rim} /> : null}
    </svg>
  );
};

// 1. The owner's product photo: a print hanging from a pin, swinging like a pendulum from the first frame.
// On cue 0 it is kicked, swings wide and settles bigger. On cue 1 a tape measure shoots out of the product's base
// along the floor, to one side and then the other, looking for a shadow; on cue 2 it snaps back empty.
const Photo: React.FC<VisProps> = ({t, cue}) => {
  const c0 = cue(0);
  const c1 = cue(1);
  const c2 = cue(2);
  const settle = p(t, c0, 0.5);
  const kick = t > c0 ? 11 * Math.exp(-(t - c0) * 2.7) * Math.cos((t - c0) * 9.5) : 0;
  const ang = 3.4 * Math.sin(t * 2.4 + 0.6) * (1 - settle) + kick;
  const sc = 1 + 0.06 * p(t, c0, 0.45, back);
  const eL = p(t, c1, 0.26, back) * (1 - p(t, c1 + 0.42, 0.18, io));
  const eR = p(t, c1 + 0.6, 0.26, back) * (1 - p(t, c2, 0.15, Easing.in(Easing.cubic)));
  const len = (-168 * eL + 176 * eR) * (1 + 0.045 * Math.sin(t * 27));
  const none = p(t, c2 + 0.12, 0.35, back);
  const flash = 0.3 + 0.12 * Math.sin(t * 5);
  const lit = p(t, c0, 0.3);
  const CX = 220;
  const FY = 398;
  const x0 = Math.min(CX, CX + len);
  return (
    <>
      <div style={{position: 'absolute', left: 310, top: 716, width: 460, height: 528, transformOrigin: '230px -16px', transform: `rotate(${ang}deg) scale(${sc})`}}>
        <div style={{position: 'absolute', left: 229, top: -14, width: 2, height: 16, background: 'rgba(255,255,255,0.4)'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: 460, height: 528, borderRadius: 10, background: '#e9e5da', boxShadow: `0 40px 80px rgba(0,0,0,0.6), 0 0 ${50 * lit}px rgba(227,195,124,${0.4 * lit})`}} />
        <div style={{position: 'absolute', left: 10, top: 10, width: 440, height: 456, borderRadius: 4, overflow: 'hidden', background: 'linear-gradient(180deg, #2c2822, #1c1916)'}}>
          <div style={{position: 'absolute', left: 0, top: FY, width: 440, height: 60, background: 'linear-gradient(180deg, #4a4338, #2e2a24)'}} />
          <div style={{position: 'absolute', left: 0, top: FY, width: 440, height: 2, background: 'rgba(255,255,255,0.2)'}} />
          <div style={{position: 'absolute', left: CX - 115, top: FY - 296}}>
            <Cup w={230} id="ph" />
          </div>
          <div style={{position: 'absolute', left: CX - 80, top: FY - 215, width: 160, height: 160, borderRadius: 80, background: `radial-gradient(circle, rgba(255,255,255,${flash}) 0%, rgba(255,255,255,0) 65%)`}} />
          {Math.abs(len) > 3 ? (
            <>
              <div style={{position: 'absolute', left: x0, top: FY + 20, width: Math.abs(len), height: 14, borderRadius: 3, background: `repeating-linear-gradient(90deg, ${GOLD} 0 12px, #7a6534 12px 14px)`, boxShadow: '0 0 18px rgba(227,195,124,0.6)'}} />
              <div style={{position: 'absolute', left: CX + len - 5, top: FY + 10, width: 10, height: 34, borderRadius: 3, background: GOLDHI}} />
              <div style={{position: 'absolute', left: CX + len - 50, top: FY - 44, width: 100, textAlign: 'center', ...ar(36, 800, GOLDHI), opacity: c01(Math.abs(len) / 60)}}>ظل؟</div>
            </>
          ) : null}
          <div style={{position: 'absolute', left: CX - 17, top: FY + 10, width: 34, height: 34, borderRadius: 9, background: INK, border: `2.5px solid ${GOLD}`, boxSizing: 'border-box'}} />
        </div>
        <div style={{position: 'absolute', left: 22, top: 482, ...mono(17, '#3a352c')}}>IMG · YOUR PRODUCT</div>
        <div style={{position: 'absolute', right: 22, top: 486, display: 'flex', gap: 6}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{width: 9, height: 9, borderRadius: 5, background: i === 0 ? '#a48a4c' : 'rgba(58,53,44,0.35)'}} />
          ))}
        </div>
        <Chip k={none} style={{left: 140, top: 398, fontSize: 40, padding: '6px 30px'}}>
          ماكو ظل
        </Chip>
      </div>
      <div style={{position: 'absolute', left: 528, top: 688, width: 24, height: 24, borderRadius: 12, background: `radial-gradient(circle at 35% 30%, ${GOLDHI}, ${GOLD2})`, boxShadow: '0 4px 10px rgba(0,0,0,0.6)'}} />
    </>
  );
};

// 2. Top-view lighting plan. The light slides along its ring to the camera; the product's shadow swings round it
// like a clock hand until it hides behind the product, where the camera cannot see it. On cue 1 the product goes flat.
const Plan: React.FC<VisProps> = ({t, start, cue}) => {
  const c0 = cue(0);
  const c1 = cue(1);
  const CX = 540;
  const CY = 945;
  const R = 215;
  const k = p(t, c0 - 0.2, 0.8, io);
  const th = ((-38 + 128 * k) * Math.PI) / 180;
  const lx = CX + R * Math.cos(th);
  const ly = CY + R * Math.sin(th);
  const sa = th + Math.PI;
  const pt = (r: number, a: number) => `${(CX + r * Math.cos(a)).toFixed(1)},${(CY + r * Math.sin(a)).toFixed(1)}`;
  const hid = p(t, c0 + 0.45, 0.3);
  const flat = p(t, c1 - 0.05, 0.4);
  const show = p(t, start + 0.1, 0.4);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <radialGradient id="plP" cx={0.5 + 0.34 * Math.cos(th)} cy={0.5 + 0.34 * Math.sin(th)} r="0.75">
            <stop offset="0" stopColor="#fbeaba" />
            <stop offset="0.45" stopColor="#cfae62" />
            <stop offset="1" stopColor="#4a3d22" />
          </radialGradient>
          <linearGradient id="plS" gradientUnits="userSpaceOnUse" x1={CX + 70 * Math.cos(sa)} y1={CY + 70 * Math.sin(sa)} x2={CX + 235 * Math.cos(sa)} y2={CY + 235 * Math.sin(sa)}>
            <stop offset="0" stopColor="rgba(0,0,0,0.85)" />
            <stop offset="1" stopColor="rgba(0,0,0,0)" />
          </linearGradient>
        </defs>
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={2} strokeDasharray="2 12" />
        {Array.from({length: 12}, (_, i) => {
          const a = (i * Math.PI) / 6;
          return <line key={i} x1={CX + (R + 12) * Math.cos(a)} y1={CY + (R + 12) * Math.sin(a)} x2={CX + (R + 24) * Math.cos(a)} y2={CY + (R + 24) * Math.sin(a)} stroke="rgba(255,255,255,0.28)" strokeWidth={2} />;
        })}
        <path d={`M${CX} ${CY + 262} L${CX - 150} ${CY - 240} M${CX} ${CY + 262} L${CX + 150} ${CY - 240}`} stroke="rgba(255,255,255,0.16)" strokeWidth={2} strokeDasharray="10 8" />
        <polygon points={`${pt(78, sa - 1.15)} ${pt(240, sa - 0.2)} ${pt(240, sa + 0.2)} ${pt(78, sa + 1.15)}`} fill="url(#plS)" opacity={1 - 0.45 * hid} />
        <polygon points={`${lx},${ly} ${pt(80, th + 1.35)} ${pt(80, th - 1.35)}`} fill="rgba(246,226,172,0.16)" />
        {[-1, -0.5, 0, 0.5, 1].map((s) => (
          <line key={s} x1={lx} y1={ly} x2={CX + 80 * Math.cos(th + s * 1.1)} y2={CY + 80 * Math.sin(th + s * 1.1)} stroke={GOLDHI} strokeWidth={2.5} strokeDasharray="10 12" strokeDashoffset={-t * 95} opacity={0.75} />
        ))}
        <circle cx={CX} cy={CY} r={80} fill="url(#plP)" />
        <circle cx={CX} cy={CY} r={80} fill="#c6a65a" opacity={flat} />
        <circle cx={CX} cy={CY} r={80} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
        <circle cx={CX} cy={CY} r={56} fill="none" stroke="rgba(20,18,16,0.3)" strokeWidth={3} />
        <circle cx={lx} cy={ly} r={36 + 4 * Math.sin(t * 6)} fill="rgba(246,226,172,0.2)" />
        <circle cx={lx} cy={ly} r={18} fill={GOLDHI} />
        <rect x={CX - 46} y={CY + 250} width={92} height={48} rx={12} fill={INK} stroke={WHITE} strokeWidth={2.5} opacity={show} />
        <path d={`M${CX - 20} ${CY + 250} L${CX - 12} ${CY + 234} H${CX + 12} L${CX + 20} ${CY + 250}`} fill={INK} stroke={WHITE} strokeWidth={2.5} strokeLinejoin="round" opacity={show} />
        <circle cx={CX} cy={CY + 274} r={11} fill="none" stroke={WHITE} strokeWidth={2.5} opacity={show} />
      </svg>
      <div style={{position: 'absolute', left: CX - 60, top: CY - 24, width: 120, textAlign: 'center', ...ar(34, 800, INK)}}>منتجك</div>
      <div style={{position: 'absolute', left: lx + 14 - 190 * k, top: ly - 70 + 44 * k, ...ar(32, 800, GOLDHI)}}>الإضاءة</div>
      <div style={{position: 'absolute', left: CX + 62, top: CY + 256, ...ar(30, 700, WHITE), opacity: show}}>الكاميرا</div>
      <div style={{position: 'absolute', left: CX - 62, top: CY - 262, width: 124, textAlign: 'center', ...mono(17, MUTED), opacity: hid}}>HIDDEN</div>
      <Chip k={p(t, c1 + 0.05, 0.35, back)} style={{left: 664, top: 900, fontSize: 40, padding: '6px 28px'}}>
        مسطّح
      </Chip>
    </>
  );
};

// 3. A macro loupe on the product's surface: a weave of raised threads with small shadows.
// On cue 0 the threads lose their shadows and sink, ring by ring from the rim to the centre; on cue 1 the fine mark in the centre goes too.
const Loupe: React.FC<VisProps> = ({t, start, cue}) => {
  const c0 = cue(0) - 0.15;
  const c1 = cue(1);
  const CX = 540;
  const CY = 952;
  const R = 228;
  const K = p(t, c0, 1.25, io);
  const dk = p(t, c1 - 0.1, 0.45);
  const cells: React.ReactNode[] = [];
  for (let gy = -5; gy <= 5; gy++)
    for (let gx = -5; gx <= 5; gx++) {
      const x = gx * 42;
      const y = gy * 42;
      const d = Math.hypot(x, y);
      if (d > R - 18 || d < 74) continue;
      const k = p(t, c0 + (1 - d / R) * 1.05, 0.34);
      if (k >= 1) continue;
      const h = (gx + gy) % 2 === 0;
      const a = h ? [-15, 0, 15, 0] : [0, -15, 0, 15];
      const s = 6 * (1 - k);
      cells.push(
        <g key={`${gx}_${gy}`} opacity={1 - k}>
          <line x1={x + a[0] + s} y1={y + a[1] + s} x2={x + a[2] + s} y2={y + a[3] + s} stroke="rgba(30,22,6,0.7)" strokeWidth={11} strokeLinecap="round" />
          <line x1={x + a[0]} y1={y + a[1]} x2={x + a[2]} y2={y + a[3]} stroke="#e9cf8f" strokeWidth={10} strokeLinecap="round" />
          <line x1={x + a[0] - 1.5} y1={y + a[1] - 2} x2={x + a[2] - 1.5} y2={y + a[3] - 2} stroke="rgba(255,250,232,0.85)" strokeWidth={2.5} strokeLinecap="round" />
        </g>
      );
    }
  const sheen = ((t * 0.55) % 1.4) * 700 - 350;
  const tag = (on: number): React.CSSProperties => ({position: 'absolute', padding: '4px 22px', borderRadius: 24, border: `2px solid ${on > 0.5 ? GOLD : 'rgba(255,255,255,0.22)'}`, background: 'rgba(20,18,16,0.8)', ...ar(32, 800, on > 0.5 ? GOLD : MUTED), opacity: 0.45 + 0.55 * on, transform: `translateY(${(1 - on) * 12}px)`});
  const on1 = 1 - p(t, c0 + 0.85, 0.3);
  const on2 = 1 - p(t, c1 + 0.2, 0.3);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <radialGradient id="lpB" cx="0.34" cy="0.3" r="0.9">
            <stop offset="0" stopColor="#d9bb70" />
            <stop offset="1" stopColor="#7d6739" />
          </radialGradient>
          <clipPath id="lpC">
            <circle cx={CX} cy={CY} r={R} />
          </clipPath>
        </defs>
        <circle cx={CX} cy={CY} r={R} fill="url(#lpB)" />
        <circle cx={CX} cy={CY} r={R} fill="#b89c58" opacity={K} />
        <g clipPath="url(#lpC)">
          <g transform={`translate(${CX} ${CY})`}>
            {cells}
            <g opacity={1 - dk} transform={`translate(${4 * (1 - dk)} ${4 * (1 - dk)})`}>
              <path d="M0 -40 L36 22 H-36 Z" fill="none" stroke="rgba(30,22,6,0.65)" strokeWidth={8} strokeLinejoin="round" />
            </g>
            <g opacity={1 - dk}>
              <path d="M0 -40 L36 22 H-36 Z" fill="none" stroke="#f3deaa" strokeWidth={7} strokeLinejoin="round" />
              <circle r={62} fill="none" stroke="#f3deaa" strokeWidth={2.5} strokeDasharray="3 7" />
              <path d="M-26 40 H26 M-16 50 H16" stroke="#f3deaa" strokeWidth={3} strokeLinecap="round" />
            </g>
          </g>
          <rect x={CX + sheen} y={CY - R} width={90} height={R * 2} fill="rgba(255,255,255,0.22)" transform={`skewX(-18)`} opacity={1 - K} style={{filter: 'blur(16px)'}} />
        </g>
        <circle cx={CX} cy={CY} r={R} fill="none" stroke={GOLD} strokeWidth={7} />
        <circle cx={CX} cy={CY} r={R + 15} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={2} />
        <path d={`M${CX - 150} ${CY - 142} A206 206 0 0 1 ${CX - 60} ${CY - 197}`} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={5} strokeLinecap="round" />
        <path d="M300 790 L352 836" stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
        <path d="M752 1124 L716 1094" stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
      </svg>
      <div style={{...tag(on1), left: 168, top: 742}}>الخامة</div>
      <div style={{...tag(on2), left: 728, top: 1118}}>التفاصيل</div>
      <div style={{position: 'absolute', left: 160, top: 1188, ...mono(18, MUTED), opacity: p(t, start + 0.2, 0.4)}}>MACRO · SURFACE</div>
    </>
  );
};

// 4. An aperture: eight blades around an opening with light in it. On cue 0 the blades twist shut on the light.
const Iris: React.FC<VisProps> = ({t, cue}) => {
  const c0 = cue(0) - 0.1;
  const CX = 540;
  const CY = 940;
  const R = 212;
  const k = p(t, c0, 0.45, io);
  const ro = (132 + 7 * Math.sin(t * 5)) * (1 - k);
  const tw = 0.5 + 0.75 * k;
  const rot = 0.25 * Math.sin(t * 1.5) * (1 - k) + 0.7 * k;
  const P = (r: number, a: number) => `${(CX + r * Math.cos(a)).toFixed(1)},${(CY + r * Math.sin(a)).toFixed(1)}`;
  const shut = p(t, c0 + 0.42, 0.3, back);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <radialGradient id="irL">
            <stop offset="0" stopColor="#fff6d6" />
            <stop offset="0.6" stopColor="#e3c37c" />
            <stop offset="1" stopColor="#8a7442" />
          </radialGradient>
          <linearGradient id="irB" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3a352d" />
            <stop offset="1" stopColor="#191714" />
          </linearGradient>
        </defs>
        <circle cx={CX} cy={CY} r={R + 4} fill="#100e0c" />
        <circle cx={CX} cy={CY} r={Math.max(0, ro + 30)} fill="url(#irL)" opacity={1 - k * 0.6} />
        {Array.from({length: 8}, (_, i) => {
          const a = rot + (i * Math.PI) / 4;
          return <polygon key={i} points={`${P(R, a)} ${P(R, a + Math.PI / 4 + 0.02)} ${P(ro, a + Math.PI / 4 + tw)} ${P(ro, a + tw)}`} fill="url(#irB)" stroke={GOLD2} strokeWidth={2.5} strokeLinejoin="round" />;
        })}
        <circle cx={CX} cy={CY} r={R + 4} fill="none" stroke={GOLD} strokeWidth={6} />
        <circle cx={CX} cy={CY} r={R + 26} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={2} strokeDasharray="2 14" />
        <circle cx={CX} cy={CY} r={10 * Math.max(0, shut)} fill={GOLD} />
        <circle cx={CX} cy={CY} r={R + 4 + 34 * p(t, c0 + 0.4, 0.5)} fill="none" stroke={GOLDHI} strokeWidth={3} opacity={c01(p(t, c0 + 0.4, 0.1) - p(t, c0 + 0.5, 0.4))} />
      </svg>
      <Chip k={shut} style={{left: 418, top: 1178, fontSize: 38, padding: '6px 30px'}}>
        بدون تصوير
      </Chip>
    </>
  );
};

// 5. A control panel: the product built in 3D on one side, three sliders on the other.
// From cue 0 the knobs glide to new values one after another, and the light on the product and its floor shadow follow them.
const Sliders: React.FC<VisProps> = ({t, start, cue}) => {
  const c0 = cue(0) - 0.05;
  const g = (a: number, from: number, to: number) => from + (to - from) * p(t, a, 0.5, back);
  const v = [g(c0, 0.52, 0.1), g(c0 + 0.52, 0.3, 0.84), g(c0 + 1.04, 0.36, 0.93)];
  const active = t < c0 ? -1 : t < c0 + 0.52 ? 0 : t < c0 + 1.04 ? 1 : 2;
  const names = ['الاتجاه', 'الارتفاع', 'القوة'];
  const pop = p(t, start + 0.15, 0.45, back);
  const side = c01((0.52 - v[0]) / 0.42);
  const lit = c01(0.2 + 0.5 * side + 0.5 * c01((v[2] - 0.36) / 0.57));
  const shLen = (40 + 150 * side) * (1.15 - 0.7 * v[1]);
  const ax = t * 1.6;
  return (
    <>
      <div style={{...card, left: 150, top: 715, width: 780, height: 500}} />
      <div style={{position: 'absolute', left: 182, top: 747, width: 296, height: 436, borderRadius: 20, background: 'rgba(0,0,0,0.38)', border: '1.5px solid rgba(255,255,255,0.1)', boxSizing: 'border-box', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 362, width: 296, height: 74, background: 'linear-gradient(180deg, rgba(255,255,255,0.13), rgba(255,255,255,0.03))'}} />
        <div style={{position: 'absolute', left: 150, top: 352, width: shLen, height: 22, borderRadius: 11, background: 'rgba(0,0,0,0.75)', filter: 'blur(5px)', opacity: c01(side * 3)}} />
        <div style={{position: 'absolute', left: 58, top: 128, transformOrigin: '90px 234px', transform: `scale(${0.7 + 0.3 * pop})`, opacity: c01(pop * 2)}}>
          <Cup w={180} id="sl" lit={lit} hx={0.5 - 0.42 * side} detail={1} />
        </div>
        <svg width={90} height={90} style={{position: 'absolute', left: 14, top: 14}}>
          {[0, 1, 2].map((i) => {
            const a = ax + (i * 2 * Math.PI) / 3;
            return <line key={i} x1={45} y1={48} x2={45 + 30 * Math.cos(a)} y2={48 + 15 * Math.sin(a) - (i === 0 ? 14 : 0)} stroke={i === 0 ? GOLD : 'rgba(255,255,255,0.55)'} strokeWidth={3} strokeLinecap="round" />;
          })}
          <circle cx={45} cy={48} r={4} fill={WHITE} />
        </svg>
        <div style={{position: 'absolute', right: 16, top: 16, padding: '2px 14px', borderRadius: 12, background: GOLD, ...mono(20, INK), letterSpacing: 2, fontWeight: 700}}>3D</div>
      </div>
      {names.map((n, i) => {
        const y = 778 + i * 138;
        const on = active === i;
        const x = 520 + 360 * v[i];
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', right: 190, top: y, ...ar(38, 800, on ? GOLD : WHITE)}}>{n}</div>
            <div style={{position: 'absolute', left: 520, top: y + 14, ...mono(18, MUTED)}}>0{i + 1}</div>
            <div style={{position: 'absolute', left: 520, top: y + 78, width: 370, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.14)'}} />
            <div style={{position: 'absolute', left: 520, top: y + 78, width: Math.max(0, x - 520), height: 8, borderRadius: 4, background: `linear-gradient(90deg, ${GOLD2}, ${GOLDHI})`}} />
            <div style={{position: 'absolute', left: x - 23, top: y + 59, width: 46, height: 46, borderRadius: 23, boxSizing: 'border-box', background: on ? GOLDHI : INK, border: `3px solid ${GOLD}`, boxShadow: on ? '0 0 34px rgba(246,226,172,0.8)' : '0 6px 14px rgba(0,0,0,0.5)', transform: `scale(${on ? 1.14 : 1})`}} />
          </React.Fragment>
        );
      })}
    </>
  );
};

// 6. One outline that splits into two like a cell dividing: elastic strands stretch between the halves and snap.
const Twin: React.FC<VisProps> = ({t, cue}) => {
  const c0 = cue(0) - 0.08;
  const k = p(t, c0, 0.5, back);
  const dx = 178 * k;
  const strand = c01(p(t, c0, 0.1) - p(t, c0 + 0.3, 0.1));
  const done = p(t, c0 + 0.3, 0.3);
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  const W = 230;
  const H = W * 1.3;
  const X = 540 - W / 2;
  const Y = 800;
  const out = (x: number, stroke: string, sw: number, fill: string, dash?: string, glow?: number) => (
    <svg width={W} height={H} viewBox="0 0 200 260" style={{position: 'absolute', left: x, top: Y, overflow: 'visible', filter: glow ? `drop-shadow(0 0 ${glow}px rgba(227,195,124,0.8))` : undefined}}>
      <path d={SIL} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeDasharray={dash} />
    </svg>
  );
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: strand}}>
        {[840, 900, 960, 1020, 1070].map((y, i) => (
          <path key={y} d={`M${540 - dx + 70} ${y} Q540 ${y + (i % 2 ? 16 : -16) * (1 - k)} ${540 + dx - 70} ${y}`} fill="none" stroke={GOLD} strokeWidth={Math.max(1, 6 - 5 * k)} />
        ))}
      </svg>
      {out(X + dx, 'rgba(255,255,255,0.5)', 4, 'rgba(255,255,255,0.03)', done > 0.5 ? '8 9' : undefined)}
      {out(X - dx, k > 0.02 ? GOLDHI : WHITE, 4 + 2 * done, `rgba(227,195,124,${0.1 + 0.16 * done})`, undefined, 8 + 22 * done * pulse)}
      <div style={{position: 'absolute', left: 540 - dx - 30, top: 1118, width: 60, textAlign: 'center', ...mono(30, GOLD), opacity: done}}>B</div>
      <div style={{position: 'absolute', left: 540 + dx - 30, top: 1118, width: 60, textAlign: 'center', ...mono(30, MUTED), opacity: done}}>A</div>
    </>
  );
};

// 7. The light set: the product stands on a floor, a light bar comes in from the side: its floor shadow stretches out,
// ribs of texture rise on it row by row (cue 0), fine marks show (cue 3). On cue 1 the bar glides behind the product:
// the body goes dark like an eclipse and on cue 2 a corona of light flares round its outline.
const LightSet: React.FC<VisProps> = ({t, start, cue}) => {
  const c0 = cue(0);
  const c1 = cue(1);
  const c2 = cue(2);
  const c3 = cue(3);
  const inn = p(t, start + 0.1, 0.6);
  const kb = p(t, c1 - 0.3, 0.75, io);
  const rim = p(t, c2 - 0.12, 0.5);
  const tex = p(t, c0 - 0.05, 0.85, io) * (1 - kb);
  const bx = 70 + 120 * inn + 372 * kb;
  const W = 290;
  const CXp = 562;
  const FY = 1206;
  const sh = inn * (1 - kb);
  return (
    <>
      <div style={{position: 'absolute', left: 150, top: FY, width: 780, height: 46, background: 'linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0))'}} />
      <div style={{position: 'absolute', left: 150, top: FY, width: 780, height: 2, background: 'rgba(255,255,255,0.3)'}} />
      <div style={{position: 'absolute', left: CXp - 200, top: 820, width: 400, height: 400, borderRadius: 200, background: 'radial-gradient(circle, rgba(246,226,172,0.75) 0%, rgba(227,195,124,0.25) 45%, rgba(0,0,0,0) 70%)', opacity: kb * (0.7 + 0.3 * rim)}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="lsW" x1="0" x2="1">
            <stop offset="0" stopColor="rgba(246,226,172,0.34)" />
            <stop offset="1" stopColor="rgba(246,226,172,0)" />
          </linearGradient>
        </defs>
        <polygon points={`${bx + 16},900 ${CXp - 60},850 ${CXp - 60},${FY} ${bx + 16},1130`} fill="url(#lsW)" opacity={inn * (1 - kb)} />
        <line x1={bx} y1={1140} x2={bx} y2={FY} stroke="rgba(255,255,255,0.4)" strokeWidth={4} opacity={inn * (1 - kb)} />
        <line x1={bx - 34} y1={FY} x2={bx + 34} y2={FY} stroke="rgba(255,255,255,0.5)" strokeWidth={5} strokeLinecap="round" opacity={inn * (1 - kb)} />
      </svg>
      <div style={{position: 'absolute', left: bx - 17, top: 880 + 30 * kb, width: 34, height: 262 - 40 * kb, borderRadius: 17, background: `linear-gradient(180deg, ${GOLDHI}, #fff6d6, ${GOLDHI})`, boxShadow: `0 0 ${50 + 12 * Math.sin(t * 6)}px rgba(246,226,172,0.9)`, opacity: inn}} />
      <div style={{position: 'absolute', left: CXp + 60 + 20 * sh, top: FY - 6, width: 80 + 230 * sh, height: 26, borderRadius: 13, background: 'rgba(0,0,0,0.85)', filter: 'blur(6px)', opacity: c01(sh * 2.5)}} />
      <div style={{position: 'absolute', left: CXp - 70, top: FY - 4, width: 140, height: 22, borderRadius: 11, background: 'rgba(0,0,0,0.8)', filter: 'blur(6px)', opacity: kb}} />
      <div style={{position: 'absolute', left: CXp - W / 2, top: FY - W * 1.3 + 14}}>
        <Cup w={W} id="ls" lit={inn * (1 - kb)} hx={0.5 - 0.4 * inn} tex={tex} detail={p(t, c3, 0.4) * (1 - kb)} dark={kb} rim={rim} />
      </div>
      <Chip k={p(t, c0 + 0.45, 0.35, back) * (1 - p(t, c1 - 0.4, 0.25))} style={{left: 742, top: 930, fontSize: 38, padding: '6px 28px'}}>
        الخامة
      </Chip>
      <Chip k={p(t, c2 + 0.3, 0.35, back)} style={{left: 196, top: 930, fontSize: 38, padding: '6px 28px'}}>
        الحدود
      </Chip>
      <div style={{position: 'absolute', left: 226, top: 1164, ...mono(18, GOLD2), opacity: inn * (1 - kb)}}>SIDE</div>
      <div style={{position: 'absolute', left: 800, top: 1150, ...mono(18, GOLD2), opacity: rim}}>BACK</div>
    </>
  );
};

// 8. A balance: the same product twice, flat on one pan and lit on the other. It rocks, then on cue 0 it tips to the lit one.
// After the voice ends it moves up and the one request arrives: a follow button whose plus turns into a tick.
const Balance: React.FC<VisProps> = ({t, cue}) => {
  const T = (data as {audio_end: number}).audio_end + 0.15;
  const c0 = cue(0) - 0.1;
  const tip = p(t, c0, 0.7, back);
  const phi = ((2.2 * Math.sin(t * 2.3) * (1 - tip) - 9.5 * tip + 0.5 * Math.sin(t * 2.3) * tip) * Math.PI) / 180;
  const up = p(t, T, 0.55, io);
  const PX = 540;
  const PY = 812;
  const HB = 262;
  const ex = HB * Math.cos(phi);
  const ey = HB * Math.sin(phi);
  const L = {x: PX - ex, y: PY - ey};
  const Rr = {x: PX + ex, y: PY + ey};
  const D = 212;
  const CW = 128;
  const pan = (e: {x: number; y: number}, lit: boolean) => (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M${e.x} ${e.y} L${e.x - 86} ${e.y + D} M${e.x} ${e.y} L${e.x + 86} ${e.y + D}`} stroke="rgba(255,255,255,0.35)" strokeWidth={2.5} />
        <line x1={e.x - 96} y1={e.y + D} x2={e.x + 96} y2={e.y + D} stroke={lit ? GOLD : 'rgba(255,255,255,0.6)'} strokeWidth={7} strokeLinecap="round" />
        <circle cx={e.x} cy={e.y} r={8} fill={INK} stroke={GOLD} strokeWidth={3} />
      </svg>
      {lit ? <div style={{position: 'absolute', left: e.x - 120, top: e.y + D - 215, width: 240, height: 240, borderRadius: 120, background: 'radial-gradient(circle, rgba(246,226,172,0.5) 0%, rgba(0,0,0,0) 68%)', opacity: 0.4 + 0.6 * tip}} /> : null}
      <div style={{position: 'absolute', left: e.x - CW / 2, top: e.y + D - CW * 1.3 + 9, opacity: lit ? 1 : 0.8}}>{lit ? <Cup w={CW} id="bl" lit={1} hx={0.14} tex={1} detail={1} /> : <Cup w={CW} id="bf" />}</div>
      <div style={{position: 'absolute', left: e.x - 100, top: e.y + D + 16, width: 200, textAlign: 'center', ...ar(34, 800, lit ? GOLD : MUTED)}}>{lit ? 'بإضاءة' : 'مسطّح'}</div>
    </>
  );
  const ct = p(t, T + 0.45, 0.45, back);
  const rs = p(t, T + 0.85, 0.4);
  const m = p(t, T + 1.7, 0.4, io);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '540px 812px', transform: `translateY(${-96 * up}px) scale(${1 - 0.45 * up})`}}>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={PX} y1={PY} x2={PX} y2={1196} stroke="rgba(255,255,255,0.4)" strokeWidth={5} />
          <line x1={PX - 110} y1={1196} x2={PX + 110} y2={1196} stroke="rgba(255,255,255,0.55)" strokeWidth={6} strokeLinecap="round" />
          <line x1={L.x} y1={L.y} x2={Rr.x} y2={Rr.y} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
          <path d={`M${PX - 22} ${PY + 34} L${PX} ${PY} L${PX + 22} ${PY + 34} Z`} fill={GOLD} />
          <circle cx={PX} cy={PY} r={13} fill={INK} stroke={GOLDHI} strokeWidth={4} />
        </svg>
        {pan(Rr, false)}
        {pan(L, true)}
      </div>
      <div style={{position: 'absolute', left: 240, top: 992, width: 600, height: 146, boxSizing: 'border-box', borderRadius: 73, border: `2.5px solid ${GOLD}`, background: 'rgba(20,18,16,0.82)', boxShadow: '0 30px 70px rgba(0,0,0,0.55), 0 0 46px rgba(227,195,124,0.3)', opacity: c01(ct * 2), transform: `scale(${0.8 + 0.2 * Math.max(0, ct)})`}}>
        <div style={{position: 'absolute', right: 64, top: 12, ...ar(88, 800, GOLD)}}>تابعني</div>
        <div style={{position: 'absolute', left: 20, top: 18, width: 106, height: 106, borderRadius: 53, background: m > 0.5 ? `linear-gradient(180deg, ${GOLDHI}, ${GOLD})` : 'rgba(255,255,255,0.12)'}}>
          <svg width={106} height={106}>
            <g transform={`rotate(${90 * m} 53 53)`} opacity={1 - m}>
              <path d="M53 30 V76 M30 53 H76" stroke={WHITE} strokeWidth={8} strokeLinecap="round" />
            </g>
            <path d="M32 55 L47 70 L76 38" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={m} />
          </svg>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1160, textAlign: 'center', direction: 'rtl', fontFamily: 'Tajawal', fontWeight: 800, fontSize: 50, color: WHITE, whiteSpace: 'nowrap', opacity: rs, filter: `blur(${(1 - rs) * 14}px)`}}>علشان إعلان منتجك يطلع أقوى</div>
    </>
  );
};

export const ICONS: Record<string, React.FC<VisProps>> = {photo: Photo, plan: Plan, loupe: Loupe, iris: Iris, sliders: Sliders, twin: Twin, lightset: LightSet, balance: Balance};

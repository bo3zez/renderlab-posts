import React from 'react';
import {Easing} from 'remotion';
import type {VisProps} from './types';
import {GOLD, GOLD2, GOLDHI, WHITE, MUTED, INK, card, mono, ar, p, io, back, ease, Chip} from './ui';
import data from './scenes.json';

// Reel of 2026-12-15, "افتح حسابك الحين" (the account test), look v2. Eight visuals, each a different interface:
// a grid of post tiles, a chute with two bins, a booking calendar, a drop zone, a build viewport,
// a slatted panel, a camera path diagram, and a trace line with a comment bar.
const c01 = (v: number) => Math.max(0, Math.min(1, v));

// The product: a simple box in the accent colour. lid = opening angle, face = which side shows, detail = fine marks on the label.
const Box: React.FC<{w: number; lid?: number; face?: 'front' | 'side'; detail?: number}> = ({w, lid = 0, face = 'front', detail = 0}) => (
  <svg width={w} height={w * 1.2} viewBox="0 0 200 240" style={{overflow: 'visible', display: 'block'}}>
    <defs>
      <linearGradient id="bxG" x1="0" x2="1">
        <stop offset="0" stopColor="#8a7442" />
        <stop offset="0.3" stopColor="#f6e2ac" />
        <stop offset="0.62" stopColor="#d9b869" />
        <stop offset="1" stopColor="#7d6b3c" />
      </linearGradient>
      <linearGradient id="bxL" x1="0" x2="1">
        <stop offset="0" stopColor="#5d4f30" />
        <stop offset="0.35" stopColor="#cfae62" />
        <stop offset="1" stopColor="#54472b" />
      </linearGradient>
    </defs>
    <rect x="30" y="72" width="140" height="150" rx="4" fill="url(#bxG)" />
    {lid > 1 ? <rect x="34" y="70" width="132" height="12" rx="6" fill="#fff6d6" opacity={Math.min(1, lid / 18)} /> : null}
    {face === 'front' ? (
      <>
        <rect x="60" y="112" width="80" height="72" rx="5" fill="#f4f1ea" />
        <path d="M100 128 L116 148 L100 168 L84 148 Z" fill="none" stroke="#141210" strokeWidth="5" strokeLinejoin="round" />
        <g opacity={detail}>
          <path d="M70 122 H86 M114 122 H130 M70 174 H86 M114 174 H130" stroke="#141210" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="100" cy="148" r="3.2" fill="#b9995a" />
          <path d="M100 134 L111 148 L100 162 L89 148 Z" fill="none" stroke="#b9995a" strokeWidth="1.2" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={72 + i * 11.2} cy="117" r="0.9" fill="#141210" />
          ))}
        </g>
      </>
    ) : (
      <path d="M78 96 V200 M100 96 V200 M122 96 V200" stroke="rgba(20,18,16,0.35)" strokeWidth="5" strokeLinecap="round" />
    )}
    <rect x="42" y="86" width="10" height="124" rx="5" fill="#fff" opacity="0.38" />
    <g transform={`rotate(${-lid} 22 80)`}>
      <rect x="22" y="40" width="156" height="40" rx="4" fill="url(#bxL)" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
    </g>
  </svg>
);

// 1. The account: nine post tiles, face down and alive from the first frame. On cue 0 they flip face up in a diagonal chain.
// On cue 1 each gets its number, on cue 2 they hop one after another while the question is asked.
const Grid: React.FC<VisProps> = ({t, cue}) => {
  const c0 = cue(0);
  const c1 = cue(1);
  const c2 = cue(2);
  const S = 180;
  const G = 20;
  const L = 250;
  const T = 692;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${5 * Math.sin(t * 1.3)}px)`}}>
      {Array.from({length: 9}, (_, i) => {
        const r = Math.floor(i / 3);
        const col = i % 3;
        const x = L + (2 - col) * (S + G);
        const y = T + r * (S + G);
        const k = p(t, c0 - 0.1 + (r + col) * 0.1, 0.5, io);
        const ang = 180 * k;
        const front = ang > 90;
        const hopT = c2 + i * 0.15;
        const hop = t > hopT && t < hopT + 0.36 ? Math.sin(((t - hopT) / 0.36) * Math.PI) : 0;
        const hopped = p(t, hopT + 0.3, 0.2);
        const num = c01(p(t, c1 + i * 0.05, 0.25, back));
        const sh = ((t * 0.75 + (r + col) * 0.16) % 1) * 190 - 45;
        const glow = 0.3 + 0.3 * Math.sin(t * 4 - (r + col) * 0.9);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y - 24 * hop, width: S, height: S, transform: `perspective(900px) rotateY(${front ? ang - 180 : ang}deg) scale(${1 + 0.07 * hop})`}}>
            {front ? (
              <div style={{position: 'absolute', left: 0, top: 0, width: S, height: S, boxSizing: 'border-box', borderRadius: 22, background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.03))', border: `1.5px solid rgba(227,195,124,${0.3 + 0.6 * hop})`, boxShadow: '0 20px 44px rgba(0,0,0,0.5)'}}>
                <div style={{position: 'absolute', left: (S - 84) / 2, top: 44}}>
                  <Box w={84} />
                </div>
                <div style={{position: 'absolute', left: 14, top: 12, ...mono(15, GOLD2), opacity: num}}>0{i + 1}</div>
                <div style={{position: 'absolute', right: 16, top: 14, display: 'flex', gap: 5, opacity: 0.75 * hopped}}>
                  <div style={{width: 6, height: 20, borderRadius: 2, background: WHITE}} />
                  <div style={{width: 6, height: 20, borderRadius: 2, background: WHITE}} />
                </div>
              </div>
            ) : (
              <div style={{position: 'absolute', left: 0, top: 0, width: S, height: S, boxSizing: 'border-box', borderRadius: 22, background: `linear-gradient(115deg, #221d15 ${sh - 34}%, #7a6233 ${sh}%, #221d15 ${sh + 34}%)`, border: `2.5px solid rgba(227,195,124,${0.5 + glow * 0.8})`, boxShadow: `0 20px 44px rgba(0,0,0,0.5), 0 0 ${26 * glow}px rgba(227,195,124,${0.5 * glow})`}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 48, textAlign: 'center', ...mono(18, GOLD)}}>POST</div>
                <div style={{position: 'absolute', left: 0, right: 0, top: 76, textAlign: 'center', ...mono(44, GOLDHI)}}>0{i + 1}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// 2. A chute and two bins. Nine small posts drop one by one, a flipper kicks each of them into the bin "ثابتة",
// where they stack; the bin "تتحرك" stays empty. On cue 1 the full bin lights.
const Sorter: React.FC<VisProps> = ({t, start, cue}) => {
  const c0 = start + 0.3;
  const lit = p(t, cue(1), 0.3);
  const show = p(t, start + 0.05, 0.3);
  const GAP = 0.16;
  let kick = 0;
  const tiles = Array.from({length: 9}, (_, i) => {
    const s = c0 + i * GAP;
    const a = p(t, s, 0.2, Easing.in(Easing.quad));
    const b = p(t, s + 0.2, 0.42, Easing.linear);
    const d = t - (s + 0.2);
    if (d > 0 && d < 0.22) kick = Math.max(kick, Math.sin((d / 0.22) * Math.PI));
    const tx = 654 + (i % 3) * 76;
    const ty = 1125 - Math.floor(i / 3) * 70;
    const x = 540 + (tx - 540) * (1 - (1 - b) * (1 - b));
    const y = a < 1 ? 700 + 96 * a : 796 + (ty - 796) * b * b - 46 * Math.sin(Math.PI * b) * (1 - b);
    const land = t - (s + 0.62);
    const sq = land > 0 ? 0.16 * Math.exp(-land * 9) * Math.cos(land * 30) : 0;
    const rot = 150 * b * (1 - b) * (i % 2 ? 1 : -1) + 190 * b * (1 - b);
    return (
      <div key={i} style={{position: 'absolute', left: x - 31, top: y - 31, width: 62, height: 62, boxSizing: 'border-box', borderRadius: 12, background: lit > 0.5 ? 'rgba(227,195,124,0.2)' : 'rgba(255,255,255,0.1)', border: `2px solid ${lit > 0.5 ? GOLD : 'rgba(255,255,255,0.45)'}`, opacity: p(t, s - 0.02, 0.1), transform: `rotate(${rot}deg) scale(${1 + sq}, ${1 - sq})`}}>
        <div style={{position: 'absolute', left: 19, top: 19, width: 20, height: 20, borderRadius: 5, background: lit > 0.5 ? GOLD : 'rgba(255,255,255,0.5)'}} />
      </div>
    );
  });
  const bin = (x: number, on: number, dashed: boolean): React.CSSProperties => ({position: 'absolute', left: x, top: 880, width: 300, height: 296, boxSizing: 'border-box', borderLeft: `3px ${dashed ? 'dashed' : 'solid'} rgba(${on > 0.5 ? '227,195,124' : '255,255,255'},${on > 0.5 ? 0.95 : 0.28})`, borderRight: `3px ${dashed ? 'dashed' : 'solid'} rgba(${on > 0.5 ? '227,195,124' : '255,255,255'},${on > 0.5 ? 0.95 : 0.28})`, borderBottom: `3px ${dashed ? 'dashed' : 'solid'} rgba(${on > 0.5 ? '227,195,124' : '255,255,255'},${on > 0.5 ? 0.95 : 0.28})`, borderRadius: '0 0 28px 28px', background: on > 0.5 ? 'linear-gradient(180deg, rgba(227,195,124,0), rgba(227,195,124,0.12))' : 'linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,0.04))', boxShadow: on > 0.5 ? '0 30px 80px rgba(227,195,124,0.22)' : 'none'});
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: show}}>
      <div style={{position: 'absolute', left: 470, top: 690, width: 140, height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.3)'}} />
      <div style={{position: 'absolute', left: 620, top: 678, ...mono(17)}}>POSTS</div>
      <div style={{position: 'absolute', left: 465, top: 816, width: 150, height: 12, borderRadius: 6, background: GOLD, boxShadow: '0 0 24px rgba(227,195,124,0.5)', transform: `rotate(${20 + 12 * kick}deg)`}} />
      <div style={{position: 'absolute', left: 531, top: 813, width: 18, height: 18, borderRadius: 9, background: INK, border: `3px solid ${GOLDHI}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: 580, width: 300, top: 1186, textAlign: 'center', ...ar(46, 800, lit > 0.5 ? GOLD : WHITE)}}>ثابتة</div>
      <div style={{position: 'absolute', left: 200, width: 300, top: 1186, textAlign: 'center', ...ar(46, 800, '#6f6a5f')}}>تتحرك</div>
      <div style={bin(580, lit, false)} />
      <div style={bin(200, 0, true)}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', ...mono(20, '#6f6a5f'), opacity: 0.5 + 0.5 * Math.sin(t * 5)}}>EMPTY</div>
      </div>
      {tiles}
    </div>
  );
};

// 3. A booking calendar with one booked slot, "جلسة تصوير". On cue 0 the slot peels off like a sticker and drops away.
const Calendar: React.FC<VisProps> = ({t, start, cue}) => {
  const c = cue(0);
  const k1 = p(t, c - 0.28, 0.3, io);
  const k2 = p(t, c + 0.04, 0.5, Easing.in(Easing.quad));
  const ring = (t * 1.2) % 1;
  return (
    <div style={{...card, left: 150, top: 740, width: 780, height: 390}}>
      <div style={{position: 'absolute', left: 38, top: 34, ...mono(20)}}>BOOKING</div>
      <div style={{position: 'absolute', right: 38, top: 22, ...ar(32, 500, MUTED)}}>الحجوزات</div>
      <div style={{position: 'absolute', left: 22, right: 22, top: 96, height: 1.5, background: 'rgba(255,255,255,0.08)'}} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} style={{position: 'absolute', left: 38 + i * 102, top: 126, width: 92, height: 150, boxSizing: 'border-box', borderRadius: 16, border: `1.5px ${i >= 2 && i <= 4 && k2 > 0.3 ? 'dashed' : 'solid'} rgba(255,255,255,0.14)`, background: 'rgba(255,255,255,0.03)', opacity: p(t, start + 0.1 + i * 0.03, 0.25)}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', ...mono(19)}}>0{i + 1}</div>
          {i === 6 ? <div style={{position: 'absolute', left: 46 - 8 - 12 * ring, top: 100 - 12 * ring, width: 16 + 24 * ring, height: 16 + 24 * ring, borderRadius: 30, border: `2px solid ${GOLD}`, opacity: 1 - ring}} /> : null}
          <div style={{position: 'absolute', left: 40, top: 94, width: 12, height: 12, borderRadius: 6, background: i === 6 ? GOLD : 'rgba(255,255,255,0.18)'}} />
        </div>
      ))}
      <div style={{position: 'absolute', left: 242 - 150 * k2, top: 176 + 200 * k2, width: 296, height: 92, borderRadius: 20, background: `linear-gradient(180deg, ${GOLDHI}, ${GOLD})`, boxShadow: `0 ${10 + 26 * k1}px ${24 + 30 * k1}px rgba(0,0,0,0.55), 0 0 40px rgba(227,195,124,${0.4 * (1 - k2)})`, transformOrigin: '100% 0%', transform: `rotate(${-6 * k1 - 30 * k2}deg) scale(${1 + 0.03 * Math.sin(t * 6) * (1 - k1)})`, opacity: 1 - k2, overflow: 'hidden', textAlign: 'center', lineHeight: '92px', ...ar(42, 800, INK)}}>
        جلسة تصوير
        <div style={{position: 'absolute', left: 0, bottom: 0, width: 0, height: 0, borderStyle: 'solid', borderWidth: `${52 * k1}px 0 0 ${52 * k1}px`, borderColor: `transparent transparent transparent #1b1814`}} />
        <div style={{position: 'absolute', left: 0, bottom: 0, width: 0, height: 0, borderStyle: 'solid', borderWidth: `0 ${52 * k1}px ${52 * k1}px 0`, borderColor: `transparent #fff3cf transparent transparent`, filter: 'drop-shadow(3px -3px 4px rgba(0,0,0,0.35))'}} />
      </div>
      <Chip k={p(t, c + 0.34, 0.3, back)} style={{left: 500, top: 304}}>ما تحتاجها</Chip>
    </div>
  );
};

// 4. A drop zone. Three photos of the product are dragged in along curves, each leaving a trail, and the zone takes them.
// On cue 1 the zone closes its border and confirms.
const PH: [number, number, number, number, number][] = [
  [860, 770, 660, 1000, 9],
  [150, 790, 540, 985, 0],
  [150, 1100, 420, 1000, -9],
];
const DropZone: React.FC<VisProps> = ({t, start, cue}) => {
  const ok = p(t, cue(1), 0.3);
  const show = p(t, start + 0.05, 0.3);
  let squash = 0;
  const cards: React.ReactNode[] = [];
  PH.forEach(([sx, sy, tx, ty, rot], i) => {
    const s = start + 0.32 + i * 0.3;
    const pos = (k: number): [number, number] => {
      const mx = (sx + tx) / 2 + (i === 1 ? 120 : 0);
      const my = Math.min(sy, ty) - 110;
      return [(1 - k) * (1 - k) * sx + 2 * k * (1 - k) * mx + k * k * tx, (1 - k) * (1 - k) * sy + 2 * k * (1 - k) * my + k * k * ty];
    };
    const k = p(t, s, 0.5, io);
    const d = t - (s + 0.5);
    if (d > 0 && d < 0.25) squash = Math.max(squash, Math.sin((d / 0.25) * Math.PI));
    const moving = k > 0 && k < 1;
    const bob = (1 - k) * 8 * Math.sin(t * 3 + i * 2);
    const draw = (kk: number, op: number, key: string, ghost: boolean) => {
      const [x, y] = pos(kk);
      return (
        <div key={key} style={{position: 'absolute', left: x - 60, top: y - 75 + (ghost ? 0 : bob), width: 120, height: 150, boxSizing: 'border-box', borderRadius: 16, background: ghost ? 'rgba(227,195,124,0.16)' : 'linear-gradient(160deg, #3a352c, #211e19)', border: `2px solid rgba(${ghost ? '227,195,124' : '255,255,255'},${ghost ? 0.5 : 0.4})`, boxShadow: ghost ? 'none' : '0 18px 40px rgba(0,0,0,0.55)', opacity: op, transform: `rotate(${rot * kk + (1 - kk) * (i % 2 ? -7 : 7)}deg)`}}>
          {ghost ? null : (
            <>
              <div style={{position: 'absolute', left: 30, top: 34}}>
                <Box w={60} />
              </div>
              <div style={{position: 'absolute', left: 12, top: 8, ...mono(13)}}>IMG</div>
            </>
          )}
        </div>
      );
    };
    if (moving) [4, 3, 2, 1].forEach((j) => k - j * 0.09 > 0 && cards.push(draw(k - j * 0.09, 0.4 - j * 0.07, `g${i}-${j}`, true)));
    cards.push(draw(k, show, `c${i}`, false));
    if (moving) {
      const [x, y] = pos(k);
      cards.push(<div key={`p${i}`} style={{position: 'absolute', left: x + 30, top: y + 40, width: 26, height: 26, borderRadius: 13, background: WHITE, boxShadow: `0 0 0 8px rgba(255,255,255,0.22)`}} />);
    }
  });
  return (
    <>
      <div style={{position: 'absolute', left: 290, top: 810, width: 500, height: 380, opacity: show, transform: `scale(${1 + 0.035 * squash}, ${1 - 0.03 * squash})`}}>
        <svg width={500} height={380} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <rect x={2} y={2} width={496} height={376} rx={34} fill={`rgba(227,195,124,${0.04 + 0.07 * ok + 0.05 * squash})`} stroke={GOLD} strokeOpacity={0.65 + 0.35 * ok} strokeWidth={3 + ok} strokeDasharray={ok > 0.6 ? undefined : '20 14'} strokeDashoffset={-t * 46} style={{filter: `drop-shadow(0 0 ${22 * ok}px rgba(227,195,124,0.6))`}} />
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', ...mono(18, ok > 0.5 ? GOLD : MUTED)}}>{ok > 0.5 ? 'PHOTOS · RECEIVED' : 'DROP · PHOTOS'}</div>
      </div>
      {cards}
      <Chip k={p(t, cue(1) + 0.05, 0.3, back)} style={{left: 484, top: 1116}}>تكفي</Chip>
    </>
  );
};

// 5. A build viewport. On cue 0 the outline of the product is traced from corner to corner, on cue 1 the shape is confirmed,
// on cue 2 its colour rises inside it like liquid. Cues 3 and 4 strike out what was not needed.
const PTS: [number, number][] = [[248, 440], [452, 440], [452, 206], [468, 206], [468, 150], [232, 150], [232, 206], [248, 206], [248, 440]];
const SEG = PTS.slice(1).map(([x, y], i) => Math.hypot(x - PTS[i][0], y - PTS[i][1]));
const TOTAL = SEG.reduce((a, b) => a + b, 0);
const along = (k: number): [number, number] => {
  let d = k * TOTAL;
  for (let i = 0; i < SEG.length; i++) {
    if (d <= SEG[i]) return [PTS[i][0] + ((PTS[i + 1][0] - PTS[i][0]) * d) / SEG[i], PTS[i][1] + ((PTS[i + 1][1] - PTS[i][1]) * d) / SEG[i]];
    d -= SEG[i];
  }
  return PTS[PTS.length - 1];
};
const Build: React.FC<VisProps> = ({t, start, cue}) => {
  const k = p(t, cue(0) - 0.05, 1.05, io);
  const shape = p(t, cue(1), 0.3);
  const kf = p(t, cue(2), 0.75, io);
  const level = 446 - 302 * kf;
  const [hx, hy] = along(k);
  let acc = 0;
  const wave = Array.from({length: 25}, (_, i) => {
    const x = 226 + i * 10.4;
    return `L${x.toFixed(1)} ${(level + 8 * (1 - 0.75 * kf) * Math.sin(x * 0.06 + t * 9)).toFixed(1)}`;
  }).join(' ');
  const done = p(t, cue(2) + 0.65, 0.3);
  const tag = (s: string, at: number, x: number) => {
    const a = p(t, at, 0.3, back);
    return (
      <div style={{position: 'absolute', left: x, top: 474, padding: '2px 22px', borderRadius: 26, border: '2px solid rgba(255,255,255,0.3)', background: 'rgba(20,18,16,0.7)', ...ar(32, 700, '#a8a294'), opacity: c01(a * 2), transform: `scale(${0.6 + 0.4 * Math.max(0, a)})`}}>
        {s}
        <div style={{position: 'absolute', left: 10, right: 10, top: '54%', height: 2.5, borderRadius: 2, background: GOLD, transformOrigin: '100% 50%', transform: `scaleX(${p(t, at + 0.18, 0.25)})`}} />
      </div>
    );
  };
  return (
    <div style={{...card, left: 190, top: 690, width: 700, height: 560, overflow: 'hidden', borderColor: `rgba(227,195,124,${0.12 + 0.35 * done})`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 700, height: 560, backgroundImage: 'linear-gradient(rgba(227,195,124,0.07) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(227,195,124,0.07) 1.5px, transparent 1.5px)', backgroundSize: '35px 35px'}} />
      <div style={{position: 'absolute', left: 34, top: 28, ...mono(19)}}>VIEWPORT</div>
      <div style={{position: 'absolute', right: 34, top: 26, ...mono(19, GOLD)}}>3D</div>
      <svg width={700} height={560} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="bldG" x1="0" x2="1">
            <stop offset="0" stopColor="#8a7442" />
            <stop offset="0.3" stopColor="#f6e2ac" />
            <stop offset="0.62" stopColor="#d9b869" />
            <stop offset="1" stopColor="#7d6b3c" />
          </linearGradient>
          <clipPath id="bldC">
            <rect x={232} y={150} width={236} height={58} rx={5} />
            <rect x={248} y={204} width={204} height={236} rx={5} />
          </clipPath>
        </defs>
        <ellipse cx={350} cy={300} rx={190} ry={170} fill="rgba(227,195,124,0.16)" opacity={0.4 + 0.6 * done} style={{filter: 'blur(40px)'}} />
        <g clipPath="url(#bldC)">
          <path d={`M226 470 L226 ${level} ${wave} L476 470 Z`} fill="url(#bldG)" opacity={kf > 0 ? 1 : 0} />
          <rect x={262} y={214} width={14} height={212} rx={7} fill="#fff" opacity={0.36 * done} />
        </g>
        <g opacity={p(t, cue(0) + 0.6, 0.4) * (0.4 - 0.28 * kf)} stroke={GOLD} strokeWidth={1.5}>
          <path d="M248 284 H452 M248 362 H452 M316 206 V440 M384 206 V440 M232 178 H468 M310 150 V206 M390 150 V206" fill="none" />
        </g>
        <path d={'M' + PTS.map(([x, y]) => `${x} ${y}`).join(' L')} fill="none" stroke={shape > 0.5 ? GOLD : WHITE} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} opacity={1 - 0.6 * done} />
        {PTS.slice(0, 8).map(([x, y], i) => {
          const f = acc / TOTAL;
          acc += SEG[i];
          const on = p(t, cue(0) - 0.05 + 1.05 * f, 0.18, back);
          return <rect key={i} x={x - 7 * on} y={y - 7 * on} width={14 * on} height={14 * on} fill={INK} stroke={GOLDHI} strokeWidth={2.5} opacity={c01(on) * (1 - done)} />;
        })}
        {k > 0 && k < 1 ? <circle cx={hx} cy={hy} r={11} fill={GOLDHI} style={{filter: 'drop-shadow(0 0 14px rgba(246,226,172,0.9))'}} /> : null}
        <g opacity={done} transform={`translate(350 310) scale(${0.8 + 0.2 * done}) translate(-350 -310)`}>
          <rect x={305} y={268} width={90} height={84} rx={6} fill="#f4f1ea" />
          <path d="M350 286 L368 310 L350 334 L332 310 Z" fill="none" stroke="#141210" strokeWidth={5.5} strokeLinejoin="round" />
        </g>
        <g transform={`translate(74 392) rotate(${8 * Math.sin(t * 1.6)})`} strokeWidth={3} strokeLinecap="round">
          <path d="M0 0 V-44" stroke={GOLD} />
          <path d="M0 0 H44" stroke={WHITE} />
          <path d="M0 0 L-26 22" stroke={MUTED} />
          <circle r={5} fill={GOLD} />
        </g>
      </svg>
      {[GOLDHI, GOLD, GOLD2].map((c, i) => {
        const pick = kf > 0 && kf < 1 ? Math.max(0, Math.sin(kf * Math.PI * 3 - i)) : 0;
        return <div key={i} style={{position: 'absolute', left: 592, top: 208 + i * 74, width: 50, height: 50, borderRadius: 25, background: c, boxShadow: `0 0 0 ${3 + 7 * pick}px rgba(255,255,255,${0.12 + 0.3 * pick})`, opacity: p(t, start + 0.3 + i * 0.08, 0.3)}} />;
      })}
      <div style={{position: 'absolute', left: 570, width: 94, top: 162, textAlign: 'center', ...mono(15)}}>COLOR</div>
      <Chip k={p(t, cue(1) + 0.05, 0.3, back)} style={{left: 52, top: 196}}>الشكل</Chip>
      <Chip k={p(t, cue(2) + 0.45, 0.3, back)} style={{left: 56, top: 270}}>اللون</Chip>
      {tag('مصوّر', cue(3), 372)}
      {tag('استوديو', cue(4), 180)}
    </div>
  );
};

// 6. A slatted panel: the slats turn open one after another from the top and the light behind them comes through.
const Blinds: React.FC<VisProps> = ({t, start}) => {
  const N = 7;
  const H = 52;
  const K = p(t, start + 0.3, 0.9);
  const sl = ((t * 1.4) % 1) * 40;
  return (
    <div style={{position: 'absolute', left: 260, top: 770, width: 560, height: N * H, borderRadius: 28, overflow: 'hidden', border: `2px solid rgba(227,195,124,${0.25 + 0.6 * K})`, boxShadow: `0 40px 90px rgba(0,0,0,0.55), 0 0 ${130 * K}px rgba(227,195,124,${0.5 * K})`, background: `radial-gradient(ellipse at 50% 50%, ${GOLDHI} 0%, ${GOLD} 38%, #8a7442 100%)`}}>
      <svg width={560} height={N * H} style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${330 - i * 70 - sl} 122 L${270 - i * 70 - sl} 182 L${330 - i * 70 - sl} 242`} fill="none" stroke={INK} strokeOpacity={0.85 - i * 0.25} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </svg>
      {Array.from({length: N}, (_, i) => {
        const k = p(t, start + 0.28 + i * 0.085, 0.42, io);
        const q = 0.012 * Math.sin(t * 9 + i) * k;
        return <div key={i} style={{position: 'absolute', left: 0, top: i * H, width: 560, height: H, background: 'linear-gradient(180deg, #2a251d, #151310)', borderBottom: '1.5px solid rgba(227,195,124,0.35)', boxSizing: 'border-box', transformOrigin: '50% 0%', transform: `scaleY(${1 - 0.9 * k + q})`, boxShadow: `0 6px 14px rgba(0,0,0,${0.5 * k})`}} />;
      })}
    </div>
  );
};

// 7. A camera path diagram (no card): the product stands free on the stage, a dashed rail curves toward it and a camera point
// with its field of view rides the rail. On cue 0 the lid lifts and light comes out, on cue 1 the product turns through its side,
// on cue 2 the camera travels down the rail, using it up, while the product grows until the label's fine marks show.
// One move name at a time under the diagram.
const RAIL: [number, number][] = [[200, 1130], [236, 962], [486, 958]];
const railAt = (u: number): [number, number] => {
  const a = (1 - u) * (1 - u);
  const b = 2 * u * (1 - u);
  const c = u * u;
  return [a * RAIL[0][0] + b * RAIL[1][0] + c * RAIL[2][0], a * RAIL[0][1] + b * RAIL[1][1] + c * RAIL[2][1]];
};
const Perform: React.FC<VisProps> = ({t, start, cue}) => {
  const c0 = cue(0);
  const c1 = cue(1);
  const c2 = cue(2);
  const lid = 44 * Math.max(0, p(t, c0, 0.32, back) - p(t, c1 - 0.14, 0.16));
  const k2 = p(t, c1 + 0.04, 0.72, io);
  const sx = Math.cos(k2 * Math.PI * 2);
  const k3 = p(t, c2, 1.15, io);
  const phase = t >= c2 ? 2 : t >= c1 ? 1 : t >= c0 ? 0 : -1;
  const show = p(t, start + 0.1, 0.35);
  const u = 0.06 + 0.52 * p(t, c2, 0.75, io);
  const [cx, cy] = railAt(u);
  const tx = 640 - 100 * k3;
  const ty = 970;
  const ang = Math.atan2(ty - cy, tx - cx);
  const half = (0.2 + 0.03 * Math.sin(t * 5) + 0.16 * k3) ;
  const len = Math.hypot(tx - cx, ty - cy) * 0.92;
  const f1: [number, number] = [cx + len * Math.cos(ang - half), cy + len * Math.sin(ang - half)];
  const f2: [number, number] = [cx + len * Math.cos(ang + half), cy + len * Math.sin(ang + half)];
  const camOut = 1 - p(t, c2 + 0.38, 0.3);
  const names = ['01 OPEN', '02 TURN', '03 PUSH-IN'];
  const at = [c0, c1, c2];
  let rail = '';
  for (let i = 0; i <= 40; i++) {
    const [x, y] = railAt(i / 40);
    rail += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  let ahead = '';
  for (let i = 0; i <= 40; i++) {
    const [x, y] = railAt(u + ((1 - u) * i) / 40);
    ahead += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: 690, width: 800, height: 510, overflow: 'hidden', WebkitMaskImage: 'radial-gradient(ellipse 52% 56% at 50% 52%, #000 72%, transparent 100%)', maskImage: 'radial-gradient(ellipse 52% 56% at 50% 52%, #000 72%, transparent 100%)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 510, transformOrigin: '500px 280px', transform: `translate(${-100 * k3}px, ${4 * Math.sin(t * 1.7) + 6 * k3}px) scale(${1 + 1.7 * k3})`}}>
          <div style={{position: 'absolute', left: 500 - 150 * (0.4 + 0.6 * Math.abs(sx)), top: 354, width: 300 * (0.4 + 0.6 * Math.abs(sx)), height: 26, borderRadius: 150, background: 'rgba(0,0,0,0.6)', filter: 'blur(9px)'}} />
          {lid > 1 ? (
            <>
              <div style={{position: 'absolute', left: 390, top: 8, width: 220, height: 196, background: 'linear-gradient(0deg, rgba(246,226,172,0.75), rgba(246,226,172,0))', clipPath: 'polygon(22% 100%, 78% 100%, 100% 0%, 0% 0%)', opacity: lid / 44, filter: 'blur(6px)'}} />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const q = ((t - c0) * 0.9 + i * 0.143) % 1;
                return <div key={i} style={{position: 'absolute', left: 430 + ((i * 53) % 140), top: 186 - 150 * q, width: 8, height: 8, borderRadius: 4, background: GOLDHI, opacity: (1 - q) * (lid / 44)}} />;
              })}
            </>
          ) : null}
          <div style={{position: 'absolute', left: 385, top: 110, transformOrigin: '115px 150px', transform: `scaleX(${Math.max(0.05, Math.abs(sx))})`}}>
            <Box w={230} lid={lid} face={sx >= 0 ? 'front' : 'side'} detail={p(t, c2 + 0.45, 0.5)} />
          </div>
        </div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: show * camOut}}>
        <defs>
          <linearGradient id="fovG" gradientUnits="userSpaceOnUse" x1={cx} y1={cy} x2={tx} y2={ty}>
            <stop offset="0" stopColor={GOLDHI} stopOpacity="0.6" />
            <stop offset="1" stopColor={GOLD} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={rail} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={6} strokeLinecap="round" strokeDasharray="2 17" />
        <path d={ahead} fill="none" stroke={GOLDHI} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 17" strokeDashoffset={-t * 30} />
        <path d={`M${cx} ${cy} L${f1[0].toFixed(1)} ${f1[1].toFixed(1)} L${f2[0].toFixed(1)} ${f2[1].toFixed(1)} Z`} fill="url(#fovG)" />
        <path d={`M${cx} ${cy} L${f1[0].toFixed(1)} ${f1[1].toFixed(1)} M${cx} ${cy} L${f2[0].toFixed(1)} ${f2[1].toFixed(1)}`} fill="none" stroke={GOLD} strokeOpacity={0.75} strokeWidth={2.5} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={30 + 6 * Math.sin(t * 6)} fill="none" stroke={GOLD} strokeOpacity={0.55} strokeWidth={2.5} />
        <circle cx={cx} cy={cy} r={17} fill={GOLDHI} />
        <circle cx={cx} cy={cy} r={6.5} fill={INK} />
      </svg>
      <div style={{position: 'absolute', left: cx - 34, top: cy + 44, ...mono(20, GOLD2), opacity: show * camOut}}>CAM</div>
      {names.map((s, i) => {
        const a = p(t, at[i], 0.26);
        const o = i < 2 ? p(t, at[i + 1] - 0.16, 0.16) : 0;
        if (phase < i || o >= 1) return null;
        return (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 1214, textAlign: 'center', ...mono(24, GOLD), opacity: a * (1 - o), transform: `translateY(${(1 - a) * 16 - o * 16}px)`}}>
            {s}
          </div>
        );
      })}
      <Chip k={p(t, c2 + 0.75, 0.3, back)} style={{left: 722, top: 1092}}>التفاصيل</Chip>
    </>
  );
};

// 8. A trace line: flat while the account is still pictures; on cue 1 it wakes from the right and rolls.
// After the voice ends the line moves up and the one request is typed into a comment bar.
const Wave: React.FC<VisProps> = ({t, start, cue}) => {
  const T = (data as {audio_end: number}).audio_end + 0.15;
  const wake = cue(1) - 0.1;
  const K = p(t, wake, 0.9);
  const up = p(t, T, 0.55, io);
  const cy = 950 - 175 * up;
  const A = 150 - 80 * up;
  const X0 = 150;
  const X1 = 930;
  const front = (t - wake) / 0.9;
  const yAt = (x: number) => {
    const u = (X1 - x) / (X1 - X0);
    const env = c01((front - u) * 3.5);
    const edge = Math.pow(Math.sin(Math.PI * u), 0.6);
    return cy + A * env * edge * (0.62 * Math.sin(x * 0.018 - t * 5.6) + 0.38 * Math.sin(x * 0.041 + t * 3.3));
  };
  let d = '';
  for (let x = X0; x <= X1; x += 6) d += `${x === X0 ? 'M' : 'L'}${x} ${yAt(x).toFixed(1)} `;
  const breathe = 0.5 + 0.5 * Math.sin(t * 3.4);
  const show = p(t, start + 0.05, 0.3);
  const ct = p(t, T + 0.5, 0.4);
  const bar = p(t, T + 0.75, 0.4, back);
  const n = Math.max(0, Math.min(3, Math.floor((t - (T + 1.25)) / 0.22) + 1));
  const typed = 'سعر'.slice(0, n);
  const caret = Math.sin(t * 9) > 0 ? 1 : 0;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: show}}>
        <line x1={X0} y1={cy} x2={X1} y2={cy} stroke="rgba(255,255,255,0.1)" strokeWidth={2} strokeDasharray="3 13" />
        {[X0, X1].map((x) => (
          <rect key={x} x={x - 7} y={cy - 7} width={14} height={14} rx={3} fill={INK} stroke={K > 0.5 ? GOLD : 'rgba(255,255,255,0.5)'} strokeWidth={2.5} />
        ))}
        <path d={d} fill="none" stroke={GOLD} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={0.5 * K} style={{filter: 'blur(14px)'}} />
        <path d={d} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={1 - K} />
        <path d={d} fill="none" stroke={GOLDHI} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={K} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 247 + i * 97.6;
          const on = c01((front - (X1 - x) / (X1 - X0)) * 3.5);
          return <circle key={i} cx={x} cy={yAt(x)} r={9 + 3 * breathe * (1 - on) + 3 * on} fill={on > 0.5 ? GOLDHI : INK} stroke={on > 0.5 ? GOLDHI : 'rgba(255,255,255,0.6)'} strokeWidth={3} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 150, top: cy - 205 + 95 * up, ...mono(19, K > 0.5 ? GOLD : MUTED), opacity: show}}>{K > 0.5 ? 'IN MOTION' : 'STILL'}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 902, textAlign: 'center', direction: 'rtl', fontFamily: 'Tajawal', fontWeight: 800, fontSize: 80, color: WHITE, whiteSpace: 'nowrap', opacity: ct, filter: `blur(${(1 - ct) * 18}px)`, transform: `translateY(${(1 - ct) * 16}px)`}}>
        اكتب <span style={{color: GOLD}}>«سعر»</span>
      </div>
      <div style={{position: 'absolute', left: 190, top: 1040, width: 700, height: 128, boxSizing: 'border-box', borderRadius: 64, border: `2.5px solid ${GOLD}`, background: 'rgba(20,18,16,0.78)', boxShadow: '0 30px 70px rgba(0,0,0,0.55), 0 0 44px rgba(227,195,124,0.28)', opacity: c01(bar * 2), transform: `scale(${0.8 + 0.2 * Math.max(0, bar)})`}}>
        <div style={{position: 'absolute', right: 54, top: 12, display: 'flex', alignItems: 'center', direction: 'rtl', ...ar(66, 800, GOLD)}}>
          <span>{typed}</span>
          <div style={{width: 5, height: 68, borderRadius: 3, background: WHITE, marginRight: 8, opacity: n < 3 ? 1 : caret}} />
        </div>
        <div style={{position: 'absolute', left: 16, top: 14, width: 96, height: 96, borderRadius: 48, background: n === 3 ? `linear-gradient(180deg, ${GOLDHI}, ${GOLD})` : 'rgba(255,255,255,0.12)'}}>
          <svg width={96} height={96}>
            <path d="M48 66 V32 M33 46 L48 31 L63 46" fill="none" stroke={n === 3 ? INK : MUTED} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </>
  );
};

export const ICONS: Record<string, React.FC<VisProps>> = {grid: Grid, sorter: Sorter, calendar: Calendar, dropzone: DropZone, build: Build, blinds: Blinds, perform: Perform, wave: Wave};

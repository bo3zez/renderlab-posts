import React from 'react';
import {Easing, random} from 'remotion';
import type {VisProps} from './types';
import {GOLD, GOLD2, GOLDHI, WHITE, MUTED, INK, card, mono, ar, p, io, back, ease, Chip, Jar} from './ui';

// Reel "سكّر الصوت… وشوف إعلانك" in look v2. Every visual is an interface or a diagram, each scene a different one:
// a player card, a field of people as dots, a list of three hidden questions, an ad frame with a timeline,
// a three-step line, tiny blocks that gather into two bars, a ring around the last step, loose buttons that become one,
// and a clarity dial with a needle.
const TONES = ['#f3e3b4', '#e3c37c', '#b9995a', '#8a7442', '#6a5a38'];

// 1. A player card: the sound bars are alive from the first frame, the switch goes off on cue 0, the bars fall flat, the ad keeps playing.
const Player: React.FC<VisProps> = ({t, cue}) => {
  const c = cue(0);
  const off = p(t, c, 0.3, io);
  const N = 30;
  return (
    <div style={{...card, left: 130 + (t > c && t < c + 0.45 ? 14 * Math.sin((t - c) * 60) * (1 - (t - c) / 0.45) : 0), top: 700, width: 820, height: 460, borderColor: `rgba(227,195,124,${0.4 * (1 - off) + 0.1})`}}>
      {t > c && t < c + 0.7 ? <div style={{position: 'absolute', right: 80 - 300 * p(t, c, 0.7), top: 48 - 300 * p(t, c, 0.7), width: 600 * p(t, c, 0.7), height: 600 * p(t, c, 0.7), borderRadius: 600, border: `3px solid ${GOLD}`, opacity: 1 - p(t, c, 0.7)}} /> : null}
      <div style={{position: 'absolute', left: 38, top: 34, ...mono(21)}}>AD · PLAYING</div>
      <div style={{position: 'absolute', right: 34, top: 24, display: 'flex', alignItems: 'center', gap: 16, ...ar(32, 700, off > 0.5 ? MUTED : WHITE)}}>
        <span>{off > 0.5 ? 'صامت' : 'الصوت'}</span>
        <div style={{width: 92, height: 48, borderRadius: 24, background: `rgba(227,195,124,${0.9 * (1 - off) + 0.12})`, position: 'relative', boxShadow: off < 0.5 ? '0 0 26px rgba(227,195,124,0.5)' : 'none'}}>
          <div style={{position: 'absolute', top: 6, left: 6 + 44 * (1 - off), width: 36, height: 36, borderRadius: 18, background: off > 0.5 ? '#6d685d' : INK}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 44, right: 44, top: 124, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        {Array.from({length: N}, (_, i) => {
          const live = 30 + 180 * Math.abs(Math.sin(t * (4 + (i % 5)) + i * 0.9)) * (0.45 + 0.55 * Math.abs(Math.sin(i * 0.5 + t)));
          const k = p(t, c + 0.05 + i * 0.012, 0.32);
          const h = live * (1 - k) + 6 * k;
          return <div key={i} style={{width: 13, height: h, borderRadius: 7, background: k > 0.9 ? 'rgba(255,255,255,0.22)' : `linear-gradient(180deg, ${GOLDHI}, ${GOLD2})`, boxShadow: k > 0.9 ? 'none' : '0 0 18px rgba(227,195,124,0.4)'}} />;
        })}
      </div>
      <div style={{position: 'absolute', left: 44, right: 44, bottom: 48, height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.1)'}}>
        <div style={{width: `${12 + t * 12}%`, height: 6, borderRadius: 3, background: GOLD}} />
        <div style={{position: 'absolute', left: `${12 + t * 12}%`, top: -8, width: 22, height: 22, marginLeft: -11, borderRadius: 11, background: WHITE}} />
      </div>
    </div>
  );
};

// 2. People as dots, drifting upward like a feed. A wave crosses them and most go quiet; a few stay lit.
const Crowd: React.FC<VisProps> = ({t, start, cue}) => {
  const COLS = 11;
  const ROWS = 8;
  const gap = 70;
  const c = cue(0);
  const drift = ((t - start) * 46) % gap;
  return (
    <>
      <div style={{position: 'absolute', left: 150, top: 700, width: 780, height: 470, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 16%, #000 84%, transparent 100%)', maskImage: 'linear-gradient(180deg, transparent 0%, #000 16%, #000 84%, transparent 100%)'}}>
        {Array.from({length: ROWS * COLS}, (_, i) => {
          const r = Math.floor(i / COLS);
          const col = i % COLS;
          const x = 40 + col * gap;
          const y = r * gap - drift + 10;
          const stays = random(`stay${col}-${(r + Math.floor(((t - start) * 46) / gap)) % 50}`) < 0.12;
          const k = stays ? 0 : p(t, c - 1.0 + (COLS - col) * 0.07, 0.3);
          const pulse = 1 + 0.25 * Math.sin(t * 6 + i);
          return (
            <div key={i} style={{position: 'absolute', left: x - 30, top: y, width: 60, height: 60}}>
              <div style={{position: 'absolute', left: 30 - 22 * pulse, top: 30 - 22 * pulse, width: 44 * pulse, height: 44 * pulse, borderRadius: 40, border: `2px solid rgba(227,195,124,${0.45 * (1 - k)})`}} />
              <div style={{position: 'absolute', left: 16, top: 16, width: 28, height: 28, borderRadius: 14, background: k > 0.5 ? '#3a362f' : `radial-gradient(circle at 35% 30%, ${GOLDHI}, ${GOLD2})`, boxShadow: k > 0.5 ? 'none' : '0 0 20px rgba(227,195,124,0.55)'}} />
              <div style={{position: 'absolute', left: 10, top: 28, width: 40, height: 4, borderRadius: 2, background: '#7a7468', transform: 'rotate(-40deg)', opacity: k}} />
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1200, textAlign: 'center', ...mono(19), opacity: p(t, c, 0.4)}}>
        <span style={{color: GOLD}}>●</span> SOUND ON &nbsp;&nbsp; <span style={{color: '#5a554b'}}>●</span> MUTED
      </div>
    </>
  );
};

// 3. A list card with three questions still hidden; a gold frame runs over the rows on cue 0, a chip lands on cue 1.
const Hidden: React.FC<VisProps> = ({t, start, cue}) => {
  const c = cue(0);
  const pos = p(t, c + 0.25, 0.3, io) + p(t, c + 0.7, 0.3, io);
  const rowH = 108;
  return (
    <div style={{...card, left: 150, top: 700, width: 780, height: 460}}>
      <div style={{position: 'absolute', left: 38, top: 36, ...mono(20)}}>TEST</div>
      <div style={{position: 'absolute', right: 38, top: 24, ...ar(32, 500, MUTED)}}>الأسئلة</div>
      <div style={{position: 'absolute', left: 22, right: 22, top: 100, height: 1.5, background: 'rgba(255,255,255,0.08)'}} />
      {[0, 1, 2].map((i) => {
        const act = 1 - Math.min(1, Math.abs(pos - i));
        const sh = ((t * 0.9 + i * 0.3) % 1) * 140 - 20;
        return (
          <div key={i} style={{position: 'absolute', left: 44, right: 44, top: 118 + i * rowH, height: rowH, opacity: (0.5 + 0.5 * act) * p(t, start + 0.2 + i * 0.12, 0.3)}}>
            <div style={{position: 'absolute', right: 0, top: 30, ...mono(34, act > 0.5 ? GOLD : MUTED)}}>0{i + 1}</div>
            <div style={{position: 'absolute', right: 110, top: 26, width: 380 - i * 60, height: 22, borderRadius: 11, background: `linear-gradient(90deg, rgba(255,255,255,0.1) ${sh - 20}%, rgba(255,255,255,0.3) ${sh}%, rgba(255,255,255,0.1) ${sh + 20}%)`}} />
            <div style={{position: 'absolute', right: 110, top: 62, width: 200 + i * 40, height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.08)'}} />
            <div style={{position: 'absolute', left: 0, top: 32, ...ar(40, 800, act > 0.5 ? GOLD : '#5a554b')}}>؟</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 20, right: 20, top: 124 + pos * rowH, height: rowH - 12, borderRadius: 20, border: `2.5px solid ${GOLD}`, boxShadow: '0 0 34px rgba(227,195,124,0.35), inset 0 0 26px rgba(227,195,124,0.08)', opacity: p(t, c - 0.1, 0.3)}} />
      <Chip k={p(t, cue(1), 0.3, back)} style={{left: 300, top: 424}}>ياخذ لحظة</Chip>
    </div>
  );
};

// A strip of small shots under an ad frame; one of them is framed.
const Strip: React.FC<{t: number; at: number; pick: number; label: string; show: number}> = ({t, at, pick, label, show}) => (
  <div style={{position: 'absolute', left: 290, top: 1150, width: 500, height: 100, opacity: show}}>
    {[0, 1, 2, 3, 4].map((i) => {
      const on = i === pick ? p(t, at, 0.3) : 0;
      return <div key={i} style={{position: 'absolute', right: i * 100 + 10, top: 6, width: 78, height: 78, borderRadius: 14, background: `rgba(255,255,255,${0.05 + 0.12 * on})`, border: `2px solid ${on > 0 ? GOLD : 'rgba(255,255,255,0.12)'}`, boxShadow: on > 0 ? `0 0 26px rgba(227,195,124,${0.5 * on})` : 'none'}} />;
    })}
    <Chip k={p(t, at + 0.1, 0.3, back)} style={{right: pick * 100 - 22, top: 96}}>{label}</Chip>
  </div>
);

// 4. The ad frame, muted. A blurred shape sits in it while the question is asked (cue 0); on cue 1 it snaps sharp: the product.
// On cue 2 the strip under it frames the first shot.
const Frame1: React.FC<VisProps> = ({t, start, cue}) => {
  const ask = cue(0);
  const k = p(t, cue(1), 0.35);
  const hunt = (1 - k) * (0.06 * Math.sin((t - start) * 7) + (t > ask && t < ask + 0.5 ? 0.05 * Math.sin((t - ask) * 46) : 0));
  const half = 132 * (1.15 + hunt - 0.12 * k);
  const cx = 540;
  const cy = 905;
  return (
    <>
      <div style={{...card, left: 350, top: 690, width: 380, height: 440, borderColor: `rgba(227,195,124,${0.1 + 0.5 * k})`, boxShadow: `0 40px 90px rgba(0,0,0,0.55), 0 0 ${60 * k}px rgba(227,195,124,${0.3 * k})`}}>
        <div style={{position: 'absolute', left: 24, top: 22, ...mono(17)}}>MUTED</div>
        <div style={{position: 'absolute', right: 22, top: 18, width: 34, height: 34, borderRadius: 17, background: k > 0.5 ? GOLD : 'rgba(255,255,255,0.12)', ...ar(24, 800, k > 0.5 ? INK : WHITE), textAlign: 'center', lineHeight: '34px'}}>{k > 0.5 ? '✓' : '؟'}</div>
      </div>
      <div style={{position: 'absolute', left: cx - 95, top: cy - 105, filter: `blur(${(1 - k) * 26}px)`, opacity: 0.55 + 0.45 * k, transform: `scale(${0.92 + 0.14 * k + 0.02 * Math.sin(t * 2.4)})`}}>
        <Jar w={190} />
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => (
          <path key={i} d={`M${cx + sx * half} ${cy + sy * (half - 46)} V${cy + sy * half} H${cx + sx * (half - 46)}`} fill="none" stroke={k > 0.5 ? GOLD : 'rgba(255,255,255,0.7)'} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </svg>
      <Strip t={t} at={cue(2)} pick={0} label="أول لقطة" show={p(t, start + 0.5, 0.4)} />
    </>
  );
};

// 5. A line of three steps, read from the right: the first is done, light travels toward the second, the third waits.
const Steps: React.FC<VisProps> = ({t, start}) => {
  const xs = [820, 540, 260];
  const y = 930;
  const go = p(t, start + 0.5, 1.2, io);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={xs[0]} y1={y} x2={xs[2]} y2={y} stroke="rgba(255,255,255,0.14)" strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" />
        <line x1={xs[0]} y1={y} x2={xs[0] - (xs[0] - xs[1]) * go} y2={y} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
        <circle cx={xs[0] - (xs[0] - xs[1]) * go} cy={y} r={10} fill={GOLDHI} opacity={go < 1 ? 1 : 0} />
        {xs.map((x, i) => {
          const done = i === 0 ? p(t, start + 0.15, 0.3, back) : 0;
          const next = i === 1 ? go : 0;
          const ring = i === 1 ? (t * 0.8) % 1 : 0;
          return (
            <g key={i}>
              {i === 1 && go > 0.9 ? <circle cx={x} cy={y} r={70 + 60 * ring} fill="none" stroke={GOLD} strokeWidth={3} opacity={(1 - ring) * 0.7} /> : null}
              <circle cx={x} cy={y} r={66} fill={i === 0 ? `rgba(227,195,124,${done})` : '#16140f'} stroke={i === 0 || next > 0.9 ? GOLD : 'rgba(255,255,255,0.2)'} strokeWidth={3.5} />
              {i === 0 ? <path d={`M${x - 24} ${y} L${x - 6} ${y + 18} L${x + 26} ${y - 18}`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={done} /> : null}
            </g>
          );
        })}
      </svg>
      {xs.map((x, i) => (
        <React.Fragment key={i}>
          {i > 0 ? <div style={{position: 'absolute', left: x - 60, width: 120, top: y - 30, textAlign: 'center', ...ar(50, 800, i === 1 && go > 0.9 ? GOLD : '#5a554b')}}>؟</div> : null}
          <div style={{position: 'absolute', left: x - 60, width: 120, top: y + 96, textAlign: 'center', ...mono(22, i === 0 || (i === 1 && go > 0.9) ? GOLD : MUTED)}}>0{i + 1}</div>
        </React.Fragment>
      ))}
      <Chip k={p(t, start + 0.4, 0.3, back)} style={{left: xs[0] - 62, top: y - 150}}>الأسهل</Chip>
    </>
  );
};

// 6. A paragraph of tiny blocks; on cue 0 they start to gather into two big bars, and on cue 1 a light runs over them.
const Blocks: React.FC<VisProps> = ({t, start, cue}) => {
  const COLS = 26;
  const ROWS = 11;
  const m = cue(0) - 0.15;
  const items: React.ReactNode[] = [];
  let n = 0;
  for (let r = 0; r < ROWS; r++) {
    const len = COLS - Math.floor(random(`len${r}`) * 7);
    for (let c = 0; c < len; c++) {
      const i = n++;
      const sx = 930 - c * 30 - 15;
      const sy = 720 + r * 40;
      let tx = sx;
      let ty = sy;
      let keep = true;
      if (i < 80) {
        tx = 780 - (i % 16) * 32;
        ty = 770 + Math.floor(i / 16) * 32;
      } else if (i < 130) {
        const j = i - 80;
        tx = 780 - (j % 10) * 32;
        ty = 990 + Math.floor(j / 10) * 32;
      } else keep = false;
      const d = random(`d${i}`) * 0.55;
      const k = p(t, m + d, 0.95, io);
      const sw = Math.sin(k * Math.PI);
      const x = sx + (tx - sx) * k + sw * (random(`x${i}`) - 0.5) * 280;
      const y = sy + (ty - sy) * k + sw * (random(`y${i}`) - 0.5) * 220;
      const s = keep ? 12 + 16 * k : 12 * (1 - k);
      const done = p(t, m + 1.5, 0.3);
      const wob = (1 - k) * 2 * Math.sin(t * 5 + i);
      items.push(<div key={i} style={{position: 'absolute', left: x - s / 2 + wob, top: y - s / 2, width: s, height: keep ? s : 6 + 6 * (1 - k), borderRadius: 3 + 2 * k, background: keep && done > 0 ? GOLD : TONES[Math.floor(random(`t${i}`) * TONES.length)], opacity: (keep ? 0.5 + 0.5 * k : 0.5 * (1 - k)) * p(t, start + 0.1 + (i % 40) * 0.008, 0.3)}} />);
    }
  }
  const sweep = p(t, cue(1), 0.7, Easing.linear);
  return (
    <>
      {items}
      <div style={{position: 'absolute', left: 250 + 620 * (1 - sweep) - 60, top: 740, width: 90, height: 440, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.45), rgba(255,255,255,0))', transform: 'skewX(-14deg)', opacity: sweep > 0 && sweep < 1 ? 1 : 0, mixBlendMode: 'overlay'}} />
    </>
  );
};

// 7. The last step alone: a disc with turning dashed rings, the chip lands on cue 0.
const Ring: React.FC<VisProps> = ({t, start, cue}) => {
  const cx = 540;
  const cy = 930;
  const k = p(t, start + 0.1, 0.5, back);
  const pulse = (t * 1.1) % 1;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={0} y1={cy} x2={1080} y2={cy} stroke={GOLD} strokeOpacity={0.35} strokeWidth={2} />
        <circle cx={cx} cy={cy} r={150 + 130 * pulse} fill="none" stroke={GOLD} strokeWidth={3} opacity={(1 - pulse) * 0.7} />
        <circle cx={cx} cy={cy} r={250} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} strokeDasharray="6 22" strokeLinecap="round" transform={`rotate(${t * 30} ${cx} ${cy})`} />
        <circle cx={cx} cy={cy} r={200} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={2} strokeDasharray="60 30" transform={`rotate(${-t * 44} ${cx} ${cy})`} />
        <circle cx={cx} cy={cy} r={150 * k} fill="#17140f" stroke={GOLD} strokeWidth={5} />
      </svg>
      <div style={{position: 'absolute', left: cx - 150, width: 300, top: cy - 78, textAlign: 'center', fontFamily: '"DejaVu Sans Mono", monospace', fontWeight: 700, fontSize: 120, color: GOLD, opacity: Math.min(1, k), textShadow: '0 0 40px rgba(227,195,124,0.6)'}}>03</div>
      <Chip k={p(t, cue(0), 0.3, back)} style={{left: cx - 56, top: cy + 190}}>الأهم</Chip>
    </>
  );
};

// 8. Loose buttons float over the stage with nothing holding them; on cue 0 they fade and one big button is left;
// on cue 1 the strip frames the last shot. (No frame card and no product here: scene 4 has those.)
const PILLS: [string, number, number, number][] = [['اتصل', 230, 760, -8], ['زور الموقع', 560, 730, 6], ['سجّل', 170, 930, 5], ['شوف المزيد', 610, 960, -5], ['حمّل', 430, 850, 3]];
const Frame2: React.FC<VisProps> = ({t, start, cue}) => {
  const one = cue(0);
  const k = p(t, one, 0.35);
  const btn = p(t, one + 0.15, 0.4, back);
  const tap = (Math.max(0, t - one - 0.6) * 1.2) % 1;
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', ...mono(18), opacity: p(t, start + 0.2, 0.4)}}>LAST SHOT</div>
      {PILLS.map(([s, x, y, rot], i) => (
        <div key={i} style={{position: 'absolute', left: x + 14 * Math.sin(t * 2.6 + i * 2), top: y + 12 * Math.cos(t * 2.2 + i * 1.3), padding: '8px 30px', borderRadius: 34, border: '2.5px solid rgba(255,255,255,0.45)', background: 'rgba(20,18,16,0.7)', ...ar(40, 700, WHITE), transform: `rotate(${rot + 3 * Math.sin(t * 1.7 + i)}deg) scale(${p(t, start + 0.1 + i * 0.08, 0.3, back) * (1 - 0.3 * k)})`, opacity: 1 - k, filter: `blur(${k * 12}px)`}}>{s}</div>
      ))}
      <div style={{position: 'absolute', left: 330, top: 820, width: 420, height: 124, borderRadius: 62, background: `linear-gradient(180deg, ${GOLDHI}, ${GOLD})`, ...ar(60, 800, INK), textAlign: 'center', lineHeight: '124px', transform: `scale(${Math.max(0, btn)})`, opacity: Math.min(1, Math.max(0, btn * 2)), boxShadow: '0 0 70px rgba(227,195,124,0.6)'}}>اطلب الحين</div>
      {t > one + 0.6 ? <div style={{position: 'absolute', left: 540 - 230 - 110 * tap, top: 882 - 80 - 70 * tap, width: 460 + 220 * tap, height: 160 + 140 * tap, borderRadius: 300, border: `3px solid ${GOLD}`, opacity: (1 - tap) * 0.8}} /> : null}
      <Strip t={t} at={cue(1)} pick={4} label="آخر لقطة" show={p(t, start + 0.4, 0.4)} />
    </>
  );
};

// 9. A dial that measures clarity: each answer (cues 0, 1 and 2) lights its label and pushes the needle up a step;
// the needle trembles just short of the end, and on cue 3 it snaps to the end, overshoots and settles. Ticks keep chasing along the dial.
// (No boxes, no bar, no outline pulse and no light sweep here: scenes 3, 6 and 8 have those.)
const DIAL: [string, number, number][] = [['المنتج', 176, 868], ['المكتوب', 540, 716], ['الخطوة', 904, 868]];
const Gauge: React.FC<VisProps> = ({t, start, cue}) => {
  const cx = 540;
  const cy = 1120;
  const R = 300;
  const c = [cue(0) + 0.12, cue(1), cue(2), cue(3)];
  const F =
    0.02 +
    0.313 * p(t, c[0], 0.26) +
    0.334 * p(t, c[1], 0.22) +
    0.233 * p(t, c[2], 0.22) +
    0.03 * p(t, c[2] + 0.3, Math.max(0.2, c[3] - c[2] - 0.3), Easing.linear) +
    0.07 * p(t, c[3] - 0.02, 0.2, Easing.in(Easing.cubic));
  const d = t - c[3] - 0.18;
  const done = d > 0;
  const wob = done ? 0.04 * Math.exp(-d * 6) * Math.cos(d * 22) + 0.003 * Math.sin(t * 31) : t > c[2] + 0.25 ? 0.011 * Math.sin(t * 23) + 0.006 * Math.sin(t * 37) : 0;
  const nv = F + wob;
  const pt = (v: number, r: number) => `${(cx - r * Math.cos(Math.PI * v)).toFixed(1)} ${(cy - r * Math.sin(Math.PI * v)).toFixed(1)}`;
  const arc = (a: number, b: number, r: number) => `M${pt(a, r)} A${r} ${r} 0 0 1 ${pt(b, r)}`;
  const g = 0.012;
  const show = p(t, start + 0.05, 0.3);
  const fills = [0, 1, 2].map((i) => {
    const a = i / 3 + g;
    const b = (i + 1) / 3 - g;
    const f = Math.min(1, Math.max(0, (F - i / 3) * 3));
    return f > 0.01 ? <path key={i} d={arc(a, a + (b - a) * f, R)} fill="none" stroke="url(#dialgold)" strokeWidth={40} /> : null;
  });
  const wave = done ? ((d * 0.85) % 1.3) - 0.1 : -1;
  const lit = p(t, c[3] + 0.22, 0.3, back);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: show}}>
        <defs>
          <linearGradient id="dialgold" gradientUnits="userSpaceOnUse" x1={cx - R} y1={0} x2={cx + R} y2={0}>
            <stop offset="0" stopColor={GOLD2} />
            <stop offset="0.6" stopColor={GOLD} />
            <stop offset="1" stopColor={GOLDHI} />
          </linearGradient>
        </defs>
        {[0, 1, 2].map((i) => (
          <path key={i} d={arc(i / 3 + g, (i + 1) / 3 - g, R)} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={40} />
        ))}
        <g style={{filter: 'blur(16px)'}} opacity={0.35 + 0.2 * Math.sin(t * 3.2) + 0.3 * Math.max(0, lit)}>{fills}</g>
        {fills}
        {Array.from({length: 31}).map((_, j) => {
          const v = j / 30;
          const major = j % 5 === 0;
          const hot = Math.abs(v - wave) < 0.07;
          return <path key={j} d={`M${pt(v, major ? 218 : 232)} L${pt(v, 252)}`} stroke={hot ? GOLDHI : v <= F ? GOLD : 'rgba(255,255,255,0.22)'} strokeWidth={hot ? 6 : major ? 4 : 2.5} strokeLinecap="round" />;
        })}
        <line x1={cx - 330} y1={cy + 34} x2={cx + 330} y2={cy + 34} stroke="rgba(255,255,255,0.14)" strokeWidth={2} />
        <g transform={`rotate(${(180 * nv).toFixed(2)} ${cx} ${cy})`}>
          <polygon points={`${cx - 206},${cy} ${cx},${cy - 10} ${cx + 36},${cy} ${cx},${cy + 10}`} fill={done ? GOLDHI : GOLD} />
        </g>
        <circle cx={cx} cy={cy} r={27} fill="#17140f" stroke={GOLD} strokeWidth={4} />
        <circle cx={cx} cy={cy} r={8} fill={GOLD} />
      </svg>
      {DIAL.map(([s, x, y], i) => {
        const on = p(t, c[i] + 0.16, 0.28, back);
        return (
          <div key={i} style={{position: 'absolute', left: x - 130, width: 260, top: y, textAlign: 'center', opacity: show, transform: `scale(${1 + 0.14 * Math.sin(Math.min(1, Math.max(0, on)) * Math.PI)})`}}>
            <div style={{...ar(38, 800, on > 0.5 ? WHITE : '#6f6a5f'), whiteSpace: 'nowrap'}}>{s}</div>
            <div style={{...mono(20, on > 0.5 ? GOLD : '#5a554b'), marginTop: 2}}>0{i + 1}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: cy + 56, textAlign: 'center', opacity: show}}>
        <span style={{...mono(24, MUTED), opacity: 1 - Math.min(1, Math.max(0, lit)), position: 'absolute', left: 0, right: 0}}>CLARITY</span>
        <span style={{...mono(26, GOLD), display: 'inline-block', opacity: Math.min(1, Math.max(0, lit)), transform: `scale(${0.7 + 0.3 * lit})`}}>CLEAR · 3 / 3</span>
      </div>
    </>
  );
};

export const ICONS: Record<string, React.FC<VisProps>> = {player: Player, crowd: Crowd, hidden: Hidden, frame1: Frame1, steps: Steps, blocks: Blocks, ring: Ring, frame2: Frame2, result: Gauge};

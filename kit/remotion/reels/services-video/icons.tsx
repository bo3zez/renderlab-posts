import React from 'react';
import {Easing, random} from 'remotion';
import type {VisProps} from './types';
import {GOLD, GOLD2, GOLDHI, WHITE, MUTED, INK, card, mono, ar, p, io, back, ease, Chip, Jar} from './ui';

// Video "خدمات Render Lab وطريقة الطلب", from the eight panels Saud sent on 2026-12-13 (his words, his order).
// Eight visuals, none from an earlier reel, each with a motion that is not in the motion ledger:
// a film strip running through a gate with place chips orbiting, a wireframe box turning and being filled while two chips are struck out,
// a feed racing past and braking on one card, a quote sheet whose dials turn,
// two messages unfolding in a thread, three cards fanning out and flipping, a sheet sliding out of a slot under a filling gauge,
// and a word typed into a message bar and sent.
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

// 1. Frames run through a gold gate like film; on cue 0 six place chips swing into orbit around it.
const GCC = ['KW', 'SA', 'AE', 'QA', 'BH', 'OM'];
const Film: React.FC<VisProps> = ({t, cue}) => {
  const c = cue(0);
  const run = t * 520;
  const fw = 250;
  return (
    <>
      <div style={{position: 'absolute', left: 90, top: 800, width: 900, height: 300, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 22%, #000 78%, transparent 100%)', maskImage: 'linear-gradient(90deg, transparent 0%, #000 22%, #000 78%, transparent 100%)'}}>
        {Array.from({length: 7}, (_, i) => {
          const x = ((i * fw - run) % (7 * fw) + 7 * fw) % (7 * fw) - fw;
          const mid = 1 - Math.min(1, Math.abs(x + fw / 2 - 450) / 300);
          return (
            <div key={i} style={{position: 'absolute', left: x + 14, top: 40 - 16 * mid, width: fw - 28, height: 220 + 32 * mid, borderRadius: 18, background: `rgba(255,255,255,${0.05 + 0.1 * mid})`, border: '1.5px solid rgba(255,255,255,0.14)'}}>
              <div style={{position: 'absolute', left: 16, right: 16, top: 18, height: 12 + 80 * random(`f${i}`), borderRadius: 8, background: `linear-gradient(90deg, ${GOLD2}, ${GOLDHI})`, opacity: 0.25 + 0.6 * mid}} />
              <div style={{position: 'absolute', left: 16, bottom: 20, width: 90 + 80 * random(`g${i}`), height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.22)'}} />
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 404, top: 770, width: 272, height: 360, borderRadius: 30, border: `3px solid ${GOLD}`, boxShadow: '0 0 60px rgba(227,195,124,0.45), inset 0 0 40px rgba(227,195,124,0.12)'}}>
        <div style={{position: 'absolute', left: 18, top: 14, ...mono(15, GOLD)}}>● REC</div>
        <svg width={70} height={70} style={{position: 'absolute', left: 101, top: 145}}>
          <circle cx={35} cy={35} r={32} fill="rgba(12,11,10,0.75)" stroke={GOLD} strokeWidth={3} />
          <path d="M28 21 L50 35 L28 49 Z" fill={GOLDHI} />
        </svg>
      </div>
      {[0, 1].map((r) => (
        <div key={r} style={{position: 'absolute', left: 90, top: 796 + r * 302, width: 900, height: 8, backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.28) 0 18px, transparent 18px 44px)', backgroundPositionX: -run, opacity: 0.6}} />
      ))}
      {GCC.map((s, i) => {
        const k = p(t, c + i * 0.07, 0.5, back);
        const a = (i / 6) * Math.PI * 2 + (t - c) * 0.7;
        const x = 540 + Math.cos(a) * 400 * k;
        const y = 950 + Math.sin(a) * 250 * k;
        return (
          <div key={s} style={{position: 'absolute', left: x - 46, top: y - 24, width: 92, height: 48, borderRadius: 24, background: Math.sin(a) > 0 ? GOLD : 'rgba(20,18,16,0.85)', border: `2px solid ${GOLD}`, fontFamily: '"DejaVu Sans Mono", monospace', fontWeight: 700, fontSize: 24, letterSpacing: 3, lineHeight: '44px', textAlign: 'center', color: Math.sin(a) > 0 ? INK : GOLD, opacity: clamp01(k * 2), transform: `scale(${0.75 + 0.25 * (0.5 + 0.5 * Math.sin(a))})`, zIndex: Math.sin(a) > 0 ? 3 : 0}}>
            {s}
          </div>
        );
      })}
    </>
  );
};

// 2. A viewport: a wireframe box turns, its edges are traced, and on cue 0 its faces fill with gold.
// On cue 1 and cue 2 the chips "تصوير" and "استوديو" are struck through.
const Wire: React.FC<VisProps> = ({t, start, cue}) => {
  const a = (t - start) * 0.9 + 0.5;
  const fill = p(t, cue(0), 0.5);
  const cx = 540;
  const cy = 905;
  const S = 120;
  const pts3: [number, number, number][] = [[-1, -1.25, -1], [1, -1.25, -1], [1, 1.25, -1], [-1, 1.25, -1], [-1, -1.25, 1], [1, -1.25, 1], [1, 1.25, 1], [-1, 1.25, 1]];
  const pr = pts3.map(([x, y, z]) => {
    const X = x * Math.cos(a) - z * Math.sin(a);
    const Z = x * Math.sin(a) + z * Math.cos(a);
    const Y = y * Math.cos(0.42) - Z * Math.sin(0.42);
    const Z2 = y * Math.sin(0.42) + Z * Math.cos(0.42);
    const f = 5 / (5 + Z2);
    return [cx + X * S * f, cy + Y * S * f, Z2] as [number, number, number];
  });
  const faces: [number[], number][] = [[[0, 1, 2, 3], 0], [[4, 5, 6, 7], 0], [[0, 1, 5, 4], 1], [[2, 3, 7, 6], 2], [[1, 2, 6, 5], 3], [[0, 3, 7, 4], 3]];
  const sorted = faces.map(([f, tone]) => ({f, tone, z: f.reduce((s, i) => s + pr[i][2], 0)})).sort((u, v) => v.z - u.z);
  const tones = [GOLD, GOLDHI, '#8a7442', GOLD2];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  const draw = p(t, start + 0.15, 0.9, io);
  return (
    <>
      <div style={{...card, left: 240, top: 690, width: 600, height: 440}}>
        <div style={{position: 'absolute', left: 26, top: 22, ...mono(17)}}>VIEWPORT · 3D</div>
        <div style={{position: 'absolute', right: 26, top: 22, ...mono(17, fill > 0.5 ? GOLD : MUTED)}}>{fill > 0.5 ? 'RENDERED' : 'WIREFRAME'}</div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, borderRadius: '0 0 30px 30px', backgroundImage: 'linear-gradient(rgba(227,195,124,0.16) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(227,195,124,0.16) 1.5px, transparent 1.5px)', backgroundSize: '50px 30px', WebkitMaskImage: 'linear-gradient(180deg, transparent, #000)', maskImage: 'linear-gradient(180deg, transparent, #000)'}} />
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {sorted.map(({f, tone}, i) => (
          <polygon key={i} points={f.map((j) => `${pr[j][0]},${pr[j][1]}`).join(' ')} fill={tones[tone]} opacity={fill * 0.95} />
        ))}
        {edges.map(([u, v], i) => (
          <line key={i} x1={pr[u][0]} y1={pr[u][1]} x2={pr[u][0] + (pr[v][0] - pr[u][0]) * clamp01(draw * 12 - i)} y2={pr[u][1] + (pr[v][1] - pr[u][1]) * clamp01(draw * 12 - i)} stroke={fill > 0.5 ? INK : GOLDHI} strokeOpacity={fill > 0.5 ? 0.22 : 1} strokeWidth={3} strokeLinecap="round" />
        ))}
        {pr.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={6 * (1 - fill)} fill={WHITE} opacity={clamp01(draw * 12 - i)} />
        ))}
      </svg>
      {['تصوير', 'استوديو'].map((s, i) => {
        const k = p(t, cue(1 + i), 0.3, io);
        return (
          <div key={s} style={{position: 'absolute', left: i ? 250 : 600, top: 1160, width: 230, height: 64, borderRadius: 32, border: '2px solid rgba(255,255,255,0.35)', ...ar(34, 700, k > 0.5 ? MUTED : WHITE), textAlign: 'center', lineHeight: '60px', opacity: p(t, start + 0.4 + i * 0.1, 0.3)}}>
            {s}
            <div style={{position: 'absolute', left: 24, top: 29, width: 182 * k, height: 5, borderRadius: 3, background: GOLD, boxShadow: '0 0 14px rgba(227,195,124,0.7)'}} />
          </div>
        );
      })}
    </>
  );
};

// 3. A feed races upward; on cue 0 it brakes with a bounce on one card, which grows and lights.
const Brake: React.FC<VisProps> = ({t, start, cue}) => {
  const c = cue(0);
  const H = 150;
  const fast = (Math.min(t, c) - start) * 1500;
  const d = Math.max(0, t - c);
  const settle = 210 * (1 - Math.exp(-d * 9) * Math.cos(d * 16));
  const off = fast + settle;
  const stop = p(t, c + 0.1, 0.4, back);
  const blur = t < c ? 7 : 7 * Math.exp(-d * 10);
  return (
    <>
      <div style={{position: 'absolute', left: 250, top: 690, width: 580, height: 560, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 18%, #000 82%, transparent 100%)', maskImage: 'linear-gradient(180deg, transparent 0%, #000 18%, #000 82%, transparent 100%)', filter: `blur(${blur}px)`}}>
        {Array.from({length: 9}, (_, i) => {
          const total = 9 * H;
          const y = ((i * H - off) % total + total) % total - H;
          return (
            <div key={i} style={{position: 'absolute', left: 40, top: y + 10, width: 500, height: H - 20, borderRadius: 22, background: 'rgba(255,255,255,0.05)', border: '1.5px solid rgba(255,255,255,0.12)'}}>
              <div style={{position: 'absolute', left: 20, top: 22, width: 86, height: 86, borderRadius: 16, background: 'rgba(255,255,255,0.1)'}} />
              <div style={{position: 'absolute', left: 130, top: 34, width: 240 + 90 * random(`b${i}`), height: 18, borderRadius: 9, background: 'rgba(255,255,255,0.16)'}} />
              <div style={{position: 'absolute', left: 130, top: 72, width: 150, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.09)'}} />
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 250 + 40 - 30 * stop, top: 900 - 40 * stop, width: 500 + 60 * stop, height: 130 + 80 * stop, borderRadius: 26, background: `linear-gradient(135deg, ${GOLDHI}, ${GOLD2})`, boxShadow: '0 0 80px rgba(227,195,124,0.6)', opacity: clamp01(stop * 1.6), transform: `scale(${0.9 + 0.1 * stop})`}}>
        <svg width={90} height={90} style={{position: 'absolute', left: 28, top: 18 + 40 * stop}}>
          <circle cx={45} cy={45} r={40} fill={INK} />
          <path d="M36 27 L64 45 L36 63 Z" fill={GOLDHI} />
        </svg>
        <div style={{position: 'absolute', right: 30, top: 34 + 40 * stop, ...mono(26, INK), fontWeight: 700}}>CGI · MOTION</div>
        <div style={{position: 'absolute', right: 30, top: 80 + 40 * stop, width: 250, height: 14, borderRadius: 7, background: 'rgba(20,18,16,0.35)'}} />
      </div>
      {t > c ? [0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 150, top: 890 + i * 200 + (i ? 30 : -30) * clamp01(d * 3), width: 780, height: 4, borderRadius: 2, background: GOLD, opacity: Math.max(0, 0.9 - d * 2.2)}} />) : null}
    </>
  );
};

// 4. A quote sheet: three dials turn to three different settings (cue 0), then a "made for you" stamp presses on (cue 1). No price is shown.
const Quote: React.FC<VisProps> = ({t, start, cue}) => {
  const c = cue(0);
  const targets = [0.78, 0.32, 0.6];
  return (
    <>
      <div style={{...card, left: 230, top: 690, width: 620, height: 520}}>
        <div style={{position: 'absolute', left: 30, top: 28, ...mono(18)}}>QUOTE</div>
        <div style={{position: 'absolute', right: 30, top: 16, ...ar(36, 700, WHITE)}}>عرض سعر</div>
        <div style={{position: 'absolute', left: 24, right: 24, top: 84, height: 1.5, background: 'rgba(255,255,255,0.1)'}} />
        {targets.map((tg, i) => {
          const k = p(t, c - 0.5 + i * 0.22, 0.7, back) * tg;
          const ang = -130 + 260 * k;
          const cx = 110 + i * 200;
          return (
            <svg key={i} width={170} height={200} style={{position: 'absolute', left: cx - 85, top: 120, opacity: p(t, start + 0.1 + i * 0.1, 0.3)}}>
              <circle cx={85} cy={90} r={66} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={8} strokeDasharray={`${2 * Math.PI * 66 * 0.722} 1000`} transform="rotate(140 85 90)" strokeLinecap="round" />
              <circle cx={85} cy={90} r={66} fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray={`${2 * Math.PI * 66 * 0.722 * k} 1000`} transform="rotate(140 85 90)" strokeLinecap="round" />
              <circle cx={85} cy={90} r={44} fill="#1b1814" stroke="rgba(255,255,255,0.2)" strokeWidth={2} />
              <line x1={85} y1={90} x2={85 + 34 * Math.sin((ang * Math.PI) / 180)} y2={90 - 34 * Math.cos((ang * Math.PI) / 180)} stroke={GOLDHI} strokeWidth={6} strokeLinecap="round" />
              <rect x={45} y={176} width={80} height={10} rx={5} fill="rgba(255,255,255,0.14)" />
            </svg>
          );
        })}
        <div style={{position: 'absolute', left: 30, right: 30, top: 350, height: 1.5, background: 'rgba(255,255,255,0.1)'}} />
        {[0, 1].map((i) => (
          <div key={i} style={{position: 'absolute', right: 30, top: 380 + i * 44, width: (i ? 240 : 380) * p(t, c + 0.2 + i * 0.15, 0.4), height: 18, borderRadius: 9, background: i ? 'rgba(255,255,255,0.1)' : `linear-gradient(90deg, ${GOLD2}, ${GOLDHI})`}} />
        ))}
      </div>
      <div style={{position: 'absolute', left: 150, top: 1120, padding: '6px 30px', borderRadius: 16, border: `4px solid ${GOLD}`, ...ar(44, 800, GOLD), background: 'rgba(12,11,10,0.8)', transform: `rotate(-8deg) scale(${1 + 1.4 * (1 - p(t, cue(1), 0.22, Easing.in(Easing.cubic)))})`, opacity: p(t, cue(1), 0.15), boxShadow: '0 0 40px rgba(227,195,124,0.4)'}}>مخصص</div>
    </>
  );
};

// 5. A message thread: on cue 0 a photo message unfolds open from a thin line; on cue 1 a link message unfolds under it.
const Thread: React.FC<VisProps> = ({t, start, cue}) => {
  const a = p(t, cue(0), 0.45, back);
  const b = p(t, cue(1), 0.45, back);
  return (
    <div style={{...card, left: 230, top: 690, width: 620, height: 540}}>
      <div style={{position: 'absolute', left: 30, top: 26, ...mono(18)}}>DIRECT</div>
      <div style={{position: 'absolute', right: 30, top: 16, ...ar(34, 700, MUTED)}}>الخاص</div>
      <div style={{position: 'absolute', left: 24, right: 24, top: 80, height: 1.5, background: 'rgba(255,255,255,0.1)'}} />
      <div style={{position: 'absolute', right: 34, top: 108, width: 300, height: 250, transformOrigin: 'top right', transform: `scaleY(${Math.max(0.02, a)}) scaleX(${0.4 + 0.6 * clamp01(a)})`, opacity: clamp01(a * 3), borderRadius: 26, background: `linear-gradient(160deg, ${GOLDHI}, ${GOLD2})`, boxShadow: '0 0 50px rgba(227,195,124,0.4)'}}>
        <div style={{position: 'absolute', left: 14, right: 14, top: 14, bottom: 60, borderRadius: 16, background: 'rgba(20,18,16,0.88)'}} />
        <div style={{position: 'absolute', left: 105, top: 30}}>
          <Jar w={90} />
        </div>
        <div style={{position: 'absolute', right: 20, bottom: 12, ...ar(28, 800, INK)}}>صورة المنتج</div>
      </div>
      <div style={{position: 'absolute', right: 34, top: 384, width: 420, height: 100, transformOrigin: 'top right', transform: `scaleY(${Math.max(0.02, b)}) scaleX(${0.4 + 0.6 * clamp01(b)})`, opacity: clamp01(b * 3), borderRadius: 26, background: '#221f1a', border: `2px solid ${GOLD}`}}>
        <svg width={50} height={50} style={{position: 'absolute', left: 24, top: 25}}>
          <path d="M20 30 L30 20 M14 26 a8 8 0 0 1 0 -11 l6 -6 a8 8 0 0 1 11 11 M36 24 a8 8 0 0 1 0 11 l-6 6 a8 8 0 0 1 -11 -11" fill="none" stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
        </svg>
        <div style={{position: 'absolute', right: 26, top: 24, ...ar(36, 700, WHITE)}}>رابط حسابك</div>
      </div>
      <div style={{position: 'absolute', left: 34, bottom: 26, display: 'flex', gap: 8, opacity: b > 0.9 ? 0 : 0.8}}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{width: 12, height: 12, borderRadius: 6, background: MUTED, transform: `translateY(${-6 * Math.max(0, Math.sin(t * 9 - i * 0.9))}px)`}} />
        ))}
      </div>
    </div>
  );
};

// 6. Three cards sit as one deck, fan out, and each flips over on its cue to show a goal.
const GOALS = ['إطلاق', 'عرض', 'إعلان دايم'];
const Fan: React.FC<VisProps> = ({t, start, cue}) => {
  const fan = p(t, start + 0.25, 0.6, back);
  return (
    <>
      {GOALS.map((s, i) => {
        const pos = [1, 0, -1][i];
        const flip = p(t, cue(i), 0.45, io);
        const ang = flip * 180;
        const front = ang > 90;
        return (
          <div key={i} style={{position: 'absolute', left: 540 - 130 + pos * 270 * fan, top: 760 + Math.abs(pos) * 36 * fan, width: 260, height: 380, transform: `perspective(1200px) rotate(${pos * 7 * fan}deg) rotateY(${ang}deg) translateY(${-18 * Math.sin(flip * Math.PI)}px)`, borderRadius: 28, background: front ? `linear-gradient(160deg, ${GOLDHI}, ${GOLD2})` : '#1d1a16', border: `2px solid ${front ? GOLDHI : 'rgba(227,195,124,0.45)'}`, boxShadow: front ? '0 0 60px rgba(227,195,124,0.45)' : '0 24px 50px rgba(0,0,0,0.6)', zIndex: 3 - Math.abs(pos)}}>
            {front ? (
              <div style={{position: 'absolute', inset: 0, transform: 'rotateY(180deg)'}}>
                <div style={{position: 'absolute', left: 22, top: 20, ...mono(20, INK)}}>0{i + 1}</div>
                <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', ...ar(s.length > 6 ? 46 : 62, 800, INK)}}>{s}</div>
                <div style={{position: 'absolute', left: 60, right: 60, bottom: 40, height: 6, borderRadius: 3, background: 'rgba(20,18,16,0.3)'}} />
              </div>
            ) : (
              <>
                <div style={{position: 'absolute', inset: 18, borderRadius: 18, border: '1.5px dashed rgba(227,195,124,0.4)'}} />
                <div style={{position: 'absolute', left: 0, right: 0, top: 138, textAlign: 'center', ...ar(84, 800, GOLD2)}}>؟</div>
              </>
            )}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1190, textAlign: 'center', ...mono(18), opacity: fan}}>PICK · <span style={{color: GOLD2}}>ONE GOAL</span></div>
    </>
  );
};

// 7. A gauge fills while a sheet slides out of a slot line by line; when it is full (cue 0) the sheet gets its gold edge.
const Slot: React.FC<VisProps> = ({t, start, cue}) => {
  const done = cue(0);
  const k = p(t, start + 0.2, Math.max(0.6, done - start - 0.2), io);
  const lit = p(t, done, 0.35);
  const R = 74;
  return (
    <>
      <div style={{position: 'absolute', left: 250, top: 760, width: 580, height: 26, borderRadius: 13, background: '#050505', border: '2px solid rgba(255,255,255,0.22)', boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.9)', zIndex: 2}} />
      <div style={{position: 'absolute', left: 290, top: 773, width: 500, height: 470, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: -440 + 440 * k, width: 500, height: 440, borderRadius: '0 0 24px 24px', background: '#1f1c17', border: `2px solid ${lit > 0.5 ? GOLD : 'rgba(255,255,255,0.16)'}`, boxShadow: `0 0 ${60 * lit}px rgba(227,195,124,${0.45 * lit})`}}>
          <div style={{position: 'absolute', right: 28, top: 30, ...ar(34, 700, WHITE)}}>عرض سعر</div>
          <div style={{position: 'absolute', left: 28, top: 40, ...mono(16, GOLD2)}}>YOUR PROJECT</div>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{position: 'absolute', right: 28, top: 110 + i * 54, width: [420, 340, 390, 260, 180][i], height: 18, borderRadius: 9, background: i === 4 ? `linear-gradient(90deg, ${GOLD2}, ${GOLDHI})` : 'rgba(255,255,255,0.13)'}} />
          ))}
          <div style={{position: 'absolute', left: 28, bottom: 26, width: 150, height: 54, borderRadius: 27, background: GOLD, ...ar(28, 800, INK), textAlign: 'center', lineHeight: '54px', opacity: lit, transform: `scale(${0.7 + 0.3 * lit})`}}>جاهز</div>
        </div>
      </div>
      <svg width={200} height={200} style={{position: 'absolute', left: 60, top: 880}}>
        <circle cx={100} cy={100} r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={12} />
        <circle cx={100} cy={100} r={R} fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * R * k} 1000`} transform="rotate(-90 100 100)" />
        <circle cx={100 + R * Math.cos(-Math.PI / 2 + 2 * Math.PI * k)} cy={100 + R * Math.sin(-Math.PI / 2 + 2 * Math.PI * k)} r={10} fill={GOLDHI} />
        <path d="M76 100 L94 118 L128 82" fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={lit} />
      </svg>
    </>
  );
};

// 8. A message bar: the word is typed letter by letter from cue 0, the send button is pressed, and the message flies up as a bubble.
const Send: React.FC<VisProps> = ({t, start, cue}) => {
  const c = cue(0);
  const word = 'سعر';
  const n = Math.max(0, Math.min(word.length, Math.floor((t - c) / 0.13) + 1));
  const sendT = c + 0.75;
  const press = t > sendT ? Math.exp(-(t - sendT) * 10) : 0;
  const fly = p(t, sendT + 0.05, 0.5, ease);
  const ripple = (Math.max(0, t - sendT - 0.5) * 0.8) % 1;
  return (
    <>
      {fly > 0 ? (
        <>
          {t > sendT + 0.5 ? <div style={{position: 'absolute', left: 540 - 170 - 90 * ripple, top: 860 - 90 - 60 * ripple, width: 340 + 180 * ripple, height: 180 + 120 * ripple, borderRadius: 120, border: `3px solid ${GOLD}`, opacity: (1 - ripple) * 0.6}} /> : null}
          <div style={{position: 'absolute', left: 540 - 170, top: 1090 - 320 * fly, width: 340, height: 180, borderRadius: '44px 44px 12px 44px', background: `linear-gradient(160deg, ${GOLDHI}, ${GOLD})`, boxShadow: '0 0 80px rgba(227,195,124,0.6)', ...ar(110, 800, INK), textAlign: 'center', lineHeight: '176px', transform: `scale(${0.5 + 0.5 * fly})`, opacity: clamp01(fly * 3)}}>{word}</div>
        </>
      ) : null}
      <div style={{...card, left: 170, top: 1090, width: 740, height: 120, borderRadius: 60, borderColor: 'rgba(227,195,124,0.45)'}}>
        <div style={{position: 'absolute', right: 150, top: 22, ...ar(60, 800, WHITE), opacity: 1 - clamp01(fly * 4)}}>{t >= c ? word.slice(0, n) : ''}</div>
        {Math.sin(t * 10) > 0 && fly === 0 ? <div style={{position: 'absolute', right: 140 + (t >= c ? n * 38 : 0) + (n ? 14 : 0), top: 28, width: 5, height: 64, borderRadius: 3, background: GOLD}} /> : null}
        <div style={{position: 'absolute', right: 150, top: 34, ...ar(38, 500, MUTED), opacity: t < c ? 0.7 : 0}}>اكتب رسالة…</div>
        <div style={{position: 'absolute', left: 14, top: 14, width: 92, height: 92, borderRadius: 46, background: `linear-gradient(160deg, ${GOLDHI}, ${GOLD})`, transform: `scale(${1 - 0.18 * press})`, boxShadow: `0 0 ${30 + 60 * press}px rgba(227,195,124,0.6)`}}>
          <svg width={92} height={92}>
            <path d="M62 46 L32 30 L40 46 L32 62 Z" fill={INK} />
          </svg>
        </div>
      </div>
    </>
  );
};

export const ICONS: Record<string, React.FC<VisProps>> = {film: Film, wire: Wire, brake: Brake, quote: Quote, thread: Thread, fan: Fan, slot: Slot, send: Send};

import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import type {ReelData, Word, Head as HeadT, HeadLine} from './types';
import {GOLD, GOLD2, WHITE, MUTED, MONO, AR, cl, p} from './ui';
import {ICONS} from './icons';

// Render Lab reel engine, look v2: one dark stage for the whole reel (warm glow, dot grid, corner marks),
// a mono label, a white headline with accent words that arrives line by line out of blur with the voice,
// and one interface-like visual per scene that arrives and leaves through blur.
const Stage: React.FC<{t: number; children: React.ReactNode}> = ({t, children}) => (
  <AbsoluteFill style={{background: '#0c0b0a', overflow: 'hidden'}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 38% at ${50 + 3 * Math.sin(t * 0.5)}% ${50 + 1.5 * Math.cos(t * 0.37)}%, rgba(201,154,74,0.42) 0%, rgba(120,84,36,0.20) 45%, rgba(0,0,0,0) 75%)`}} />
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.085) 1.6px, transparent 1.7px)', backgroundSize: '26px 26px'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.72) 100%)'}} />
    {[70, 1010].map((x) => (
      <svg key={x} width={34} height={34} style={{position: 'absolute', left: x - 17, top: 1330}}>
        <path d="M17 2 V32 M2 17 H32" stroke="rgba(255,255,255,0.28)" strokeWidth={2} />
      </svg>
    ))}
    {children}
  </AbsoluteFill>
);

const Line: React.FC<{line: HeadLine; words: Word[]; t: number; at: number; out: number}> = ({line, words, t, at, out}) => {
  const a = p(t, at, 0.42);
  const o = p(t, out - 0.28, 0.28, Easing.in(Easing.cubic));
  return (
    <div style={{opacity: a * (1 - o), filter: `blur(${(1 - a) * 22 + o * 22}px)`, transform: `translateY(${(1 - a) * 18}px)`, whiteSpace: 'nowrap'}}>
      {line.w.map((wi, i) => (
        <span key={wi} style={{color: line.gold?.includes(wi) ? GOLD : WHITE}}>
          {i ? ' ' : ''}
          {words[wi].w}
        </span>
      ))}
    </div>
  );
};
// How a visual arrives (k from 1 to 0) and leaves (k from 0 to -1). Set per scene with "enter" and "exit" in scenes.json,
// so that the way scenes change is not the same move every time.
const MOVES: Record<string, (k: number, i: number) => string> = {
  blur: (k) => `scale(${1 - 0.06 * k})`,
  rise: (k) => `translateY(${130 * k}px)`,
  drop: (k) => `translateY(${-130 * k}px) rotate(${-3 * k}deg)`,
  side: (k, i) => `translateX(${(i % 2 ? 1 : -1) * 190 * k}px)`,
  zoom: (k) => `scale(${1 + 0.45 * k})`,
  shrink: (k) => `scale(${1 - 0.3 * Math.abs(k)})`,
  tilt: (k) => `perspective(1400px) rotateX(${38 * k}deg) translateY(${60 * k}px)`,
  swing: (k, i) => `perspective(1400px) rotateY(${(i % 2 ? 1 : -1) * 42 * k}deg)`,
};
const autoSize = (h: HeadT, words: Word[]) => {
  const len = (l?: HeadLine) => (l ? l.w.map((i) => words[i].w).join(' ').length : 0);
  const n = Math.max(len(h.l1), len(h.l2));
  return h.size ?? (n <= 11 ? 108 : n <= 14 ? 98 : n <= 17 ? 88 : n <= 21 ? 76 : 66);
};

export const Reel: React.FC<{words: Word[]; data: ReelData}> = ({words, data}) => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const W = (i: number) => words[i].s;
  const sc = data.scenes.map((s, si) => {
    const start = si === 0 ? -1 : W(s.heads[0].l1.w[0]);
    const next = data.scenes[si + 1];
    const end = next ? W(next.heads[0].l1.w[0]) : data.duration + 2;
    return {...s, start, end};
  });
  const fade = interpolate(t, [data.duration - 0.45, data.duration - 0.05], [1, 0], cl);
  return (
    <AbsoluteFill style={{background: '#0c0b0a'}}>
      <AbsoluteFill style={{opacity: fade}}>
        <Stage t={t}>
          {sc.map((s, si) => {
            if (t < s.start - 0.1 || t > s.end + 0.1) return null;
            const Icon = ICONS[s.icon];
            const vi = p(t, s.start + 0.08, 0.5);
            const vo = p(t, s.end - 0.32, 0.32, Easing.in(Easing.cubic));
            const la = p(t, s.start, 0.4) * (1 - p(t, s.end - 0.28, 0.28));
            const cue = (i: number) => W((s.cue ?? [])[i] ?? s.heads[0].l1.w[0]);
            return (
              <React.Fragment key={si}>
                <AbsoluteFill style={{opacity: vi * (1 - vo), filter: `blur(${(1 - vi) * (s.enter && s.enter !== 'blur' ? 12 : 26) + vo * (s.exit && s.exit !== 'blur' ? 12 : 26)}px)`, transform: `${MOVES[s.enter ?? 'blur'](1 - vi, si)} ${MOVES[s.exit ?? 'blur'](-vo, si)}`}}>
                  <Icon t={t} start={Math.max(0, s.start)} end={s.end} cue={cue} />
                </AbsoluteFill>
                <div style={{position: 'absolute', top: 290, left: 50, right: 50, textAlign: 'center'}}>
                  <div style={{fontFamily: MONO, fontSize: 23, letterSpacing: 7, color: MUTED, opacity: la, marginBottom: 26}}>
                    {s.label[0]} · <span style={{color: GOLD2}}>{s.label[1]}</span>
                  </div>
                  <div style={{position: 'relative', height: 300}}>
                    {s.heads.map((h, hi) => {
                      const a = hi === 0 ? s.start : W(h.l1.w[0]);
                      const b = s.heads[hi + 1] ? W(s.heads[hi + 1].l1.w[0]) : s.end;
                      if (t < a - 0.1 || t > b + 0.1) return null;
                      return (
                        <div key={hi} style={{position: 'absolute', left: 0, right: 0, top: 0, direction: 'rtl', fontFamily: AR, fontWeight: 800, fontSize: autoSize(h, words), lineHeight: 1.24}}>
                          <Line line={h.l1} words={words} t={t} at={a} out={b} />
                          {h.l2 ? <Line line={h.l2} words={words} t={t} at={W(h.l2.w[0])} out={b} /> : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </Stage>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

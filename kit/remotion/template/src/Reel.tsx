import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing, delayRender, continueRender} from 'remotion';
import {dark, cream, sizes, Theme} from './theme';
import type {ReelData, Scene, Word} from './types';
import {ICONS} from './icons';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const out3 = Easing.bezier(0.16, 1, 0.3, 1);

// Scene time range: from its first word to the next scene's first word.
const ranges = (words: Word[], data: ReelData) =>
  data.scenes.map((sc, i) => {
    const start = words[sc.lines[0].w[0]].s;
    const next = data.scenes[i + 1];
    const end = next ? words[next.lines[0].w[0]].s : data.duration + 1;
    return {start, end};
  });

const WordSpan: React.FC<{text: string; at: number; color: string; underline?: string; weight: number}> = ({text, at, color, underline, weight}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const p = interpolate(t, [at - 0.05, at + 0.18], [0, 1], {...clamp, easing: out3});
  const u = interpolate(t, [at + 0.15, at + 0.55], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return (
    <span
      style={{
        display: 'inline-block',
        marginLeft: '0.28em',
        fontWeight: weight,
        color,
        opacity: p,
        translate: `0 ${(1 - p) * 34}px`,
        filter: p < 0.98 ? `blur(${(1 - p) * 9}px)` : 'none',
        paddingBottom: 4,
        backgroundImage: underline ? `linear-gradient(${underline},${underline})` : undefined,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right bottom',
        backgroundSize: `${u * 100}% 7px`,
      }}
    >
      {text}
    </span>
  );
};

const SceneView: React.FC<{scene: Scene; words: Word[]; start: number; end: number}> = ({scene, words, start, end}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  if (t < start || t >= end) return null;
  const th: Theme = scene.theme === 'cream' ? cream : dark;
  const k = (t - start) / (end - start);
  const inn = interpolate(t, [start, start + 0.32], [0, 1], {...clamp, easing: out3});
  const outp = interpolate(t, [end - 0.16, end], [1, 0], clamp);
  const camS = (1 + 0.05 * k) * (1.07 - 0.07 * inn); // slow push-in plus a punch on the cut
  const Icon = ICONS[scene.icon] ?? ICONS.focus;
  const cue = (i: number, fallback: number) => words[scene.cue?.[i] ?? fallback]?.s ?? start;
  return (
    <AbsoluteFill style={{opacity: outp, translate: `0 ${-(1 - outp) * 46 - 10 * k}px`, scale: String(camS), transformOrigin: '540px 760px', filter: outp < 0.98 ? `blur(${(1 - outp) * 8}px)` : 'none'}}>
      <div style={{position: 'absolute', left: 290, top: 250, width: 500, height: 500}}>
        <Icon t={t} start={start} end={end} theme={th} cue={cue} />
      </div>
      <div dir="rtl" lang="ar" style={{position: 'absolute', right: 170, top: 840, width: 760, textAlign: 'right', fontFamily: 'Tajawal, sans-serif'}}>
        {scene.lines.map((ln, i) => (
          <span key={i} style={{display: 'block', lineHeight: 1.22, whiteSpace: 'nowrap', fontSize: sizes[ln.size]}}>
            {ln.w.map((wi) => (
              <WordSpan
                key={wi}
                text={words[wi].w}
                at={words[wi].s}
                weight={ln.size === 'xl' ? 800 : 700}
                color={ln.gold?.includes(wi) ? th.gold : ln.dim?.includes(wi) ? th.dim : th.ink}
                underline={ln.ul?.includes(wi) ? th.gold : undefined}
              />
            ))}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Reel: React.FC<{words: Word[]; data: ReelData}> = ({words, data}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const [handle] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    document.fonts.ready.then(() => continueRender(handle));
  }, [handle]);
  const r = ranges(words, data);
  // Cream wipe: opens on the first cream scene, closes when the next dark scene starts.
  const creamIdx = data.scenes.map((s, i) => (s.theme === 'cream' ? i : -1)).filter((i) => i >= 0);
  let creamW = 0;
  let fromRight = true;
  if (creamIdx.length) {
    const c0 = r[creamIdx[0]].start;
    const c1 = r[creamIdx[creamIdx.length - 1]].end;
    const e = Easing.inOut(Easing.cubic);
    if (t < c1) creamW = interpolate(t, [c0 - 0.05, c0 + 0.33], [0, 1080], {...clamp, easing: e});
    else {
      creamW = interpolate(t, [c1 - 0.05, c1 + 0.33], [1080, 0], {...clamp, easing: e});
      fromRight = false;
    }
  }
  const edge = creamW > 2 && creamW < 1078 ? `8px solid ${dark.gold}` : 'none';
  const endFade = interpolate(t, [data.duration - 0.5, data.duration - 0.1], [1, 0], clamp);
  return (
    <AbsoluteFill style={{background: dark.bg}}>
      <div style={{position: 'absolute', top: 0, height: 1920, width: creamW, background: cream.bg, boxSizing: 'border-box', ...(fromRight ? {right: 0, borderLeft: edge} : {left: 0, borderRight: edge})}} />
      <AbsoluteFill style={{opacity: endFade}}>
        {data.scenes.map((sc, i) => (
          <SceneView key={i} scene={sc} words={words} start={r[i].start} end={r[i].end} />
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

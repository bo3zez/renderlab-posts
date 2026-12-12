import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing, delayRender, continueRender} from 'remotion';
import {dark, cream, goldT, sizes, Theme} from './theme';
import type {ReelData, Scene, Word, Cut, Look} from './types';
import {ICONS} from './icons';
import {Defs, clamp, out3, back, rnd} from './fx';

// Scene time range: from its first word to the next scene's first word.
const ranges = (words: Word[], data: ReelData) =>
  data.scenes.map((sc, i) => {
    const start = words[sc.lines[0].w[0]].s;
    const next = data.scenes[i + 1];
    const end = next ? words[next.lines[0].w[0]].s : data.duration + 1;
    return {start, end};
  });

// A word slams in: big, tilted and blurred, then settles. `hl` words sit on a highlight block.
const WordSpan: React.FC<{text: string; at: number; t: number; th: Theme; gold: boolean; dim: boolean; hl: boolean; big: boolean; mode: NonNullable<Look['text']>; mark: 'block' | 'under'}> = ({text, at, t, th, gold, dim, hl, big, mode, mark}) => {
  const k = interpolate(t, [at - 0.04, at + 0.3], [0, 1], {...clamp, easing: back});
  const o = interpolate(t, [at - 0.04, at + 0.1], [0, 1], clamp);
  const s0 = big ? 1.9 : 1.45;
  const u = interpolate(t, [at - 0.06, at + 0.24], [0, 1], {...clamp, easing: out3});
  const block = hl && mark === 'block';
  const color = block ? th.bg : gold ? th.gold : dim ? th.dim : th.ink;
  const e = interpolate(t, [at - 0.04, at + 0.36], [0, 1], {...clamp, easing: out3});
  // How the word arrives. slam: big and tilted. rise: up from below. flip: swings up on its base. slide: shoots in from the side.
  const transform =
    mode === 'rise'
      ? `translateY(${(1 - e) * 90}px) scaleY(${1 + (1 - e) * 0.5})`
      : mode === 'flip'
        ? `perspective(700px) rotateX(${(1 - k) * -86}deg)`
        : mode === 'slide'
          ? `translateX(${(1 - e) * 150}px) skewX(${(1 - e) * -16}deg)`
          : `translateY(${(1 - k) * 46}px) scale(${s0 + (1 - s0) * k}) rotate(${(1 - k) * (big ? -5 : -2)}deg)`;
  return (
    <span
      style={{
        display: 'inline-block',
        position: 'relative',
        isolation: 'isolate',
        margin: '0 0.13em',
        padding: block ? '0 0.16em' : 0,
        fontWeight: big ? 800 : 700,
        color,
        opacity: o,
        transform,
        transformOrigin: mode === 'flip' ? '50% 100%' : '50% 50%',
        filter: o < 0.99 ? `blur(${(1 - o) * 10}px)` : 'none',
        textShadow: gold && !block ? `0 0 36px ${th.glow}` : 'none',
      }}
    >
      {block ? <span style={{position: 'absolute', inset: '0.1em -0.02em 0.02em', background: th.hl, borderRadius: 18, transform: `scaleX(${u}) rotate(-1.2deg)`, transformOrigin: 'right center', zIndex: -1, boxShadow: `0 14px 44px ${th.glow}`}} /> : null}
      {hl && !block ? <span style={{position: 'absolute', left: '-0.03em', right: '-0.03em', bottom: '0.02em', height: '0.1em', background: th.gold, borderRadius: 99, transform: `scaleX(${u})`, transformOrigin: 'right center', zIndex: -1}} /> : null}
      {text}
    </span>
  );
};

const SceneView: React.FC<{scene: Scene; words: Word[]; start: number; end: number; t: number; first: boolean; inMode: Cut; outMode: Cut; textMode: NonNullable<Look['text']>; textTop: boolean; mark: 'block' | 'under'}> = ({scene, words, start, end, t, first, inMode, outMode, textMode, textTop, mark}) => {
  if (t < start - 0.02 || t >= end) return null;
  const th: Theme = scene.theme === 'cream' ? cream : scene.theme === 'gold' ? goldT : dark;
  const a = first ? 1 : interpolate(t, [start, start + 0.45], [0, 1], {...clamp, easing: out3});
  const b = interpolate(t, [end - 0.2, end], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const k = (t - start) / (end - start);
  // How the scene arrives (the way the one before it left) and how it leaves.
  let tr = inMode === 'up' ? `translateY(${(1 - a) * 700}px) ` : inMode === 'side' ? `translateX(${(1 - a) * -800}px) ` : inMode === 'spin' ? `rotate(${(1 - a) * -10}deg) scale(${1.25 - 0.25 * a}) ` : `scale(${0.84 + 0.16 * a}) `;
  let op = Math.min(1, a * 3);
  let blur = 0;
  if (outMode === 'up') {
    tr += `translateY(${-b * 1100}px)`;
    blur = b * 10;
    op *= 1 - b * 0.6;
  } else if (outMode === 'side') {
    tr += `translateX(${b * 1200}px)`;
    blur = b * 10;
    op *= 1 - b * 0.6;
  } else if (outMode === 'spin') {
    tr += `rotate(${b * 14}deg) scale(${1 - 0.45 * b})`;
    blur = b * 8;
    op *= 1 - b;
  } else {
    tr += `scale(${1 + 0.35 * b})`;
    blur = b * 18;
    op *= 1 - b;
  }
  const Icon = ICONS[scene.icon] ?? ICONS.timer;
  const cue = (i: number, fallback: number) => words[scene.cue?.[i] ?? fallback]?.s ?? start;
  return (
    <AbsoluteFill style={{opacity: op, transform: tr, transformOrigin: scene.full ? '540px 960px' : '540px 800px', filter: blur > 0.2 ? `blur(${blur}px)` : 'none'}}>
      <div style={scene.full ? {position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${1 + 0.03 * k})`} : {position: 'absolute', left: 0, top: textTop ? 700 : 250, width: 1080, height: 800, transform: `scale(${1.06 * (1 + 0.045 * k)})`}}>
        <Icon t={t} start={start} end={end} theme={th} cue={cue} />
      </div>
      <div dir="rtl" lang="ar" style={{position: 'absolute', left: 110, top: scene.textY ?? (textTop ? 250 : 1095), width: 820, textAlign: 'center', fontFamily: 'Tajawal, sans-serif'}}>
        {scene.lines.map((ln, i) => (
          <span key={i} style={{display: 'block', lineHeight: ln.size === 'xxl' ? 1.14 : 1.22, whiteSpace: 'nowrap', fontSize: sizes[ln.size]}}>
            {ln.w.map((wi) => (
              <WordSpan key={wi} text={words[wi].w} at={words[wi].s} t={t} th={th} mode={scene.text ?? textMode} mark={mark} big={ln.size === 'xl' || ln.size === 'xxl'} gold={!!ln.gold?.includes(wi)} dim={!!ln.dim?.includes(wi)} hl={!!ln.ul?.includes(wi)} />
            ))}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Living background: drifting light, a dot grid and floating dust.
const Decor: React.FC<{t: number; th: Theme}> = ({t, th}) => (
  <AbsoluteFill>
    <div style={{position: 'absolute', width: 1100, height: 1100, left: -260 + 90 * Math.sin(t * 0.5), top: -180 + 70 * Math.cos(t * 0.4), background: `radial-gradient(circle, ${th.blob}, transparent 62%)`}} />
    <div style={{position: 'absolute', width: 1000, height: 1000, left: 380 + 80 * Math.cos(t * 0.45), top: 1050 + 60 * Math.sin(t * 0.6), background: `radial-gradient(circle, ${th.blob}, transparent 62%)`}} />
    <AbsoluteFill style={{backgroundImage: `radial-gradient(circle, ${th.dot} 2px, transparent 3px)`, backgroundSize: '56px 56px', backgroundPosition: `${t * 10}px ${-t * 16}px`, opacity: 0.22, WebkitMaskImage: 'radial-gradient(circle at 50% 34%, #000 18%, transparent 72%)', maskImage: 'radial-gradient(circle at 50% 34%, #000 18%, transparent 72%)'}} />
    {Array.from({length: 18}, (_, i) => {
      const sp = 22 + 40 * rnd(i, 'ds');
      const y = 1920 - ((t * sp + 1920 * rnd(i, 'dy')) % 2000);
      const x = 1080 * rnd(i, 'dx') + 24 * Math.sin(t * 0.8 + i);
      const r = 3 + 5 * rnd(i, 'dr');
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: r * 2, height: r * 2, borderRadius: '50%', background: th.gold, opacity: 0.18 + 0.3 * rnd(i, 'do')}} />;
    })}
  </AbsoluteFill>
);

const IRIS = {x: 540, y: 650, max: 2300};
const IrisRing: React.FC<{R: number}> = ({R}) =>
  R > 4 && R < IRIS.max - 60 ? (
    <div style={{position: 'absolute', left: IRIS.x - R, top: IRIS.y - R, width: R * 2, height: R * 2, borderRadius: '50%', boxSizing: 'border-box', border: '16px solid #c9b47c', boxShadow: '0 0 60px rgba(201,180,124,.8), inset 0 0 60px rgba(201,180,124,.5)', opacity: 1 - R / IRIS.max}} />
  ) : null;

export const Reel: React.FC<{words: Word[]; data: ReelData}> = ({words, data}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const [handle] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    document.fonts.ready.then(() => continueRender(handle));
  }, [handle]);
  const r = ranges(words, data);

  // Cream opens as a gold-edged circle from the centre of the stage and closes the same way.
  const creamIdx = data.scenes.map((s, i) => (s.theme === 'cream' && !s.full ? i : -1)).filter((i) => i >= 0);
  const eo = Easing.out(Easing.cubic);
  let k1 = 0;
  let k2 = 0;
  if (creamIdx.length) {
    const c0 = r[creamIdx[0]].start;
    const c1 = r[creamIdx[creamIdx.length - 1]].end;
    k1 = interpolate(t, [c0 - 0.16, c0 + 0.5], [0, 1], {...clamp, easing: eo});
    k2 = interpolate(t, [c1 - 0.16, c1 + 0.5], [0, 1], {...clamp, easing: eo});
  }
  const look = data.look ?? {};
  const wipe = look.wipe ?? 'circle';
  const cutOf = (sc: Scene): Cut => sc.out ?? look.cut ?? 'zoom';
  const R1 = wipe === 'circle' ? k1 * IRIS.max : 0;
  const R2 = wipe === 'circle' ? k2 * IRIS.max : 0;
  // The colour change between dark and cream: a circle from the stage, a diagonal sweep, or a rise from the bottom.
  const clip = (k: number) => (wipe === 'diagonal' ? `polygon(0px 0px, ${k * 2000}px 0px, ${k * 2000 - 800}px 1920px, 0px 1920px)` : wipe === 'rise' ? `inset(${(1 - k) * 100}% 0 0 0)` : `circle(${k * IRIS.max}px at ${IRIS.x}px ${IRIS.y}px)`);

  // Camera punches on the words listed in each scene's `hit`.
  let sx = 0;
  let sy = 0;
  let punch = 1;
  let flash = 0;
  for (const sc of data.scenes)
    for (const i of sc.hit ?? []) {
      const d = t - words[i].s;
      if (d >= 0 && d < 0.45) {
        const q = (1 - d / 0.45) ** 2;
        sx += 14 * q * Math.sin(d * 75);
        sy += 12 * q * Math.cos(d * 62);
        punch += 0.045 * q;
        flash = Math.max(flash, Math.max(0, 1 - d / 0.28) * 0.2);
      }
    }
  const endFade = interpolate(t, [data.duration - 0.5, data.duration - 0.1], [1, 0], clamp);
  return (
    <AbsoluteFill style={{background: dark.bg, overflow: 'hidden'}}>
      <Defs />
      {look.decor === false ? null : <Decor t={t} th={dark} />}
      {k1 > 0 ? (
        <AbsoluteFill style={{clipPath: clip(k1), background: cream.bg}}>
          <Decor t={t} th={cream} />
        </AbsoluteFill>
      ) : null}
      <IrisRing R={R1} />
      {k2 > 0 ? (
        <AbsoluteFill style={{clipPath: clip(k2), background: dark.bg}}>
          <Decor t={t} th={dark} />
        </AbsoluteFill>
      ) : null}
      <IrisRing R={R2} />
      <AbsoluteFill style={{opacity: endFade, transform: `translate(${sx}px,${sy}px) scale(${punch})`}}>
        {data.scenes.map((sc, i) => (
          <SceneView key={i} scene={sc} words={words} start={r[i].start} end={r[i].end} t={t} first={i === 0} inMode={i > 0 ? cutOf(data.scenes[i - 1]) : 'zoom'} outMode={cutOf(sc)} textMode={look.text ?? 'slam'} textTop={look.layout === 'text-top'} mark={look.mark ?? 'block'} />
        ))}
      </AbsoluteFill>
      {r.slice(1).map((x, i) => {
        const d = t - x.start + 0.1;
        if (d < 0 || d > 0.42) return null;
        const k = d / 0.42;
        return <div key={i} style={{position: 'absolute', top: -500, left: -800 + 2400 * k, width: 240, height: 3000, transform: 'rotate(18deg)', background: 'linear-gradient(90deg, transparent, rgba(243,227,180,.42), transparent)'}} />;
      })}
      {flash > 0 ? <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 32%, rgba(243,227,180,1), transparent 70%)', opacity: flash}} /> : null}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 58%, rgba(0,0,0,.32) 100%)'}} />
    </AbsoluteFill>
  );
};

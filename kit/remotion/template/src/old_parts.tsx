import React from 'react';

// Phone, Can and Eye were the objects of the reels of 2026-12-11 and 2026-12-12.
// Do not use them in a new reel (see ../../USED.md). They stay here only so those two reels can be rendered again.

// Phone with depth. Children fill the screen (position them absolutely).
export const Phone: React.FC<{w?: number; h?: number; ry?: number; rx?: number; rz?: number; glow?: number; children?: React.ReactNode}> = ({w = 300, h = 600, ry = -14, rx = 6, rz = 0, glow = 0, children}) => (
  <div
    style={{
      width: w,
      height: h,
      position: 'relative',
      transform: `perspective(1500px) rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${rz}deg)`,
      borderRadius: w * 0.17,
      background: 'linear-gradient(150deg,#4a4a4a 0%,#191919 42%,#050505 100%)',
      boxShadow: `${-ry * 0.55}px 8px 0 #2b2b2b, ${-ry * 0.9}px 14px 0 #101010, 0 60px 90px rgba(0,0,0,.5), 0 0 ${70 * glow}px ${22 * glow}px rgba(201,180,124,${0.6 * glow}), inset 0 0 0 3px rgba(236,230,216,.3)`,
    }}
  >
    <div style={{position: 'absolute', inset: w * 0.045, borderRadius: w * 0.13, overflow: 'hidden', background: '#0b0b0b'}}>{children}</div>
    <div style={{position: 'absolute', top: w * 0.075, left: '50%', width: w * 0.3, height: w * 0.065, marginLeft: -w * 0.15, borderRadius: 99, background: '#000'}} />
  </div>
);

// Neutral product: a drink can with a gold band. tone 'dark' for cream scenes, 'light' for dark scenes.
export const Can: React.FC<{h: number; tone?: 'dark' | 'light'; shadow?: boolean}> = ({h, tone = 'dark', shadow = true}) => (
  <svg viewBox="-130 -230 260 460" style={{height: h, width: (h * 260) / 460, overflow: 'visible', display: 'block', filter: shadow ? 'drop-shadow(0 34px 34px rgba(0,0,0,.38))' : 'none'}}>
    <rect x={-104} y={-196} width={208} height={396} rx={34} fill={`url(#${tone === 'dark' ? 'canD' : 'canL'})`} />
    <ellipse cx={0} cy={-194} rx={94} ry={15} fill={tone === 'dark' ? '#575757' : '#fffaf0'} />
    <ellipse cx={0} cy={-196} rx={68} ry={9} fill={tone === 'dark' ? '#242424' : '#cfc6ae'} />
    <rect x={-104} y={-56} width={208} height={158} fill="url(#goldBand)" />
    <rect x={-104} y={-64} width={208} height={8} fill="#000" opacity={0.35} />
    <rect x={-104} y={102} width={208} height={8} fill="#000" opacity={0.35} />
    <circle cx={0} cy={23} r={42} fill="none" stroke="#1b1b1b" strokeWidth={8} />
    <path d="M-20 40 L0 2 L20 40 Z" fill="#1b1b1b" />
    <rect x={-80} y={-190} width={15} height={384} rx={7} fill="#fff" opacity={tone === 'dark' ? 0.17 : 0.55} />
    <rect x={64} y={-190} width={30} height={384} rx={10} fill="#000" opacity={0.16} />
  </svg>
);

// The viewer: a neutral eye. open 0..1, look -1..1.
export const Eye: React.FC<{w: number; open: number; look?: number; id: string; ink: string}> = ({w, open, look = 0, id, ink}) => {
  // Closing brings the upper lid down onto the lower one, so a shut eye is a curved line, not a flat bar.
  const o = Math.max(0, Math.min(1, open));
  const lo = 82 * (0.42 + 0.58 * o);
  const up = lo - 7 + (-82 - lo + 7) * o;
  const d = `M-100 0 Q0 ${up} 100 0 Q0 ${lo} -100 0 Z`;
  return (
    <svg viewBox="-112 -60 224 120" style={{width: w, height: (w * 120) / 224, overflow: 'visible', display: 'block'}}>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <path d={d} fill="#fffdf6" />
      <g clipPath={`url(#${id})`}>
        <circle cx={look * 36} cy={0} r={36} fill="url(#goldG)" />
        <circle cx={look * 36} cy={0} r={16} fill="#141414" />
        <circle cx={look * 36 + 11} cy={-11} r={6} fill="#fff" />
      </g>
      <path d={d} fill="none" stroke={ink} strokeWidth={10} strokeLinejoin="round" />
    </svg>
  );
};


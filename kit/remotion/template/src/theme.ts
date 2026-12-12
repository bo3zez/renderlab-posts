export const dark = {bg: '#181818', ink: '#ece6d8', gold: '#c9b47c', dim: '#77726a', glow: 'rgba(201,180,124,.55)', hl: 'linear-gradient(100deg,#ecd9a4,#b9a572)', dot: 'rgba(236,230,216,.5)', blob: 'rgba(185,165,114,.20)'};
export const cream = {bg: '#ece6d8', ink: '#1b1b1b', gold: '#8f7a3e', dim: '#9a948a', glow: 'rgba(143,122,62,.35)', hl: 'linear-gradient(100deg,#1b1b1b,#3b3424)', dot: 'rgba(27,27,27,.45)', blob: 'rgba(185,165,114,.28)'};
// gold: a full gold scene with dark type (used for hooks).
export const goldT = {bg: '#c9b47c', ink: '#181818', gold: '#181818', dim: 'rgba(24,24,24,.62)', glow: 'rgba(0,0,0,0)', hl: 'linear-gradient(100deg,#181818,#2e2a1e)', dot: 'rgba(24,24,24,.4)', blob: 'rgba(255,255,255,.2)'};
export type Theme = typeof dark;
export const sizes = {m: 84, l: 100, xl: 142, xxl: 176} as const;

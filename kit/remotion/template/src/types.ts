export type Word = {w: string; s: number};
// One headline line: word indexes, and which of them take the accent colour.
export type HeadLine = {w: number[]; gold?: number[]};
// A head is one or two lines shown together. size overrides the automatic font size (px).
export type Head = {l1: HeadLine; l2?: HeadLine; size?: number};
// A scene = one visual (icon) + a small mono label + one or more heads that replace each other while the visual stays.
export type Scene = {icon: string; label: [string, string]; cue?: number[]; heads: Head[]};
export type ReelData = {duration: number; audio_end: number; scenes: Scene[]};
export type VisProps = {t: number; start: number; end: number; cue: (i: number) => number};

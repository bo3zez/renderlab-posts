export type Word = {w: string; s: number};
export type Line = {w: number[]; size: 'm' | 'l' | 'xl'; gold?: number[]; dim?: number[]; ul?: number[]};
// hit: word indexes that punch the camera. out: how the scene leaves ('zoom' default, 'up' = swiped away).
export type Scene = {icon: string; theme: 'dark' | 'cream'; cue?: number[]; hit?: number[]; out?: 'zoom' | 'up'; lines: Line[]};
export type ReelData = {duration: number; audio_end: number; no_logo?: boolean; scenes: Scene[]};

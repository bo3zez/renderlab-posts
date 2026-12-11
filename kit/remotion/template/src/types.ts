export type Word = {w: string; s: number};
export type Line = {w: number[]; size: 'm' | 'l' | 'xl'; gold?: number[]; dim?: number[]; ul?: number[]};
export type Scene = {icon: string; theme: 'dark' | 'cream'; cue?: number[]; lines: Line[]};
export type ReelData = {duration: number; audio_end: number; no_logo?: boolean; scenes: Scene[]};

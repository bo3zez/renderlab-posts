export type Word = {w: string; s: number};
export type Line = {w: number[]; size: 'm' | 'l' | 'xl'; gold?: number[]; dim?: number[]; ul?: number[]};
// hit: word indexes that punch the camera. out: how the scene leaves ('zoom' default, 'up' = swiped away).
export type Cut = 'zoom' | 'up' | 'side' | 'spin';
export type Scene = {icon: string; theme: 'dark' | 'cream'; cue?: number[]; hit?: number[]; out?: Cut; lines: Line[]};
// look: the motion language of this reel. Pick a different combination for every reel.
export type Look = {text?: 'slam' | 'rise' | 'flip' | 'slide'; cut?: Cut; wipe?: 'circle' | 'diagonal' | 'rise'; layout?: 'visual-top' | 'text-top'};
export type ReelData = {duration: number; audio_end: number; no_logo?: boolean; look?: Look; scenes: Scene[]};

export type Word = {w: string; s: number};
export type Line = {w: number[]; size: 'm' | 'l' | 'xl' | 'xxl'; gold?: number[]; dim?: number[]; ul?: number[]};
// hit: word indexes that punch the camera. out: how the scene leaves ('zoom' default, 'up' = swiped away).
export type Cut = 'zoom' | 'up' | 'side' | 'spin';
// full: the visual gets the whole 1080x1920 frame and paints its own background. textY: top of the text block in px. text: this scene's own word entrance.
export type Scene = {icon: string; theme: 'dark' | 'cream' | 'gold'; cue?: number[]; hit?: number[]; out?: Cut; full?: boolean; textY?: number; text?: 'slam' | 'rise' | 'flip' | 'slide'; lines: Line[]};
// look: the motion language of this reel. Pick a different combination for every reel.
export type Look = {text?: 'slam' | 'rise' | 'flip' | 'slide'; cut?: Cut; wipe?: 'circle' | 'diagonal' | 'rise'; layout?: 'visual-top' | 'text-top'; mark?: 'block' | 'under'; decor?: boolean};
export type ReelData = {duration: number; audio_end: number; no_logo?: boolean; look?: Look; scenes: Scene[]};

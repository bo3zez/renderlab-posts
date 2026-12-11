import React from 'react';
import {registerRoot, Composition} from 'remotion';
import '@fontsource/tajawal/arabic-500.css';
import '@fontsource/tajawal/arabic-700.css';
import '@fontsource/tajawal/arabic-800.css';
import {Reel} from './Reel';
import words from './words.json';
import data from './scenes.json';
import type {ReelData, Word} from './types';

const FPS = 30;
const Root: React.FC = () => (
  <Composition
    id="Reel"
    component={Reel}
    fps={FPS}
    width={1080}
    height={1920}
    durationInFrames={Math.round((data as ReelData).duration * FPS)}
    defaultProps={{words: words as Word[], data: data as ReelData}}
  />
);
registerRoot(Root);

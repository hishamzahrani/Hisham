import React from 'react';
import { Composition } from 'remotion';
import { Main, TOTAL } from './Main';
import { EpisodeTitle, EPISODE_TITLE_DURATION } from './EpisodeTitle';
import { Outro, OUTRO_DURATION } from './Outro';
import { useFonts } from './look';
const T = () => { useFonts(); return <EpisodeTitle />; };
const O = () => { useFonts(); return <Outro />; };
export const Root: React.FC = () => (
  <>
    <Composition id="Ep26" component={Main} durationInFrames={TOTAL} fps={24} width={1920} height={1080} defaultProps={{ sfx: true }} />
    <Composition id="Title" component={T} durationInFrames={EPISODE_TITLE_DURATION} fps={24} width={1920} height={1080} />
    <Composition id="Outro" component={O} durationInFrames={OUTRO_DURATION} fps={24} width={1920} height={1080} />
  </>
);

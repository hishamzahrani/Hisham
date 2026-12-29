import React from 'react';
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, Audio } from 'remotion';
import { useFonts } from './look';
import { EpisodeTitle } from './EpisodeTitle';
import { RootRail } from './RootRail';
import { Outro } from './Outro';
import { sfxFor } from './sfx';
import { CUT, EPISODES, timeline } from './episodes';

const Body: React.FC<{ ep: number }> = ({ ep }) => {
  const e = EPISODES[ep];
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <OffthreadVideo src={staticFile(e.video)} startFrom={CUT} />
      <RootRail srcFrame={f + CUT} roots={e.roots} cards={e.cards} srcFrames={e.srcFrames} />
    </AbsoluteFill>
  );
};

export const Main: React.FC<{ ep: number; sfx?: boolean }> = ({ ep, sfx = true }) => {
  useFonts();
  const e = EPISODES[ep];
  const { shots } = timeline(e);
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Sequence from={shots.seriesIntro.from} durationInFrames={shots.seriesIntro.duration}>
        <OffthreadVideo src={staticFile(e.video)} />
      </Sequence>
      <Sequence from={shots.title.from} durationInFrames={shots.title.duration}>
        <EpisodeTitle ep={e.ep} roots={e.roots} duration={shots.title.duration} />
      </Sequence>
      <Sequence from={shots.body.from} durationInFrames={shots.body.duration}>
        <Body ep={ep} />
      </Sequence>
      <Sequence from={shots.outro.from} durationInFrames={shots.outro.duration}>
        <Outro roots={e.roots} />
      </Sequence>
      {sfx &&
        sfxFor(e).map((s, i) => (
          <Sequence key={i} from={Math.round(s.from)} durationInFrames={s.dur}>
            <Audio src={staticFile(s.src)} volume={s.volume} />
          </Sequence>
        ))}
    </AbsoluteFill>
  );
};

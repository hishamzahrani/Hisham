import React from 'react';
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, Audio } from 'remotion';
import { useFonts, FPS } from './look';
import { EpisodeTitle, EPISODE_TITLE_DURATION } from './EpisodeTitle';
import { RootRail } from './RootRail';
import { Outro, OUTRO_DURATION } from './Outro';
import { SFX } from './sfx';

export const SRC_FRAMES = 2938; // 122.42s @24
export const CUT = 118; // series intro text fully gone at src f118; speech starts f118

// single source of truth for the timeline
export const SHOTS = {
  seriesIntro: { from: 0, duration: CUT },
  title: { from: CUT, duration: EPISODE_TITLE_DURATION },
  body: { from: CUT + EPISODE_TITLE_DURATION, duration: SRC_FRAMES - CUT },
  outro: { from: CUT + EPISODE_TITLE_DURATION + SRC_FRAMES - CUT, duration: OUTRO_DURATION },
};
export const TOTAL = SHOTS.outro.from + SHOTS.outro.duration;

const Body: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <OffthreadVideo src={staticFile('ep26.mp4')} startFrom={CUT} />
      <RootRail srcFrame={f + CUT} />
    </AbsoluteFill>
  );
};

export const Main: React.FC<{ sfx?: boolean }> = ({ sfx = true }) => {
  useFonts();
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Sequence from={SHOTS.seriesIntro.from} durationInFrames={SHOTS.seriesIntro.duration}>
        <OffthreadVideo src={staticFile('ep26.mp4')} />
      </Sequence>
      <Sequence from={SHOTS.title.from} durationInFrames={SHOTS.title.duration}>
        <EpisodeTitle />
      </Sequence>
      <Sequence from={SHOTS.body.from} durationInFrames={SHOTS.body.duration}>
        <Body />
      </Sequence>
      <Sequence from={SHOTS.outro.from} durationInFrames={SHOTS.outro.duration}>
        <Outro />
      </Sequence>
      {sfx &&
        SFX.map((s, i) => (
          <Sequence key={i} from={Math.round(s.from)} durationInFrames={s.dur ?? FPS * 4}>
            <Audio src={staticFile(s.src)} volume={s.volume} />
          </Sequence>
        ))}
    </AbsoluteFill>
  );
};

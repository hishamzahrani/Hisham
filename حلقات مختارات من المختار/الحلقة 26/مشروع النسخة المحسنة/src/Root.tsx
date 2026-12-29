import React from 'react';
import { Composition } from 'remotion';
import { Main } from './Main';
import { EPISODES, timeline } from './episodes';
export const Root: React.FC = () => (
  <>
    {Object.values(EPISODES).map((e) => (
      <Composition key={e.ep} id={`Ep${e.ep}`} component={Main} durationInFrames={timeline(e).total} fps={24} width={1920} height={1080} defaultProps={{ ep: e.ep, sfx: true }} />
    ))}
  </>
);

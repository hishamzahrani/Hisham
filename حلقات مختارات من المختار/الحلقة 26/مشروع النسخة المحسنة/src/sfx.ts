// Central SFX table, derived from the shot timeline. from = target peak − source peak lag − AAC offset (sound-design §4.6).
// All Freesound CC0 (public/audio/sfx/FREESOUND-CREDITS.md). Rail swaps get no SFX: they sit under speech.
import { timeline, Episode } from './episodes';
const OUT_F = 1.28;
const PEAK_S: Record<string, number> = {
  'audio/sfx/fs-428338.mp3': 1.575, // underline stroke on paper
  'audio/sfx/fs-859482.mp3': 2.285, // subtle cinematic riser
  'audio/sfx/fs-728515.mp3': 0.025, // soft big impact
  'audio/sfx/fs-759840.mp3': 0.275, // shining ring
};
const RISER = 'audio/sfx/fs-859482.mp3', HIT = 'audio/sfx/fs-728515.mp3', LINE = 'audio/sfx/fs-428338.mp3', RING = 'audio/sfx/fs-759840.mp3';
const at = (peakF: number, src: string) => Math.max(0, peakF - PEAK_S[src] * 24 - OUT_F);
export const sfxFor = (e: Episode) => {
  const { shots } = timeline(e);
  const T = shots.title.from, O = shots.outro.from;
  const n = e.roots.length;
  const lastRoot = 34 + (n - 1) * (n > 5 ? 4 : 5) + 10;
  return [
    { from: at(T + 24, RISER), src: RISER, volume: 0.3, dur: 72, note: 'riser into episode-number press' },
    { from: at(T + 24, HIT), src: HIT, volume: 0.3, dur: 32, note: 'episode number lands' },
    { from: at(T + 40, LINE), src: LINE, volume: 1, dur: 48, note: 'blue underline draws' },
    { from: at(T + lastRoot + 2, RING), src: RING, volume: 0.22, dur: 16, note: 'last root pill settles' },
    { from: at(O + 73, RISER), src: RISER, volume: 0.32, dur: 72, note: 'roots converge → wordmark' },
    { from: at(O + 73, HIT), src: HIT, volume: 0.3, dur: 32, note: 'wordmark lands' },
    { from: at(O + 92, LINE), src: LINE, volume: 1, dur: 48, note: 'outro rule draws' },
    { from: at(O + 110, RING), src: RING, volume: 0.22, dur: 16, note: 'subscribe line' },
  ];
};

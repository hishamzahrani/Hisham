// Central SFX table. from = target peak frame − source peak lag − output AAC offset (sound-design §4.6).
// All Freesound CC0 (see public/audio/sfx/FREESOUND-CREDITS.md). Rail swaps get no SFX: they sit under speech.
const OUT_F = 1.28; // AAC priming; re-measure after render
const PEAK_S: Record<string, number> = {
  'audio/sfx/fs-428338.mp3': 1.575, // underline stroke on paper
  'audio/sfx/fs-859482.mp3': 2.285, // subtle cinematic riser
  'audio/sfx/fs-728515.mp3': 0.025, // soft big impact
  'audio/sfx/fs-759840.mp3': 0.275, // shining ring
};
const at = (peakF: number, src: string) => Math.max(0, peakF - PEAK_S[src] * 24 - OUT_F);
const TITLE = 118;
const OUTRO = 3070; // = TITLE + 132 + (2938 − TITLE)
export const SFX: { from: number; src: string; volume: number; dur?: number; note: string }[] = [
  { from: at(TITLE + 24, 'audio/sfx/fs-859482.mp3'), src: 'audio/sfx/fs-859482.mp3', volume: 0.3, dur: 72, note: 'riser into episode-number press' },
  { from: at(TITLE + 24, 'audio/sfx/fs-728515.mp3'), src: 'audio/sfx/fs-728515.mp3', volume: 0.3, dur: 32, note: '«الحلقة 26» lands' },
  { from: at(TITLE + 40, 'audio/sfx/fs-428338.mp3'), src: 'audio/sfx/fs-428338.mp3', volume: 1, dur: 48, note: 'blue underline draws' },
  { from: at(TITLE + 56, 'audio/sfx/fs-759840.mp3'), src: 'audio/sfx/fs-759840.mp3', volume: 0.22, dur: 16, note: 'last root pill settles' },
  { from: at(OUTRO + 73, 'audio/sfx/fs-859482.mp3'), src: 'audio/sfx/fs-859482.mp3', volume: 0.32, dur: 72, note: 'roots converge → wordmark' },
  { from: at(OUTRO + 73, 'audio/sfx/fs-728515.mp3'), src: 'audio/sfx/fs-728515.mp3', volume: 0.3, dur: 32, note: 'wordmark lands' },
  { from: at(OUTRO + 92, 'audio/sfx/fs-428338.mp3'), src: 'audio/sfx/fs-428338.mp3', volume: 1, dur: 48, note: 'outro rule draws' },
  { from: at(OUTRO + 110, 'audio/sfx/fs-759840.mp3'), src: 'audio/sfx/fs-759840.mp3', volume: 0.22, dur: 16, note: 'subscribe line' },
];

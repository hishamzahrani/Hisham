// Per-episode data. Swaps = blue root-card start + 0.3s (detected from the finished episode).
export type Episode = { ep: number; video: string; srcFrames: number; roots: string[]; cards: number[] };
const sp = (r: string) => r.split('').join(' ');
export const EPISODES: Record<number, Episode> = {
  23: { ep: 23, video: 'ep23.mp4', srcFrames: 4221, roots: ['برر', 'برز', 'برزخ', 'برع', 'برغث', 'برق', 'برقع', 'برك'].map(sp), cards: [10.25, 64.5, 79.0, 90.25, 102.0, 105.5, 136.75, 146.0] },
  24: { ep: 24, video: 'ep24.mp4', srcFrames: 4690, roots: ['برم', 'بره', 'برهم', 'بزز', 'بزق', 'بسر', 'بسط', 'بسق', 'بسل', 'بسم'].map(sp), cards: [10.5, 21.0, 31.75, 51.25, 63.25, 67.5, 95.0, 137.5, 148.5, 170.5] },
  25: { ep: 25, video: 'ep25.mp4', srcFrames: 3995, roots: ['بسمل', 'بشر', 'بشش', 'بشع', 'بشم'].map(sp), cards: [14.25, 61.5, 119.75, 132.5, 139.25] },
  26: { ep: 26, video: 'ep26.mp4', srcFrames: 2938, roots: ['بصر', 'بصص', 'بصع', 'بضع', 'بطخ'].map(sp), cards: [8.5, 61.75, 71.5, 84.25, 109.25] },
};
export const CUT = 118; // series intro text fully gone at src f118; speech starts there (same intro in every episode)
export const titleDuration = (n: number) => 132 + Math.max(0, n - 5) * 4;
export const OUTRO_DURATION = 180;
export const timeline = (e: Episode) => {
  const td = titleDuration(e.roots.length);
  const shots = {
    seriesIntro: { from: 0, duration: CUT },
    title: { from: CUT, duration: td },
    body: { from: CUT + td, duration: e.srcFrames - CUT },
    outro: { from: CUT + td + e.srcFrames - CUT, duration: OUTRO_DURATION },
  };
  return { shots, total: shots.outro.from + OUTRO_DURATION };
};

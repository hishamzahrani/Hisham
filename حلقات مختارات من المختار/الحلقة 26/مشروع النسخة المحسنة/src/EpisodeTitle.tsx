// Episode title — adapted from brand-ink-open (crosshair draw → word letterpress → hold ≥1s → lift-out)
// + paper-title-card (accent underline, per-word press). Timings scaled 30→24fps.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { BLUE, EASE_EXIT, EASE_OUT, FONT, INK, INK2, Paper, RootPill, ramp } from './look';

export const EpisodeTitle: React.FC<{ ep: number; roots: string[]; duration: number }> = ({ ep, roots, duration: D }) => {
  const f = useCurrentFrame();
  const TITLE = ['الحلقة', String(ep)];
  const n = roots.length;
  const many = n > 5;
  const perRow = many ? Math.ceil(n / 2) : n;
  const step = many ? 4 : 5;

  const vDraw = interpolate(f, [0, 7], [100, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const hDraw = interpolate(f, [6, 14], [100, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const crossFade = 1 - ramp(f, 19, 27);

  const kick = ramp(f, 8, 22);
  const underline = ramp(f, 30, 46);

  // exit: lift + shrink + fade (7f), then black tail that matches the source's black before the speaker fades in
  const out = ramp(f, D - 16, D - 9, EASE_EXIT);
  const black = Math.max(ramp(f, D - 14, D - 4), 1 - ramp(f, 0, 6));

  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Paper style={{ opacity: 1 - black, justifyContent: 'center', alignItems: 'center' }}>
        <div
          style={{
            textAlign: 'center',
            opacity: 1 - out,
            transform: `translateY(${-out * 40}px) scale(${1 - out * 0.12})`,
          }}
        >
          <svg width={56} height={56} viewBox="0 0 64 64" style={{ display: 'block', margin: '0 auto 22px', opacity: crossFade }}>
            <line x1={32} y1={2} x2={32} y2={62} stroke={BLUE} strokeWidth={5} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={vDraw} />
            <line x1={2} y1={32} x2={62} y2={32} stroke={BLUE} strokeWidth={5} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={hDraw} />
          </svg>

          <div
            style={{
              fontFamily: FONT,
              fontSize: 46,
              color: INK2,
              opacity: kick,
              transform: `translateY(${(1 - kick) * 14}px)`,
              filter: `blur(${(1 - kick) * 4}px)`,
              marginBottom: 6,
            }}
          >
            مختارات من المختار
          </div>

          <div
            style={{
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 170,
              lineHeight: 1.25,
              color: INK,
              display: 'flex',
              justifyContent: 'center',
              columnGap: '0.28em',
              direction: 'rtl',
            }}
          >
            {TITLE.map((w, i) => {
              const d = 14 + i * 5;
              const t = ramp(f, d, d + 10, EASE_OUT);
              return (
                <span
                  key={i}
                  style={{
                    display: 'inline-block',
                    opacity: t,
                    transform: `scale(${1.6 - 0.6 * t})`,
                    transformOrigin: 'center bottom',
                    filter: `blur(${(1 - t) * 6}px)`,
                    color: i === 1 ? BLUE : undefined,
                  }}
                >
                  {w}
                </span>
              );
            })}
          </div>

          <div style={{ height: 6, width: 240, margin: '18px auto 46px', borderRadius: 3, background: BLUE, transform: `scaleX(${underline})` }} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
            {Array.from({ length: Math.ceil(n / perRow) }, (_, row) => (
              <div key={row} style={{ display: 'flex', justifyContent: 'center', gap: 26, direction: 'rtl' }}>
                {roots.slice(row * perRow, row * perRow + perRow).map((r, j) => {
                  const i = row * perRow + j;
                  const d = 34 + i * step;
                  const t = ramp(f, d, d + 10, EASE_OUT);
                  return (
                    <div key={r} style={{ opacity: t, transform: `scale(${1.28 - 0.28 * t})`, filter: `blur(${(1 - t) * 7}px)` }}>
                      <RootPill text={r} size={many ? 50 : 58} />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </Paper>
    </AbsoluteFill>
  );
};

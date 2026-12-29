// Outro — adapted from logo-shrink-wordmark-lockup grammar: the episode's five roots gather,
// converge into the centre, the series wordmark presses in word by word, presenter line + call
// to subscribe land as one row (not per letter), full lockup holds ≥1s, then fades to black.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { BLUE, EASE_EXIT, EASE_IO, EASE_OUT, FONT, INK, INK2, Paper, RootPill, ramp } from './look';

export const OUTRO_DURATION = 180; // 7.5s @24

const WORDMARK = ['مختارات', 'من', 'المختار'];

export const Outro: React.FC<{ roots: string[] }> = ({ roots: ROOTS }) => {
  const n = ROOTS.length;
  const many = n > 5;
  const perRow = many ? Math.ceil(n / 2) : n;
  const rows = Math.ceil(n / perRow);
  const size = many ? 54 : 64;
  const f = useCurrentFrame();
  const fromBlack = ramp(f, 0, 10);
  const toBlack = ramp(f, 166, 180, EASE_IO);

  // roots: row enters (stagger), holds, then converges to centre and dissolves (f50–66)
  const conv = ramp(f, 50, 66, EASE_IO);
  const gap = size * 4.7;
  const rowGap = size * 2.3;

  const sub = ramp(f, 86, 100);
  const cta = ramp(f, 100, 114);
  const rule = ramp(f, 80, 96);

  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Paper style={{ opacity: fromBlack * (1 - toBlack) }}>
        {/* roots row → converge */}
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
          {ROOTS.map((r, i) => {
            const d = 6 + i * (many ? 3 : 4);
            const row = Math.floor(i / perRow);
            const col = i % perRow;
            const inRow = Math.min(perRow, n - row * perRow);
            const t = ramp(f, d, d + 10, EASE_OUT);
            const x0 = ((inRow - 1) / 2 - col) * gap; // RTL: first root on the right
            const y0 = (row - (rows - 1) / 2) * rowGap;
            const x = x0 * (1 - conv);
            const sc = (1.28 - 0.28 * t) * (1 - 0.5 * conv);
            return (
              <div
                key={r}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: `translate(-50%, -50%) translateX(${x}px) translateY(${y0 * (1 - conv) - conv * 90}px) scale(${sc})`,
                  opacity: t * (1 - ramp(f, 52, 63, EASE_EXIT)),
                  filter: `blur(${(1 - t) * 7 + conv * 3}px)`,
                }}
              >
                <RootPill text={r} size={size} />
              </div>
            );
          })}
        </AbsoluteFill>

        {/* wordmark lockup */}
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ textAlign: 'center', transform: 'translateY(-30px)' }}>
            <div
              style={{
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: 150,
                lineHeight: 1.3,
                color: INK,
                display: 'flex',
                justifyContent: 'center',
                columnGap: '0.26em',
                direction: 'rtl',
              }}
            >
              {WORDMARK.map((w, i) => {
                const d = 62 + i * 5;
                const t = ramp(f, d, d + 11, EASE_OUT);
                return (
                  <span
                    key={i}
                    style={{
                      display: 'inline-block',
                      opacity: t,
                      transform: `scale(${1.6 - 0.6 * t})`,
                      transformOrigin: 'center bottom',
                      filter: `blur(${(1 - t) * 6}px)`,
                      color: i === 2 ? BLUE : undefined,
                    }}
                  >
                    {w}
                  </span>
                );
              })}
            </div>
            <div style={{ height: 5, width: 220, margin: '10px auto 30px', borderRadius: 3, background: BLUE, transform: `scaleX(${rule})` }} />
            <div
              style={{
                fontFamily: FONT,
                fontSize: 50,
                color: INK2,
                opacity: sub,
                transform: `translateY(${(1 - sub) * 14}px)`,
              }}
            >
              د. هشام الزهراني
            </div>
            <div
              style={{
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: 44,
                color: BLUE,
                marginTop: 26,
                opacity: cta,
                transform: `translateY(${(1 - cta) * 14}px)`,
                direction: 'rtl',
              }}
            >
              اشترك في القناة ليصلك جديد السلسلة
            </div>
          </div>
        </AbsoluteFill>
      </Paper>
    </AbsoluteFill>
  );
};

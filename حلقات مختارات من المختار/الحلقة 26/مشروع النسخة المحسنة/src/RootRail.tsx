// Root rail — adapted from pill-slot-cycle: fixed stem anchored (right edge, RTL), slot pill swaps
// old→up with accelerating exit + vertical blur, new←from below decelerating. Swaps are pinned to the
// moment the episode's own blue root card appears, so the rail always names the current root.
import React from 'react';
import { interpolate } from 'remotion';
import { EASE_EXIT, EASE_OUT, FONT, INK2, RootPill, ramp, FPS } from './look';


const SWAP = 7; // frames to complete a swap (8f@30)
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const VBlur: React.FC<{ id: string; std: number }> = ({ id, std }) => (
  <svg width={0} height={0} style={{ position: 'absolute' }} aria-hidden>
    <filter id={id} x="-10%" y="-60%" width="120%" height="220%">
      <feGaussianBlur stdDeviation={`0 ${std.toFixed(2)}`} />
    </filter>
  </svg>
);

const inYAt = (bf: number) => mix(56, 0, ramp(bf, 0, SWAP, EASE_OUT));
const outYAt = (bf: number) => mix(0, -62, ramp(bf, 0, SWAP - 1, EASE_EXIT));

export const RootRail: React.FC<{ srcFrame: number; roots: string[]; cards: number[]; srcFrames: number }> = ({ srcFrame, roots: ROOTS, cards, srcFrames }) => {
  const sec = srcFrame / FPS;
  const SWAPS = cards.map((c) => c + 0.3);
  const RAIL_IN = SWAPS[0];
  const RAIL_OUT = srcFrames / FPS - 1.4;
  const inT = ramp(srcFrame, RAIL_IN * FPS, RAIL_IN * FPS + 12);
  const outT = ramp(srcFrame, RAIL_OUT * FPS, RAIL_OUT * FPS + 10, EASE_EXIT);
  const vis = inT * (1 - outT);
  if (vis <= 0) return null;

  let idx = 0;
  for (let i = 0; i < SWAPS.length; i++) if (sec >= SWAPS[i]) idx = i;
  const bf = srcFrame - SWAPS[idx] * FPS;

  const pInT = ramp(bf, 0, SWAP, EASE_OUT);
  const inY = inYAt(bf);
  const inBlur = Math.min(10, Math.abs(inYAt(bf + 0.5) - inYAt(bf - 0.5)) * 0.55);
  const pOutT = ramp(bf, 0, SWAP - 1, EASE_EXIT);
  const outY = outYAt(bf);
  const outBlur = Math.min(9, Math.abs(outYAt(bf + 0.5) - outYAt(bf - 0.5)) * 0.45);
  const outgoing = idx > 0 ? ROOTS[idx - 1] : null;

  const SIZE = 40;
  return (
    <div
      style={{
        position: 'absolute',
        right: 64,
        bottom: 54,
        direction: 'rtl',
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        padding: '10px 26px 10px 12px',
        borderRadius: 999,
        background: 'rgba(242,234,220,0.93)',
        border: '1px solid rgba(60,45,20,0.10)',
        boxShadow: '0 10px 30px rgba(20,14,6,0.22)',
        opacity: vis,
        transform: `translateY(${(1 - inT) * 24}px)`,
        filter: inT < 0.98 ? `blur(${(1 - inT) * 4}px)` : undefined,
      }}
    >
      {/* stem: fixed, never reflows */}
      <div style={{ fontFamily: FONT, fontSize: 30, color: INK2, whiteSpace: 'nowrap', lineHeight: 1 }}>المادة</div>

      <div style={{ position: 'relative', display: 'inline-block', perspective: 900, overflow: 'visible' }}>
        <VBlur id="rr-in" std={inBlur} />
        <VBlur id="rr-out" std={outBlur} />
        <RootPill text={ROOTS[idx]} size={SIZE} strong style={{ visibility: 'hidden' }} />
        {outgoing && pOutT < 1 && (
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              transformOrigin: '50% 100%',
              transform: `translateY(${outY.toFixed(2)}px) rotateX(${(34 * pOutT).toFixed(2)}deg) scale(${mix(1, 0.94, pOutT).toFixed(4)})`,
              opacity: 1 - pOutT,
              filter: outBlur > 0.3 ? 'url(#rr-out)' : undefined,
            }}
          >
            <RootPill text={outgoing} size={SIZE} strong />
          </div>
        )}
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            transformOrigin: '50% 0%',
            transform: `translateY(${inY.toFixed(2)}px) rotateX(${(-38 * (1 - pInT)).toFixed(2)}deg) scale(${mix(0.94, 1, pInT).toFixed(4)})`,
            opacity: idx === 0 ? 1 : Math.min(1, pInT * 1.6),
            filter: inBlur > 0.3 ? 'url(#rr-in)' : undefined,
          }}
        >
          <RootPill text={ROOTS[idx]} size={SIZE} strong />
        </div>
      </div>

      {/* progress: five dots, filled up to the current root */}
      <div style={{ display: 'flex', gap: ROOTS.length > 6 ? 6 : 8, marginRight: 4 }}>
        {ROOTS.map((_, i) => {
          const on = i < idx ? 1 : i === idx ? interpolate(bf, [0, SWAP], [0.35, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
          return (
            <span
              key={i}
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                background: `rgba(77,107,168,${0.22 + 0.78 * on})`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

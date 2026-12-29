// Visual tokens grown from the series' own look (beige cards, Naskh, blue root cards).
import React, { useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile, Easing, interpolate } from 'remotion';

export const FPS = 24;
export const PAPER = 'rgb(242,234,220)';
export const PAPER_HI = 'rgb(249,244,235)';
export const INK = '#1d1a16';
export const INK2 = '#6b645a';
export const BLUE = 'rgb(77,107,168)';
export const BLUE_SOFT = 'rgba(77,107,168,0.12)';
export const FONT = '"Naskh", serif';

// calm/educational preset: symmetric ease, no overshoot
export const EASE_IO = Easing.bezier(0.45, 0, 0.55, 1);
export const EASE_OUT = Easing.bezier(0.2, 0.7, 0.25, 1);
export const EASE_EXIT = Easing.bezier(0.4, 0, 0.5, 1);

export const ramp = (f: number, a: number, b: number, e = EASE_OUT) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e });

const FACES: [string, string, string][] = [
  ['400', 'fonts/noto-naskh-arabic-arabic-400-normal.woff2', 'U+0600-06FF,U+0750-077F,U+0870-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200E'],
  ['700', 'fonts/noto-naskh-arabic-arabic-700-normal.woff2', 'U+0600-06FF,U+0750-077F,U+0870-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200E'],
  ['400', 'fonts/noto-naskh-arabic-latin-400-normal.woff2', 'U+0000-00FF,U+2000-206F'],
  ['700', 'fonts/noto-naskh-arabic-latin-700-normal.woff2', 'U+0000-00FF,U+2000-206F'],
];

export const useFonts = () => {
  useState(() => {
    const h = delayRender('fonts');
    Promise.all(
      FACES.map(([w, src, range]) => {
        const f = new FontFace('Naskh', `url(${staticFile(src)}) format('woff2')`, { weight: w, unicodeRange: range });
        return f.load().then((ff) => document.fonts.add(ff));
      }),
    ).then(() => continueRender(h));
    return h;
  });
};

export const Paper: React.FC<{ children?: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill
    style={{
      backgroundColor: PAPER,
      backgroundImage: `radial-gradient(1200px 800px at 50% 40%, ${PAPER_HI}, transparent 70%)`,
      direction: 'rtl',
      ...style,
    }}
  >
    {/* static paper grain, deterministic */}
    <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.05 }}>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
    {children}
  </AbsoluteFill>
);

// root written with spaced letters, as on the series' blue root cards
export const ROOTS = ['ب ص ر', 'ب ص ص', 'ب ص ع', 'ب ض ع', 'ب ط خ'];

export const RootPill: React.FC<{ text: string; size: number; style?: React.CSSProperties; strong?: boolean }> = ({
  text,
  size,
  style,
  strong,
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: `${size * 0.08}px ${size * 0.5}px ${size * 0.2}px`,
      borderRadius: 999,
      background: strong ? BLUE : 'rgba(255,255,255,0.72)',
      border: `1px solid ${strong ? 'rgba(40,60,110,0.5)' : 'rgba(77,107,168,0.28)'}`,
      boxShadow: '0 1px 0 rgba(255,255,255,0.7) inset, 0 6px 18px rgba(60,45,20,0.10)',
      color: strong ? '#fff' : BLUE,
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.35,
      whiteSpace: 'nowrap',
      wordSpacing: '0.12em',
      ...style,
    }}
  >
    {text}
  </div>
);

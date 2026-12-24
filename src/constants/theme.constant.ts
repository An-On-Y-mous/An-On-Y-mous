import { mixColors } from '../svg/mixColors.ts';

/** The four main colours, the same as on the portfolio website. Change them here only. */
const BACKGROUND = '#0d0d0d';
const FOREGROUND = '#e9e6df';
const SAND = '#b7ab98';
const ACCENT = '#eb5939';

/** Everything else is mixed from the four. The accent marks what moves, and the one main button. */
export const COLORS = {
  background: BACKGROUND,
  foreground: FOREGROUND,
  sand: SAND,
  accent: ACCENT,
  muted: mixColors(FOREGROUND, BACKGROUND, 0.72),
  border: mixColors(SAND, BACKGROUND, 0.3),
  bar: mixColors(SAND, BACKGROUND, 0.07),
  letterShade: mixColors(SAND, BACKGROUND, 0.44),
  emptyDay: mixColors(SAND, BACKGROUND, 0.09),
  futureDay: mixColors(SAND, BACKGROUND, 0.045),
  boardDark: mixColors(SAND, BACKGROUND, 0.2),
  boardLight: mixColors(SAND, BACKGROUND, 0.42),
} as const;

/** From dark to light. The middle is left out, because no text colour is readable on it. */
export const SWATCHES = [0.13, 0.19, 0.26, 0.34, 0.72, 0.81, 0.9, 1].map((share) =>
  mixColors(SAND, BACKGROUND, share),
);

/** How strong a day is in the contribution trail, from few to many contributions. */
export const DAY_SHADES = [0.32, 0.52, 0.76, 1].map((share) => mixColors(SAND, BACKGROUND, share));

export const FONT = "ui-monospace,'Cascadia Mono',Menlo,Consolas,'DejaVu Sans Mono',monospace";

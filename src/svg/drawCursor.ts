import { COLORS } from '../constants/theme.constant.ts';

/** The CSS that makes a cursor blink. Pass it to `drawPiece` with every picture that has one. */
export const CURSOR_MOTION =
  '.cursor{animation:blink 1.1s steps(1) infinite}@keyframes blink{50%{opacity:0}}';

/** The block after typed text. `y` is the line the text stands on. */
export function drawCursor(x: number, y: number, size: number): string {
  return `<rect class="cursor" x="${x.toFixed(1)}" y="${(y - size * 0.82).toFixed(1)}" width="${(size * 0.55).toFixed(1)}" height="${(size * 1.05).toFixed(1)}" fill="${COLORS.accent}"/>`;
}

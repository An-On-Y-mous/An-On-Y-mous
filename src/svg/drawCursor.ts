import { COLORS } from '../constants/theme.constant.ts';

/** The block after typed text. `y` is the line the text stands on. */
export function drawCursor(x: number, y: number, size: number): string {
  return `<rect x="${x.toFixed(1)}" y="${(y - size * 0.82).toFixed(1)}" width="${(size * 0.55).toFixed(1)}" height="${(size * 1.05).toFixed(1)}" fill="${COLORS.accent}"/>`;
}

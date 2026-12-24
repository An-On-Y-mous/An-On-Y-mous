import { COLORS } from '../constants/theme.constant.ts';

/** The width of one letter, as a share of the text size. Fixed-width fonts are all close to it. */
const LETTER_WIDTH = 0.602;

export interface TextOptions {
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly fill?: string;
  readonly weight?: 400 | 700;
  readonly anchor?: 'start' | 'middle' | 'end';
}

export const escapeText = (value: string): string =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

export const measureText = (value: string, size: number): number =>
  value.length * size * LETTER_WIDTH;

export function drawText(value: string, options: TextOptions): string {
  const { x, y, size, fill = COLORS.foreground, weight = 400, anchor = 'start' } = options;
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${escapeText(value)}</text>`;
}

/** Splits a sentence into lines that fit a width, because SVG text does not wrap by itself. */
export function wrapText(value: string, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const word of value.split(' ')) {
    const longer = `${lines.at(-1) ?? ''} ${word}`.trim();
    if (lines.length > 0 && measureText(longer, size) <= maxWidth) lines[lines.length - 1] = longer;
    else lines.push(word);
  }
  return lines;
}

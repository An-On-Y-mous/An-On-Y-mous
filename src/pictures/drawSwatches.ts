import { COLORS, SWATCHES } from '../constants/theme.constant.ts';
import { drawText, measureText } from '../svg/drawText.ts';
import { getContrast } from '../svg/mixColors.ts';

export const SWATCH_HEIGHT = 34;
export const SWATCH_GAP = 4;

const SECONDS_PER_ROW = 0.3;
const FIRST_ROW_START = 0.6;
const BAR_WIDTH = 4;

export interface RowPlace {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly size: number;
  /** Which strip this is, counted over the whole picture. The strips light up in this order. */
  readonly order: number;
}

/** The CSS of the strips: an orange bar runs along each one and the swatches light up behind it. */
export const buildSwatchMotion = (width: number): string =>
  [
    '.swatch{animation:light .5s cubic-bezier(.23,1,.32,1) both}@keyframes light{from{opacity:.2}}',
    `.scan{animation:scan ${SECONDS_PER_ROW}s linear both}`,
    `@keyframes scan{0%{opacity:0}1%,99%{opacity:1}100%{opacity:0;transform:translateX(${(width - BAR_WIDTH).toFixed(1)}px)}}`,
  ].join('');

const drawDelay = (seconds: number) => `style="animation-delay:${seconds.toFixed(2)}s"`;

/** One strip of swatches from dark to light. They stretch, so every strip has the full width. */
export function drawSwatches(tools: readonly string[], place: RowPlace): string {
  const { x, y, width, size, order } = place;
  const start = FIRST_ROW_START + order * SECONDS_PER_ROW;
  const words = tools.reduce((sum, tool) => sum + measureText(tool, size), 0);
  const extra = (width - words - (tools.length - 1) * SWATCH_GAP) / tools.length;
  let left = x;
  const swatches = tools.map((tool, index) => {
    const position = Math.round((index / Math.max(tools.length - 1, 1)) * (SWATCHES.length - 1));
    const shade = SWATCHES[position] ?? COLORS.sand;
    const isLight = getContrast(COLORS.background, shade) > getContrast(COLORS.foreground, shade);
    const swatchWidth = measureText(tool, size) + extra;
    const word = drawText(tool, {
      x: Number((left + swatchWidth / 2).toFixed(1)),
      y: y + SWATCH_HEIGHT / 2 + size * 0.35,
      size,
      fill: isLight ? COLORS.background : COLORS.foreground,
      anchor: 'middle',
    });
    const delay = start + ((left - x) / width) * SECONDS_PER_ROW;
    const swatch = `<g class="swatch" ${drawDelay(delay)}><rect x="${left.toFixed(1)}" y="${y}" width="${swatchWidth.toFixed(1)}" height="${SWATCH_HEIGHT}" rx="3" fill="${shade}"/>${word}</g>`;
    left += swatchWidth + SWATCH_GAP;
    return swatch;
  });
  const bar = `<rect class="scan" ${drawDelay(start)} opacity="0" x="${x}" y="${y}" width="${BAR_WIDTH}" height="${SWATCH_HEIGHT}" fill="${COLORS.accent}"/>`;
  return swatches.join('') + bar;
}

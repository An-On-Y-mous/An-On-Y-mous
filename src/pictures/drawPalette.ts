import type { Screen } from '../constants/screens.constant.ts';
import { STACK, type StackGroup } from '../constants/stack.constant.ts';
import { COLORS, SWATCHES } from '../constants/theme.constant.ts';
import { COMMAND_HEIGHT, drawCommand } from '../svg/drawCommand.ts';
import { drawPiece } from '../svg/drawPiece.ts';
import { drawText, measureText } from '../svg/drawText.ts';
import { getContrast } from '../svg/mixColors.ts';

const SWATCH_HEIGHT = 34;
const GAP = 4;
const GROUP_GAP = 14;
const NAME_WIDTH = 108;

/** Shares the tools over as few rows as fit, with about the same number in each row. */
function splitIntoRows(tools: readonly string[], size: number, width: number): string[][] {
  const fits = (row: readonly string[]) =>
    row.reduce((sum, tool) => sum + measureText(tool, size) + 18 + GAP, -GAP) <= width;
  for (let count = 1; count <= tools.length; count += 1) {
    const perRow = Math.ceil(tools.length / count);
    const rows = Array.from({ length: count }, (_, row) =>
      tools.slice(row * perRow, (row + 1) * perRow),
    ).filter((row) => row.length > 0);
    if (rows.every(fits)) return rows;
  }
  throw new Error('A tool name is wider than the picture');
}

interface RowOptions {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly size: number;
}

/** One strip of swatches from dark to light. They stretch, so every strip has the full width. */
function drawRow(tools: readonly string[], { x, y, width, size }: RowOptions): string {
  const used = tools.reduce((sum, tool) => sum + measureText(tool, size), (tools.length - 1) * GAP);
  const extra = (width - used) / tools.length;
  let left = x;
  return tools
    .map((tool, index) => {
      const position = Math.round((index / Math.max(tools.length - 1, 1)) * (SWATCHES.length - 1));
      const shade = SWATCHES[position] ?? COLORS.sand;
      const isLight = getContrast(COLORS.background, shade) > getContrast(COLORS.foreground, shade);
      const swatchWidth = measureText(tool, size) + extra;
      const swatch = `<rect x="${left.toFixed(1)}" y="${y}" width="${swatchWidth.toFixed(1)}" height="${SWATCH_HEIGHT}" rx="3" fill="${shade}"/>`;
      const word = drawText(tool, {
        x: Number((left + swatchWidth / 2).toFixed(1)),
        y: y + SWATCH_HEIGHT / 2 + size * 0.35,
        size,
        fill: isLight ? COLORS.background : COLORS.foreground,
        anchor: 'middle',
      });
      left += swatchWidth + GAP;
      return swatch + word;
    })
    .join('');
}

/** The tech stack as a book of colour swatches: one strip for each part of a product. */
export function drawPalette(screen: Screen): string {
  const { width, padding, text, name } = screen;
  const isPhone = name === 'phone';
  const x = isPhone ? padding : padding + NAME_WIDTH;
  let y = COMMAND_HEIGHT;
  const drawGroup = ({ name: groupName, tools }: StackGroup) => {
    const nameY = y + (isPhone ? 14 : SWATCH_HEIGHT / 2 + text.small * 0.35);
    if (isPhone) y += 24;
    const rows = splitIntoRows(tools, text.small, width - padding - x).map((row) => {
      const strip = drawRow(row, { x, y, width: width - padding - x, size: text.small });
      y += SWATCH_HEIGHT + GAP;
      return strip;
    });
    y += GROUP_GAP;
    return (
      drawText(groupName, { x: padding, y: nameY, size: text.small, fill: COLORS.muted }) +
      rows.join('')
    );
  };
  const groups = STACK.map(drawGroup).join('');
  return drawPiece({
    width,
    height: y + 10,
    label: `Production palette. ${STACK.map((group) => `${group.name}: ${group.tools.join(', ')}`).join('. ')}`,
    body: drawCommand('production-palette', screen) + groups,
  });
}

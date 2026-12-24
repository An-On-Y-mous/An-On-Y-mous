import type { Screen } from '../constants/screens.constant.ts';
import { STACK, type StackGroup } from '../constants/stack.constant.ts';
import { COLORS } from '../constants/theme.constant.ts';
import { COMMAND_HEIGHT, drawCommand } from '../svg/drawCommand.ts';
import { drawPiece } from '../svg/drawPiece.ts';
import { drawText, measureText } from '../svg/drawText.ts';
import { buildSwatchMotion, drawSwatches, SWATCH_GAP, SWATCH_HEIGHT } from './drawSwatches.ts';

const GROUP_GAP = 14;
/** The room for the names of the groups, left of the strips on a wide screen. */
const NAME_WIDTH = 108;
/** The least empty space around a word in its swatch, both sides together. */
const WORD_SPACE = 18;

/** Cuts a list into a number of rows that differ by one tool at most. */
const cutIntoRows = (tools: readonly string[], count: number): string[][] =>
  Array.from({ length: count }, (_, row) =>
    tools.filter((_tool, index) => Math.floor((index * count) / tools.length) === row),
  );

/** Shares the tools over as few rows as fit, so no tool is left alone on a wide strip. */
function splitIntoRows(tools: readonly string[], size: number, width: number): string[][] {
  const fits = (row: readonly string[]) =>
    row.reduce((sum, tool) => sum + measureText(tool, size) + WORD_SPACE + SWATCH_GAP, 0) <=
    width + SWATCH_GAP;
  for (let count = 1; count <= tools.length; count += 1) {
    const rows = cutIntoRows(tools, count);
    if (rows.every(fits)) return rows;
  }
  throw new Error('A tool name is wider than the picture');
}

/** The tech stack as a book of colour swatches: one strip for each part of a product. */
export function drawPalette(screen: Screen): string {
  const { width, padding, text, name } = screen;
  const isPhone = name === 'phone';
  const x = isPhone ? padding : padding + NAME_WIDTH;
  const rowWidth = width - padding - x;
  let y = COMMAND_HEIGHT;
  let order = 0;
  const drawGroup = ({ name: groupName, tools }: StackGroup) => {
    const nameY = y + (isPhone ? 14 : SWATCH_HEIGHT / 2 + text.small * 0.35);
    if (isPhone) y += 24;
    const rows = splitIntoRows(tools, text.small, rowWidth).map((row) => {
      const strip = drawSwatches(row, { x, y, width: rowWidth, size: text.small, order });
      y += SWATCH_HEIGHT + SWATCH_GAP;
      order += 1;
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
    motion: buildSwatchMotion(rowWidth),
  });
}

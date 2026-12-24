import { getFile, getRank, type Square } from '../../chess/board.ts';
import { COLORS } from '../../constants/theme.constant.ts';
import { drawText } from '../../svg/drawText.ts';

export interface BoardPlace {
  readonly x: number;
  readonly y: number;
  /** The width of one square. */
  readonly cell: number;
}

/** The top left corner of a square inside the picture. White plays from the bottom. */
export const placeSquare = (square: Square, { x, y, cell }: BoardPlace) => ({
  x: x + getFile(square) * cell,
  y: y + (8 - getRank(square)) * cell,
});

function drawSquares({ x, y, cell }: BoardPlace): string {
  const size = cell * 8;
  const dark = Array.from({ length: 32 }, (_, index) => {
    const row = Math.floor(index / 4);
    const column = (index % 4) * 2 + ((row + 1) % 2);
    return `M${x + column * cell} ${y + row * cell}h${cell}v${cell}h-${cell}z`;
  });
  return `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${COLORS.boardLight}"/><path d="${dark.join('')}" fill="${COLORS.boardDark}"/>`;
}

/** The letters below the board and the numbers beside it. */
function drawMarks({ x, y, cell }: BoardPlace): string {
  const options = { size: 11, fill: COLORS.muted, anchor: 'middle' } as const;
  return Array.from({ length: 8 }, (_, index) => {
    const middle = index * cell + cell / 2;
    const letter = drawText('abcdefgh'.charAt(index), {
      ...options,
      x: x + middle,
      y: y + cell * 8 + 17,
    });
    return letter + drawText(String(8 - index), { ...options, x: x - 11, y: y + middle + 4 });
  }).join('');
}

/** The empty board with its letters and numbers. */
export function drawBoard(place: BoardPlace): string {
  return drawSquares(place) + drawMarks(place);
}

/** An orange line on the inside of one square. It marks the mated king without a word. */
export function drawOutline(square: Square, place: BoardPlace, className: string): string {
  const { x, y } = placeSquare(square, place);
  const size = place.cell - 3;
  return `<rect class="${className}" x="${x + 1.5}" y="${y + 1.5}" width="${size}" height="${size}" fill="none" stroke="${COLORS.accent}" stroke-width="3"/>`;
}

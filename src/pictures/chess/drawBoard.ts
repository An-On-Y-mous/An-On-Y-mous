import { type Board, getFile, getRank, isWhitePiece, type Square } from '../../chess/board.ts';
import { COLORS } from '../../constants/theme.constant.ts';
import { drawText } from '../../svg/drawText.ts';
import { PIECE_SHAPES } from './pieces.constant.ts';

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

function drawPiece(piece: string, square: Square, place: BoardPlace, isMoving: boolean): string {
  const { x, y } = placeSquare(square, place);
  const isWhite = isWhitePiece(piece);
  const fill = isMoving ? COLORS.accent : isWhite ? COLORS.foreground : COLORS.background;
  const edge = isWhite || isMoving ? COLORS.background : COLORS.sand;
  const scale = (place.cell / 45).toFixed(3);
  return `<path transform="translate(${x} ${y}) scale(${scale})" d="${PIECE_SHAPES[piece.toUpperCase()]}" fill="${fill}" stroke="${edge}" stroke-width="1.3" stroke-linejoin="round"/>`;
}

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
function drawNames({ x, y, cell }: BoardPlace): string {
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

/** One position on the board. The piece that has just moved is orange. */
export function drawBoard(board: Board, moved: Square, place: BoardPlace): string {
  const pieces = Object.entries(board).map(([square, piece]) =>
    drawPiece(piece, square, place, square === moved),
  );
  return drawSquares(place) + drawNames(place) + pieces.join('');
}

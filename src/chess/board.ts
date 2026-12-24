/** A square like `e4`, and the piece on it: capitals are White, small letters are Black. */
export type Square = string;
export type Board = Readonly<Record<Square, string>>;

const FILES = 'abcdefgh';
const BACK_ROW = 'RNBQKBNR';

export const getFile = (square: Square): number => FILES.indexOf(square.charAt(0));
export const getRank = (square: Square): number => Number(square.charAt(1));

/** Names a square from its column (0 to 7) and row (1 to 8), or gives null outside the board. */
export const toSquare = (file: number, rank: number): Square | null =>
  file >= 0 && file < 8 && rank >= 1 && rank <= 8 ? `${FILES.charAt(file)}${rank}` : null;

export const isWhitePiece = (piece: string): boolean => piece === piece.toUpperCase();

export const isOwnPiece = (piece: string | undefined, isWhite: boolean): boolean =>
  piece !== undefined && isWhitePiece(piece) === isWhite;

/** The position before the first move. */
export function createStartBoard(): Board {
  const pieces = [...BACK_ROW].flatMap((piece, file) => {
    const column = FILES.charAt(file);
    return [
      [`${column}1`, piece],
      [`${column}2`, 'P'],
      [`${column}7`, 'p'],
      [`${column}8`, piece.toLowerCase()],
    ] as const;
  });
  return Object.fromEntries(pieces);
}

/** Gives a new board with some squares changed. `null` empties a square. */
export function changeBoard(board: Board, changes: Record<Square, string | null>): Board {
  const next = Object.entries({ ...board, ...changes });
  return Object.fromEntries(next.filter((entry): entry is [string, string] => entry[1] !== null));
}

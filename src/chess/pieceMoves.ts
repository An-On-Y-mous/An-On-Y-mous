import { type Board, getFile, getRank, isOwnPiece, type Square, toSquare } from './board.ts';

const STRAIGHT = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;
const DIAGONAL = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
] as const;
const JUMPS = [
  [1, 2],
  [2, 1],
  [-1, 2],
  [-2, 1],
  [1, -2],
  [2, -1],
  [-1, -2],
  [-2, -1],
] as const;

const DIRECTIONS: Readonly<Record<string, readonly (readonly [number, number])[]>> = {
  N: JUMPS,
  B: DIAGONAL,
  R: STRAIGHT,
  Q: [...STRAIGHT, ...DIAGONAL],
  K: [...STRAIGHT, ...DIAGONAL],
};

function getPawnMoves(board: Board, from: Square, isWhite: boolean): Square[] {
  const [file, rank] = [getFile(from), getRank(from)];
  const step = isWhite ? 1 : -1;
  const moves: Square[] = [];
  const next = toSquare(file, rank + step);
  if (next && !board[next]) {
    moves.push(next);
    const second = toSquare(file, rank + step * 2);
    if (second && rank === (isWhite ? 2 : 7) && !board[second]) moves.push(second);
  }
  for (const side of [-1, 1]) {
    const target = toSquare(file + side, rank + step);
    if (target && isOwnPiece(board[target], !isWhite)) moves.push(target);
  }
  return moves;
}

/** Every square a piece can go to, without looking at whether its own king is safe. */
export function getMoves(board: Board, from: Square): Square[] {
  const piece = board[from];
  if (!piece) return [];
  const isWhite = isOwnPiece(piece, true);
  const kind = piece.toUpperCase();
  if (kind === 'P') return getPawnMoves(board, from, isWhite);
  const reach = kind === 'N' || kind === 'K' ? 1 : 7;
  const moves: Square[] = [];
  for (const [right, up] of DIRECTIONS[kind] ?? []) {
    for (let step = 1; step <= reach; step += 1) {
      const target = toSquare(getFile(from) + right * step, getRank(from) + up * step);
      if (!target || isOwnPiece(board[target], isWhite)) break;
      moves.push(target);
      if (board[target]) break;
    }
  }
  return moves;
}

/** Tells whether a side's king is attacked. Used to reject moves that leave the king open. */
export function isInCheck(board: Board, isWhite: boolean): boolean {
  const king = isWhite ? 'K' : 'k';
  return Object.keys(board).some(
    (from) =>
      isOwnPiece(board[from], !isWhite) && getMoves(board, from).some((to) => board[to] === king),
  );
}

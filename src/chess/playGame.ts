import { type Board, changeBoard, createStartBoard, type Square } from './board.ts';
import { getMoves, isInCheck } from './pieceMoves.ts';

export interface Step {
  /** The move as chess players write it, such as `Nxe4`. */
  readonly text: string;
  readonly isWhite: boolean;
  /** Which piece goes where. Castling moves two pieces. */
  readonly moves: readonly { readonly from: Square; readonly to: Square }[];
  readonly board: Board;
}

const MOVE = /^([KQRBN])?([a-h])?([1-8])?x?([a-h][1-8])[+#]?$/;

function castle(text: string, isWhite: boolean): Step['moves'] {
  const rank = isWhite ? 1 : 8;
  return text.startsWith('O-O-O')
    ? [
        { from: `e${rank}`, to: `c${rank}` },
        { from: `a${rank}`, to: `d${rank}` },
      ]
    : [
        { from: `e${rank}`, to: `g${rank}` },
        { from: `h${rank}`, to: `f${rank}` },
      ];
}

const movePieces = (board: Board, moves: Step['moves']): Board =>
  moves.reduce(
    (next, { from, to }) => changeBoard(next, { [to]: board[from] ?? null, [from]: null }),
    board,
  );

/** Finds the one piece that can make the written move. More or fewer than one is an error. */
function findMove(board: Board, text: string, isWhite: boolean): Step['moves'] {
  const [, kind = 'P', file, rank, to] = MOVE.exec(text) ?? [];
  if (!to) throw new Error(`This is not a chess move: ${text}`);
  const piece = isWhite ? kind : kind.toLowerCase();
  const starts = Object.keys(board).filter(
    (from) =>
      board[from] === piece &&
      (!file || from.startsWith(file)) &&
      (!rank || from.endsWith(rank)) &&
      getMoves(board, from).includes(to) &&
      !isInCheck(movePieces(board, [{ from, to }]), isWhite),
  );
  const [from] = starts;
  if (!from || starts.length > 1) throw new Error(`${starts.length} pieces can play ${text}`);
  return [{ from, to }];
}

/**
 * Plays a written game from the start and gives every position. An impossible move stops the
 * script, so the page can never show a wrong game. Promotion and en passant are not needed here.
 */
export function playGame(moves: readonly string[]): Step[] {
  let board = createStartBoard();
  return moves.map((text, index) => {
    const isWhite = index % 2 === 0;
    const pieces = text.startsWith('O-O') ? castle(text, isWhite) : findMove(board, text, isWhite);
    board = movePieces(board, pieces);
    return { text, isWhite, moves: pieces, board };
  });
}

/** The square of the mated king, or null when the game ends in another way. */
export function findMatedKing({ text, isWhite, board }: Step): Square | null {
  if (!text.endsWith('#')) return null;
  const king = isWhite ? 'k' : 'K';
  return Object.keys(board).find((square) => board[square] === king) ?? null;
}

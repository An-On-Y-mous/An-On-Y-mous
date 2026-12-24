import { createStartBoard, type Square } from './board.ts';
import type { Step } from './playGame.ts';

/** One piece and everything that happens to it. `step` counts the half moves from 0. */
export interface TrackedPiece {
  /** Capitals are White, small letters are Black. */
  readonly letter: string;
  readonly start: Square;
  readonly stops: readonly { readonly step: number; readonly square: Square }[];
  /** The half move that takes this piece off the board, or null when it survives. */
  readonly capturedAt: number | null;
}

function followPiece(start: Square, letter: string, steps: readonly Step[]): TrackedPiece {
  const stops: TrackedPiece['stops'][number][] = [];
  let square = start;
  for (const [step, { moves }] of steps.entries()) {
    const own = moves.find(({ from }) => from === square);
    if (own) {
      square = own.to;
      stops.push({ step, square });
    } else if (moves.some(({ to }) => to === square)) {
      return { letter, start, stops, capturedAt: step };
    }
  }
  return { letter, start, stops, capturedAt: null };
}

/**
 * Follows each of the 32 pieces through the game. The boards only say which kind of piece stands
 * where, but an animation has to know which pawn it was. Castling is two pieces with a stop.
 */
export function trackPieces(steps: readonly Step[]): TrackedPiece[] {
  return Object.entries(createStartBoard()).map(([start, letter]) =>
    followPiece(start, letter, steps),
  );
}

/** Where a piece ends: on its last square, or on the square where it was captured. */
export const getLastSquare = ({ start, stops }: TrackedPiece): Square =>
  stops.at(-1)?.square ?? start;

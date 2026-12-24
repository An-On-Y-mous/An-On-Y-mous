import { isWhitePiece } from '../../chess/board.ts';
import type { Step } from '../../chess/playGame.ts';
import { getLastSquare, type TrackedPiece, trackPieces } from '../../chess/trackPieces.ts';
import { COLORS } from '../../constants/theme.constant.ts';
import { animateCapture, animateRestart, animateSlide, animateTint } from './animatePiece.ts';
import { type BoardPlace, placeSquare } from './drawBoard.ts';
import type { Timeline } from './gameTimeline.ts';
import { PIECE_SHAPES } from './pieces.constant.ts';

/** A part of the picture, and the CSS that makes it move. */
export interface MovingPart {
  readonly body: string;
  readonly motion: string;
}

const RESTART = 'restart';

/** Each shape is written once and used by every piece of its kind. */
const drawShapes = (): string =>
  `<defs>${Object.entries(PIECE_SHAPES)
    .map(([kind, shape]) => `<path id="${kind}" d="${shape}"/>`)
    .join('')}</defs>`;

const drawGroup = (className: string, body: string, isHidden = false): string =>
  `<g class="${className}"${isHidden ? ' opacity="0"' : ''}>${body}</g>`;

/** One piece on its last square, in its own colour or in orange. */
function drawShape(piece: TrackedPiece, place: BoardPlace, isOrange = false): string {
  const { x, y } = placeSquare(getLastSquare(piece), place);
  const isWhite = isWhitePiece(piece.letter);
  const fill = isOrange ? COLORS.accent : isWhite ? COLORS.foreground : COLORS.background;
  const edge = isWhite || isOrange ? COLORS.background : COLORS.sand;
  const scale = Number((place.cell / 45).toFixed(3));
  return `<use href="#${piece.letter.toUpperCase()}" transform="translate(${x} ${y}) scale(${scale})" fill="${fill}" stroke="${edge}"/>`;
}

/**
 * Draws a piece that moves or is captured. Without the CSS it shows the end of the game: the piece
 * on its last square, hidden if it was captured, and orange if it made the last move.
 */
function drawChangedPiece(
  piece: TrackedPiece,
  id: number,
  place: BoardPlace,
  timeline: Timeline,
): MovingPart {
  const [slide, tint, capture] = [`slide${id}`, `tint${id}`, `capture${id}`];
  const { stops, capturedAt } = piece;
  let [body, motion] = [drawShape(piece, place), ''];
  if (stops.length > 0) {
    const isLastMoved = stops.at(-1)?.step === timeline.lastStep;
    body = drawGroup(slide, body + drawGroup(tint, drawShape(piece, place, true), !isLastMoved));
    motion += animateSlide(slide, piece, place, timeline) + animateTint(tint, piece, timeline);
  }
  if (capturedAt !== null) {
    body = drawGroup(capture, body, true);
    motion += animateCapture(capture, capturedAt, timeline);
  }
  return { body, motion };
}

/**
 * Draws all pieces of a game. The ones that never change stand still below the others. A piece
 * that moves later lies above the earlier ones, so it always covers what it captures.
 */
export function drawPieces(
  steps: readonly Step[],
  place: BoardPlace,
  timeline: Timeline,
): MovingPart {
  const pieces = trackPieces(steps);
  const isStill = ({ stops, capturedAt }: TrackedPiece) => !stops.length && capturedAt === null;
  const getLastMove = ({ stops }: TrackedPiece) => stops.at(-1)?.step ?? -1;
  const still = pieces.filter(isStill).map((piece) => drawShape(piece, place));
  const changed = pieces
    .filter((piece) => !isStill(piece))
    .toSorted((one, other) => getLastMove(one) - getLastMove(other))
    .map((piece, id) => drawChangedPiece(piece, id, place, timeline));
  const changedBody = drawGroup(RESTART, changed.map(({ body }) => body).join(''));
  return {
    body: `${drawShapes()}<g stroke-width="1.3" stroke-linejoin="round">${still.join('')}${changedBody}</g>`,
    motion: animateRestart(RESTART, timeline) + changed.map(({ motion }) => motion).join(''),
  };
}

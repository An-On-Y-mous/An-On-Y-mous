import { GAME_MOVES } from '../../chess/game.constant.ts';
import { findMatedKing, playGame } from '../../chess/playGame.ts';
import type { Screen } from '../../constants/screens.constant.ts';
import { COMMAND_HEIGHT, drawCommand } from '../../svg/drawCommand.ts';
import { drawPiece } from '../../svg/drawPiece.ts';
import { animateMate } from './animatePiece.ts';
import { type BoardPlace, drawBoard, drawOutline } from './drawBoard.ts';
import { drawPieces } from './drawPieces.ts';
import { createTimeline } from './gameTimeline.ts';

const LARGEST_CELL = 48;
/** The space for the numbers beside the board. */
const MARKS = 20;
const MATE = 'mate';

/** Centres the board. On a phone it takes the full width, and the numbers push it to the right. */
function placeBoard({ width, padding }: Screen): BoardPlace {
  const cell = Math.min(LARGEST_CELL, Math.floor((width - padding * 2 - MARKS) / 8));
  const x = Math.max(padding + MARKS, (width - cell * 8) / 2);
  return { x, y: COMMAND_HEIGHT + 2, cell };
}

/** A board that plays a short game by itself, again and again. */
export function drawChess(screen: Screen): string {
  const steps = playGame(GAME_MOVES);
  const last = steps.at(-1);
  if (!last) throw new Error('The game has no moves');
  const place = placeBoard(screen);
  const timeline = createTimeline(steps.length);
  const pieces = drawPieces(steps, place, timeline);
  const king = findMatedKing(last);

  return drawPiece({
    width: screen.width,
    height: place.y + place.cell * 8 + 50,
    label: 'Checkmate on repeat. A chess game that plays by itself',
    body: [
      drawCommand('checkmate-on-repeat', screen),
      drawBoard(place),
      king ? drawOutline(king, place, MATE) : '',
      pieces.body,
    ].join(''),
    motion: (king ? animateMate(MATE, timeline) : '') + pieces.motion,
  });
}

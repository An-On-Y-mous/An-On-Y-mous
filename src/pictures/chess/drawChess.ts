import { GAME } from '../../chess/game.constant.ts';
import { playGame, type Step } from '../../chess/playGame.ts';
import type { Screen } from '../../constants/screens.constant.ts';
import { COLORS } from '../../constants/theme.constant.ts';
import { COMMAND_HEIGHT, drawCommand } from '../../svg/drawCommand.ts';
import { drawPiece } from '../../svg/drawPiece.ts';
import { drawText, measureText } from '../../svg/drawText.ts';
import { drawBoard } from './drawBoard.ts';

const SHOWN_TURNS = 6;

/** The last moves as a score sheet: the number, White's move and Black's move. */
function drawScore(steps: readonly Step[], x: number, y: number, size: number): string {
  const turns = Math.ceil(steps.length / 2);
  return Array.from({ length: Math.min(SHOWN_TURNS, turns) }, (_, row) => {
    const turn = turns - Math.min(SHOWN_TURNS, turns) + row;
    const lineY = y + row * size * 1.75;
    const drawMove = (index: number, left: number) => {
      const step = steps[index];
      if (!step) return '';
      const isLast = index === steps.length - 1;
      return drawText(step.text, {
        x: x + left,
        y: lineY,
        size,
        weight: isLast ? 700 : 400,
        fill: isLast ? COLORS.accent : COLORS.foreground,
      });
    };
    const number = drawText(`${turn + 1}.`, { x, y: lineY, size, fill: COLORS.muted });
    return number + drawMove(turn * 2, size * 2.8) + drawMove(turn * 2 + 1, size * 8.6);
  }).join('');
}

/** Alekhine against Reshevsky, on the move that decides the game. */
export function drawChess(screen: Screen): string {
  const { width, padding, text, name } = screen;
  const isPhone = name === 'phone';
  const steps = playGame(GAME.moves);
  const last = steps.at(-1);
  const target = last?.moves[0]?.to;
  if (!last || !target) throw new Error('The game has no moves');

  const place = { x: padding + 20, y: COMMAND_HEIGHT + 2, cell: isPhone ? 42 : 44 };
  const boardEnd = place.y + place.cell * 8 + 26;
  const x = isPhone ? padding : place.x + place.cell * 8 + 44;
  const y = isPhone ? boardEnd + 36 : place.y + 22;
  const players = [GAME.white, `vs ${GAME.black}`].map((line, row) =>
    drawText(line, { x, y: y + row * text.title * 1.25, size: text.title, weight: 700 }),
  );
  const factsY = y + text.title * 1.25 + 32;
  const facts = `${GAME.event}, ${GAME.opening}`;
  const factLines =
    measureText(facts, text.body) > width - padding - x ? [GAME.event, GAME.opening] : [facts];
  const scoreY = factsY + factLines.length * text.body * 1.5 + 18;
  const endingY = scoreY + SHOWN_TURNS * text.body * 1.75 + 14;
  const drawLines = (lines: readonly string[], top: number, fill: string) =>
    lines
      .map((line, row) =>
        drawText(line, { x, y: top + row * text.body * 1.5, size: text.body, fill }),
      )
      .join('');

  return drawPiece({
    width,
    height: Math.max(boardEnd, endingY + text.body * 1.5) + 24,
    label: `${GAME.white} against ${GAME.black}, ${GAME.event}, ${GAME.opening}. The last move is ${last.text}. ${GAME.ending.join(' ')}`,
    body: [
      drawCommand('play-the-next-move', screen),
      drawBoard(last.board, target, place),
      ...players,
      drawLines(factLines, factsY, COLORS.muted),
      drawScore(steps, x, scoreY, text.body),
      drawLines(GAME.ending, endingY, COLORS.foreground),
    ].join(''),
  });
}

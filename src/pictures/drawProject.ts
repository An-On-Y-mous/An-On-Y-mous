import { PROJECT } from '../constants/profile.constant.ts';
import type { Screen } from '../constants/screens.constant.ts';
import { COLORS } from '../constants/theme.constant.ts';
import { COMMAND_HEIGHT, drawCommand } from '../svg/drawCommand.ts';
import { drawPiece } from '../svg/drawPiece.ts';
import { drawText, wrapText } from '../svg/drawText.ts';
import { drawGuitar } from './drawGuitar.ts';

/** The one project on the page: what it is, and the tools it was built with. */
export function drawProject(screen: Screen): string {
  const { width, padding, text, name } = screen;
  const isPhone = name === 'phone';
  const guitar = { width: isPhone ? width - padding * 2 : 262, height: isPhone ? 120 : 172 };
  const textWidth = isPhone ? width - padding * 2 : width - padding * 2 - guitar.width - 40;
  let y = COMMAND_HEIGHT + (isPhone ? 20 : 48);
  const drawLines = (value: string, fill: string, gapAfter: number) => {
    const lines = wrapText(value, text.body, textWidth).map((line) => {
      const drawn = drawText(line, { x: padding, y, size: text.body, fill });
      y += text.body * 1.55;
      return drawn;
    });
    y += gapAfter;
    return lines.join('');
  };

  const title = drawText(PROJECT.name, { x: padding, y, size: text.title, weight: 700 });
  y += text.title + 10;
  const summary = drawLines(PROJECT.summary, COLORS.muted, 10);
  const tools = drawLines(PROJECT.tools.join(', '), COLORS.sand, 0);
  const guitarY = isPhone ? y + 8 : COMMAND_HEIGHT;

  return drawPiece({
    width,
    height: Math.max(y, guitarY + guitar.height) + 26,
    label: `${PROJECT.name}. ${PROJECT.summary}`,
    body: [
      drawCommand(PROJECT.command, screen),
      title,
      summary,
      tools,
      drawGuitar({ x: width - padding - guitar.width, y: guitarY, ...guitar }),
    ].join(''),
  });
}

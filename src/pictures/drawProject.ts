import { PROJECT } from '../constants/profile.constant.ts';
import type { Screen } from '../constants/screens.constant.ts';
import { COLORS } from '../constants/theme.constant.ts';
import { COMMAND_HEIGHT, drawCommand } from '../svg/drawCommand.ts';
import { drawPiece } from '../svg/drawPiece.ts';
import { drawText, measureText, wrapText } from '../svg/drawText.ts';
import { drawGuitar } from './drawGuitar.ts';

/** The arrow after the link text. */
const drawArrow = (x: number, y: number) =>
  `<path d="M${x} ${y}h14m-5-5 5 5-5 5" fill="none" stroke="${COLORS.foreground}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;

/** The one project on the page. The whole picture is a link to the live website. */
export function drawProject(screen: Screen): string {
  const { width, padding, text, name } = screen;
  const isPhone = name === 'phone';
  const guitar = { width: isPhone ? width - padding * 2 : 262, height: isPhone ? 120 : 172 };
  const textWidth = isPhone ? width - padding * 2 : width - padding * 2 - guitar.width - 40;
  let y = COMMAND_HEIGHT + 20;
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
  const tools = drawLines(PROJECT.tools.join(', '), COLORS.sand, 14);
  const action = drawText(PROJECT.action, { x: padding, y, size: text.body, weight: 700 });
  const arrow = drawArrow(padding + measureText(PROJECT.action, text.body) + 12, y - 5);
  const guitarY = isPhone ? y + 28 : COMMAND_HEIGHT;

  return drawPiece({
    width,
    height: Math.max(y, guitarY + guitar.height) + 26,
    label: `${PROJECT.name}. ${PROJECT.summary} ${PROJECT.action}`,
    body: [
      drawCommand(PROJECT.command, screen),
      title,
      summary,
      tools,
      action,
      arrow,
      drawGuitar({ x: width - padding - guitar.width, y: guitarY, ...guitar }),
    ].join(''),
  });
}

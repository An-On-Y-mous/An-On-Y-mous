import type { Screen } from '../constants/screens.constant.ts';
import { COLORS } from '../constants/theme.constant.ts';
import { drawText, measureText } from './drawText.ts';

/** Where the content below a command starts. */
export const COMMAND_HEIGHT = 74;

/** The heading of a section: a command typed into the terminal, with an optional note beside it. */
export function drawCommand(command: string, screen: Screen, note?: string): string {
  const { padding, width, text } = screen;
  const y = 48;
  const commandX = padding + measureText('~$ ', text.heading);
  return [
    drawText('~$', { x: padding, y, size: text.heading, fill: COLORS.sand }),
    drawText(command, { x: commandX, y, size: text.heading, weight: 700 }),
    note &&
      drawText(note, {
        x: width - padding,
        y,
        size: text.small,
        fill: COLORS.muted,
        anchor: 'end',
      }),
  ]
    .filter(Boolean)
    .join('');
}

import type { Screen } from '../constants/screens.constant.ts';
import { COLORS } from '../constants/theme.constant.ts';
import { CURSOR_MOTION, drawCursor } from '../svg/drawCursor.ts';
import { drawPiece } from '../svg/drawPiece.ts';
import { drawText, measureText } from '../svg/drawText.ts';

/** The bottom of the window: an empty prompt that waits for the visitor. */
export function drawClosing({ width, padding, text }: Screen): string {
  const cursorX = padding + measureText('~$ ', text.heading);
  return drawPiece({
    width,
    height: 72,
    isBottom: true,
    label: 'End of the page',
    motion: CURSOR_MOTION,
    body:
      drawText('~$', { x: padding, y: 40, size: text.heading, fill: COLORS.sand }) +
      drawCursor(cursorX, 40, text.heading),
  });
}

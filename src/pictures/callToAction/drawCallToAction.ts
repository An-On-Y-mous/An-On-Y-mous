import { CALL_TO_ACTION } from '../../constants/profile.constant.ts';
import type { Screen } from '../../constants/screens.constant.ts';
import { COLORS } from '../../constants/theme.constant.ts';
import { CURSOR_MOTION, drawCursor } from '../../svg/drawCursor.ts';
import { drawPiece } from '../../svg/drawPiece.ts';
import { drawText, measureText, wrapText } from '../../svg/drawText.ts';
import { animateIdeas } from './animateIdeas.ts';
import { drawSketch, SKETCH } from './drawSketch.ts';
import { IDEAS } from './ideas.constant.ts';

const LAYOUTS = {
  wide: { size: 34, line: 92, sketch: { x: 600, y: 50 }, text: 132, button: { width: 240 } },
  phone: { size: 23, line: 56, sketch: { x: 90, y: 86 }, text: 262, button: { width: 364 } },
} as const;
const BUTTON_HEIGHT = 48;
const LINE_HEIGHT = 23;

/** The command line that types one idea after the other. The cover hides what is not typed yet. */
function drawLine(x: number, y: number, size: number): string {
  const start = x + measureText(`~$ ${CALL_TO_ACTION.verb} `, size);
  const look = { y, size, weight: 700, hasFixedWidth: true } as const;
  const words = IDEAS.map((idea, index) => {
    const isHidden = index < IDEAS.length - 1;
    const text = drawText(idea.words, { ...look, x: start });
    return `<g class="idea${index}"${isHidden ? ' opacity="0"' : ''}>${text}</g>`;
  });
  const longest = Math.max(...IDEAS.map((idea) => measureText(idea.words, size)));
  const typed = measureText(IDEAS.at(-1)?.words ?? '', size).toFixed(1);
  return [
    drawText('~$', { ...look, x, fill: COLORS.sand }),
    drawText(CALL_TO_ACTION.verb, { ...look, x: x + measureText('~$ ', size) }),
    ...words,
    `<g class="cover" transform="translate(${typed} 0)"><rect x="${start.toFixed(1)}" y="${y - size}" width="${longest.toFixed(1)}" height="${(size * 1.4).toFixed(1)}" fill="${COLORS.background}"/>`,
    `${drawCursor(start + 3, y, size)}</g>`,
  ].join('');
}

function drawButton(x: number, y: number, width: number): string {
  return (
    `<rect x="${x}" y="${y}" width="${width}" height="${BUTTON_HEIGHT}" rx="6" fill="${COLORS.accent}"/>` +
    drawText(CALL_TO_ACTION.button, {
      x: x + width / 2,
      y: y + BUTTON_HEIGHT / 2 + 5.5,
      size: 16,
      weight: 700,
      fill: COLORS.background,
      anchor: 'middle',
    })
  );
}

/**
 * The end of the page: an invitation to write. The whole picture is one link to an email, because
 * GitHub can only link a whole picture.
 */
export function drawCallToAction({ name, width, padding, text }: Screen): string {
  const layout = LAYOUTS[name];
  const textWidth = name === 'phone' ? width - padding * 2 : layout.sketch.x - padding * 2;
  const lines = wrapText(CALL_TO_ACTION.text, text.body, textWidth);
  const buttonY = layout.text + (lines.length - 1) * LINE_HEIGHT + 26;
  const { x, y } = layout.sketch;
  return drawPiece({
    width,
    height: Math.max(buttonY + BUTTON_HEIGHT, y + SKETCH.height) + 44,
    isBottom: true,
    label: `${CALL_TO_ACTION.text} ${CALL_TO_ACTION.button}`,
    motion: CURSOR_MOTION + animateIdeas(IDEAS, measureText('a', layout.size)),
    body: [
      drawLine(padding, layout.line, layout.size),
      drawSketch(x, y),
      ...lines.map((value, row) =>
        drawText(value, {
          x: padding,
          y: layout.text + row * LINE_HEIGHT,
          size: text.body,
          fill: COLORS.muted,
        }),
      ),
      drawButton(padding, buttonY, layout.button.width),
    ].join(''),
  });
}

import { PROFILE } from '../../constants/profile.constant.ts';
import type { Screen } from '../../constants/screens.constant.ts';
import { COLORS } from '../../constants/theme.constant.ts';
import { drawCursor } from '../../svg/drawCursor.ts';
import { drawPiece } from '../../svg/drawPiece.ts';
import { drawText, escapeText, measureText } from '../../svg/drawText.ts';
import { buildLetterRows } from './buildLetterRows.ts';
import { LETTER_ROWS } from './letters.constant.ts';

const BAR_HEIGHT = 38;

/** The bar on top of the window: three dots and the command that writes the name. */
function drawTitleBar({ width, padding, name, text }: Screen): string {
  const dots = [COLORS.sand, COLORS.letterShade, COLORS.border].map(
    (color, index) => `<circle cx="${22 + index * 18}" cy="19.5" r="5" fill="${color}"/>`,
  );
  const title = name === 'wide' ? `${PROFILE.prompt} ./wordmark.sh --name` : './wordmark.sh --name';
  const x = name === 'wide' ? width / 2 : width - padding;
  const anchor = name === 'wide' ? 'middle' : 'end';
  return [
    `<path d="M1 ${BAR_HEIGHT}V12.5A11.5 11.5 0 0 1 12.5 1H${width - 12.5}A11.5 11.5 0 0 1 ${width - 1} 12.5V${BAR_HEIGHT}z" fill="${COLORS.bar}"/>`,
    `<path d="M1 ${BAR_HEIGHT}.5H${width - 1}" stroke="${COLORS.border}"/>`,
    ...dots,
    drawText(title, { x, y: 24, size: text.small - 0.5, fill: COLORS.muted, anchor }),
  ].join('');
}

interface RowsOptions {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly lineHeight: number;
}

/** Writes one word in big letters. `textLength` keeps the columns straight in every font. */
function drawLetterRows(word: string, { x, y, width, lineHeight }: RowsOptions): string {
  const { face, shade, columns } = buildLetterRows(word);
  const size = (width / columns / measureText('S', 1)).toFixed(2);
  const drawLayer = (rows: readonly string[], fill: string) =>
    rows
      .map((row, index) => {
        const first = row.search(/\S/);
        if (first < 0) return '';
        const signs = row.trim();
        const cell = width / columns;
        return `<text xml:space="preserve" x="${(x + first * cell).toFixed(2)}" y="${(y + index * lineHeight).toFixed(1)}" font-size="${size}" font-weight="700" fill="${fill}" textLength="${(signs.length * cell).toFixed(2)}">${escapeText(signs)}</text>`;
      })
      .join('');
  return drawLayer(shade, COLORS.letterShade) + drawLayer(face, COLORS.foreground);
}

/** The top of the window: the big name and, below it, what the owner does. */
export function drawWordmark(screen: Screen): string {
  const { width, padding, text, name } = screen;
  const isPhone = name === 'phone';
  const words = isPhone ? PROFILE.nameOnPhone : [PROFILE.name];
  const lineHeight = isPhone ? 9.6 : 11.4;
  const wordHeight = (LETTER_ROWS + 1) * lineHeight + 10;
  const top = BAR_HEIGHT + 44;
  const letterWidth = (width - padding * 2) / (words[0]?.length ?? 1);
  const letters = words.map((word, index) =>
    drawLetterRows(word, {
      x: (width - letterWidth * word.length) / 2,
      y: top + index * wordHeight,
      width: letterWidth * word.length,
      lineHeight,
    }),
  );
  const roleY = top + words.length * wordHeight + 24;
  const roleSize = isPhone ? 17 : 19;
  const roleWidth = measureText(PROFILE.role, roleSize);
  const role = drawText(PROFILE.role, {
    x: width / 2,
    y: roleY,
    size: roleSize,
    weight: 700,
    anchor: 'middle',
  });
  const cursor = drawCursor((width + roleWidth) / 2 + 6, roleY, roleSize);
  return drawPiece({
    width,
    height: Math.round(roleY + 26),
    isTop: true,
    label: `${PROFILE.name}. ${PROFILE.role}`,
    body: drawTitleBar(screen) + letters.join('') + role + cursor,
  });
}

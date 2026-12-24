import { PROFILE } from '../../constants/profile.constant.ts';
import type { Screen } from '../../constants/screens.constant.ts';
import { COLORS } from '../../constants/theme.constant.ts';
import { CURSOR_MOTION, drawCursor } from '../../svg/drawCursor.ts';
import { drawPiece } from '../../svg/drawPiece.ts';
import { drawText, escapeText, measureText } from '../../svg/drawText.ts';
import { buildLetterRows } from './buildLetterRows.ts';
import { BAR_HEIGHT, drawTitleBar } from './drawTitleBar.ts';
import { drawTyping, type WordPlace } from './drawTyping.ts';
import { LETTER_ROWS } from './letters.constant.ts';

const WORD_GAP = 10;

/** Writes one word in big letters. `textLength` keeps the columns straight in every font. */
function drawLetterRows(word: string, place: WordPlace, lineHeight: number): string {
  const { face, shade, columns } = buildLetterRows(word);
  const cell = place.width / columns;
  const size = (cell / measureText('S', 1)).toFixed(2);
  const drawRow = (row: string, index: number, fill: string) => {
    const first = row.search(/\S/);
    if (first < 0) return '';
    const signs = row.trim();
    const y = place.y + (index + 1) * lineHeight;
    return `<text xml:space="preserve" x="${(place.x + first * cell).toFixed(2)}" y="${y.toFixed(1)}" font-size="${size}" font-weight="700" fill="${fill}" textLength="${(signs.length * cell).toFixed(2)}">${escapeText(signs)}</text>`;
  };
  return [
    ...shade.map((row, index) => drawRow(row, index, COLORS.letterShade)),
    ...face.map((row, index) => drawRow(row, index, COLORS.foreground)),
  ].join('');
}

/** What the owner does, with the cursor behind it. */
function drawRole(center: number, y: number, size: number): string {
  const role = drawText(PROFILE.role, { x: center, y, size, weight: 700, anchor: 'middle' });
  return role + drawCursor(center + measureText(PROFILE.role, size) / 2 + 6, y, size);
}

/** The top of the window: the big name, typed out once, and the role below it. */
export function drawWordmark(screen: Screen): string {
  const { width, padding, name } = screen;
  const isPhone = name === 'phone';
  const words = isPhone ? PROFILE.nameOnPhone : [PROFILE.name];
  const lineHeight = isPhone ? 9.6 : 11.4;
  const height = (LETTER_ROWS + 1) * lineHeight;
  const letterWidth = (width - padding * 2) / (words[0]?.length ?? 1);
  const top = BAR_HEIGHT + 44 - lineHeight;
  const places = words.map((word, index) => ({
    x: (width - letterWidth * word.length) / 2,
    y: top + index * (height + WORD_GAP),
    width: letterWidth * word.length,
    height: height + 4,
    letters: word.length,
  }));
  const letters = words.map((word, index) => {
    const place = places[index];
    return place ? drawLetterRows(word, place, lineHeight) : '';
  });
  const typing = drawTyping(places);
  const roleY = Math.round(top + words.length * (height + WORD_GAP) + lineHeight + 24);
  return drawPiece({
    width,
    height: roleY + 26,
    isTop: true,
    label: `${PROFILE.name}. ${PROFILE.role}`,
    body: [
      drawTitleBar(screen),
      ...letters,
      typing.body,
      drawRole(width / 2, roleY, isPhone ? 17 : 19),
    ].join(''),
    motion: typing.motion + CURSOR_MOTION,
  });
}

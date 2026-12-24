import { LINKS, type ProfileLink } from '../constants/profile.constant.ts';
import { INNER_LINK_SHARE, OUTER_LINK_SHARE } from '../constants/page.constant.ts';
import type { Screen } from '../constants/screens.constant.ts';
import { COLORS } from '../constants/theme.constant.ts';
import { drawPiece } from '../svg/drawPiece.ts';
import { drawText, measureText } from '../svg/drawText.ts';

const LARGEST_TEXT = 15;
/** The empty space on each side of the text inside a button. */
const TEXT_MARGIN = 9;

/** Makes long names a little smaller, so every name fits its button. */
function fitTextSize(lines: readonly string[], space: number): number {
  const widest = Math.max(...lines.map((line) => measureText(line, 1)));
  return Math.min(LARGEST_TEXT, Math.floor((space / widest) * 2) / 2);
}

/**
 * One of the four links in a row. Each is its own picture, because GitHub can only link a whole
 * picture.
 */
export function drawLink(link: ProfileLink, screen: Screen): string {
  const isPhone = screen.name === 'phone';
  const height = isPhone ? 84 : 72;
  const index = LINKS.indexOf(link);
  const [isFirst, isLast] = [index === 0, index === LINKS.length - 1];
  const width = screen.width * (isFirst || isLast ? OUTER_LINK_SHARE : INNER_LINK_SHARE);
  const gap = isPhone ? 4 : 6;
  const left = isFirst ? screen.padding : gap;
  const right = width - (isLast ? screen.padding : gap);
  const lines = isPhone ? link.lines : [link.lines.join(' ')];
  const margin = isPhone ? 4 : TEXT_MARGIN;
  const size = Math.min(isPhone ? 11 : LARGEST_TEXT, fitTextSize(lines, right - left - margin * 2));
  const words = lines.map((line, row) =>
    drawText(line, {
      x: (left + right) / 2,
      y: height / 2 + size * 0.35 + (row - (lines.length - 1) / 2) * size * 1.4,
      size,
      weight: 700,
      anchor: 'middle',
    }),
  );
  const outline = `<rect x="${left}.5" y="12.5" width="${(right - left - 1).toFixed(1)}" height="${height - 25}" rx="6" fill="${COLORS.bar}" stroke="${COLORS.sand}"/>`;
  return drawPiece({
    width,
    height,
    hasLeftSide: isFirst,
    hasRightSide: isLast,
    label: link.lines.join(' '),
    body: outline + words.join(''),
  });
}

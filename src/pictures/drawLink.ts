import { LINKS, type ProfileLink } from '../constants/profile.constant.ts';
import type { Screen } from '../constants/screens.constant.ts';
import { COLORS } from '../constants/theme.constant.ts';
import { drawPiece } from '../svg/drawPiece.ts';
import { drawText } from '../svg/drawText.ts';

/** The outer pictures also hold the edge of the window. README.md gives the same shares. */
const OUTER_SHARE = 0.27;
const INNER_SHARE = 0.23;

/**
 * One of the four links in a row. Each is its own picture, because GitHub can only link a whole
 * picture. A link that is not ready yet gets a dashed outline and grey text.
 */
export function drawLink(link: ProfileLink, screen: Screen): string {
  const isPhone = screen.name === 'phone';
  const height = isPhone ? 84 : 72;
  const index = LINKS.indexOf(link);
  const [isFirst, isLast] = [index === 0, index === LINKS.length - 1];
  const width = screen.width * (isFirst || isLast ? OUTER_SHARE : INNER_SHARE);
  const gap = isPhone ? 4 : 6;
  const left = isFirst ? screen.padding : gap;
  const right = width - (isLast ? screen.padding : gap);
  const lines = isPhone ? link.lines : [link.lines.join(' ')];
  const size = isPhone ? 11.5 : link.isReady ? 15 : 12;
  const middle = height / 2 + size * 0.35;
  const words = lines.map((line, row) =>
    drawText(line, {
      x: (left + right) / 2,
      y: middle + (row - (lines.length - 1) / 2) * size * 1.4,
      size,
      weight: link.isReady ? 700 : 400,
      fill: link.isReady ? COLORS.foreground : COLORS.muted,
      anchor: 'middle',
    }),
  );
  const outline = `<rect x="${left}.5" y="12.5" width="${(right - left - 1).toFixed(1)}" height="${height - 25}" rx="6" fill="${link.isReady ? COLORS.bar : 'none'}" stroke="${link.isReady ? COLORS.sand : COLORS.border}"${link.isReady ? '' : ' stroke-dasharray="5 4"'}/>`;
  return drawPiece({
    width,
    height,
    hasLeftSide: isFirst,
    hasRightSide: isLast,
    label: link.lines.join(' '),
    body: outline + words.join(''),
  });
}

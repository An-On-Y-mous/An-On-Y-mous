import { COLORS, FONT } from '../constants/theme.constant.ts';
import { escapeText } from './drawText.ts';

const CORNER = 12;

export interface Piece {
  readonly width: number;
  readonly height: number;
  /** What the picture says, for screen readers. */
  readonly label: string;
  readonly body: string;
  /**
   * The CSS animations. Visitors who turned motion off never get them, so the picture without them
   * must be complete.
   */
  readonly motion?: string;
  readonly isTop?: boolean;
  readonly isBottom?: boolean;
  readonly hasLeftSide?: boolean;
  readonly hasRightSide?: boolean;
}

/** The outline of one piece: only the outer sides of the window get a line and round corners. */
function drawFrame(piece: Piece): string {
  const { width, height, isTop, isBottom, hasLeftSide = true, hasRightSide = true } = piece;
  const [right, bottom] = [width - 0.5, height - 0.5];
  const top = isTop ? CORNER : 0;
  const end = isBottom ? height - CORNER : height;
  const lines = [
    hasLeftSide && `M0.5 ${top}V${end}`,
    hasRightSide && `M${right} ${top}V${end}`,
    isTop &&
      `M0.5 ${CORNER}A11.5 11.5 0 0 1 12 0.5H${width - 12}A11.5 11.5 0 0 1 ${right} ${CORNER}`,
    isBottom &&
      `M0.5 ${end}A11.5 11.5 0 0 0 12 ${bottom}H${width - 12}A11.5 11.5 0 0 0 ${right} ${end}`,
  ];
  return `<path d="${lines.filter(Boolean).join('')}" fill="none" stroke="${COLORS.border}"/>`;
}

function drawBackground({ width, height, isTop, isBottom }: Piece): string {
  if (!isTop && !isBottom)
    return `<rect width="${width}" height="${height}" fill="${COLORS.background}"/>`;
  const y = isTop ? 0 : -CORNER;
  return `<rect y="${y}" width="${width}" height="${height + CORNER}" rx="${CORNER}" fill="${COLORS.background}"/>`;
}

/**
 * Draws one piece of the terminal window as a complete SVG file.
 * The pieces stand on top of each other without a gap, so the page looks like one long window.
 * Browsers round the size of a picture to whole pixels. Without `preserveAspectRatio` that leaves a
 * thin light line between two pieces.
 */
export function drawPiece(piece: Piece): string {
  const { width, height, label, body, motion } = piece;
  const name = escapeText(label);
  const style = motion
    ? `<style>@media (prefers-reduced-motion:no-preference){${motion}}</style>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="${name}" font-family="${FONT}"><title>${name}</title>${style}${drawBackground(piece)}${body}${drawFrame(piece)}</svg>\n`;
}

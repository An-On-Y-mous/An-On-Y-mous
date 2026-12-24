import { COLORS } from '../constants/theme.constant.ts';

const STRINGS = 6;
/** The string that sounds, counted from the top. */
const PLUCKED = 3;

interface GuitarPlace {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/** A string in motion: two mirrored waves that share their still points. */
function drawPluckedString(x: number, y: number, width: number): string {
  const wave = width / 4;
  const draw = (lift: number, opacity: number) => {
    const bows = Array.from({ length: 4 }, (_, index) => {
      const height = index % 2 === 0 ? lift : -lift;
      return `q${wave / 2} ${height} ${wave} 0`;
    });
    return `<path d="M${x} ${y}${bows.join('')}" fill="none" stroke="${COLORS.accent}" stroke-width="2" opacity="${opacity}"/>`;
  };
  return draw(13, 1) + draw(-13, 0.45);
}

/**
 * Six guitar strings over the sound hole, with one of them ringing. The real website introduces
 * the studio's services with the strings of a guitar.
 */
export function drawGuitar({ x, y, width, height }: GuitarPlace): string {
  const [middleX, middleY] = [x + width * 0.42, y + height / 2];
  const radius = height * 0.42;
  const spacing = (height * 0.62) / (STRINGS - 1);
  const top = middleY - (spacing * (STRINGS - 1)) / 2;
  const bridgeX = x + width - 22;
  const rings = [1.16, 1.09].map(
    (share) =>
      `<circle cx="${middleX}" cy="${middleY}" r="${(radius * share).toFixed(1)}" fill="none" stroke="${COLORS.border}" stroke-width="2"/>`,
  );
  const strings = Array.from({ length: STRINGS }, (_, index) => {
    const lineY = Number((top + index * spacing).toFixed(1));
    if (index === PLUCKED) return drawPluckedString(x, lineY, bridgeX - x);
    return `<path d="M${x} ${lineY}H${bridgeX}" stroke="${COLORS.sand}" stroke-width="${(2.4 - index * 0.28).toFixed(2)}"/>`;
  });
  const pins = Array.from(
    { length: STRINGS },
    (_, index) =>
      `<circle cx="${bridgeX + 7}" cy="${(top + index * spacing).toFixed(1)}" r="2.6" fill="${COLORS.background}"/>`,
  );
  return [
    ...rings,
    `<circle cx="${middleX}" cy="${middleY}" r="${radius.toFixed(1)}" fill="${COLORS.bar}" stroke="${COLORS.sand}" stroke-width="1.5"/>`,
    `<rect x="${bridgeX}" y="${(top - 12).toFixed(1)}" width="15" height="${(spacing * 5 + 24).toFixed(1)}" rx="4" fill="${COLORS.sand}"/>`,
    ...strings,
    ...pins,
  ].join('');
}

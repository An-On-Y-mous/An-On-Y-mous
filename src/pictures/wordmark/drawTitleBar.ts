import { PROFILE } from '../../constants/profile.constant.ts';
import type { Screen } from '../../constants/screens.constant.ts';
import { COLORS } from '../../constants/theme.constant.ts';
import { drawText } from '../../svg/drawText.ts';

export const BAR_HEIGHT = 38;

const COMMAND = './wordmark.sh --name';

/** The bar on top of the window: three dots and the command that writes the name. */
export function drawTitleBar({ width, padding, name, text }: Screen): string {
  const isPhone = name === 'phone';
  const dots = [COLORS.sand, COLORS.letterShade, COLORS.border].map(
    (color, index) => `<circle cx="${22 + index * 18}" cy="19.5" r="5" fill="${color}"/>`,
  );
  const title = drawText(isPhone ? COMMAND : `${PROFILE.prompt} ${COMMAND}`, {
    x: isPhone ? width - padding : width / 2,
    y: 24,
    size: text.small - 0.5,
    fill: COLORS.muted,
    anchor: isPhone ? 'end' : 'middle',
  });
  return [
    `<path d="M1 ${BAR_HEIGHT}V12.5A11.5 11.5 0 0 1 12.5 1H${width - 12.5}A11.5 11.5 0 0 1 ${width - 1} 12.5V${BAR_HEIGHT}z" fill="${COLORS.bar}"/>`,
    `<path d="M1 ${BAR_HEIGHT}.5H${width - 1}" stroke="${COLORS.border}"/>`,
    ...dots,
    title,
  ].join('');
}

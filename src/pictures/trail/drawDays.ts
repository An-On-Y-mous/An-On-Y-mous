import { type Screen, SCREENS } from '../../constants/screens.constant.ts';
import { COLORS, FONT } from '../../constants/theme.constant.ts';
import type { Contributions, Day } from '../../contributions/readContributions.ts';
import { COMMAND_HEIGHT, drawCommand } from '../../svg/drawCommand.ts';
import { drawText, measureText } from '../../svg/drawText.ts';
import { buildGrid, type Grid } from './buildGrid.ts';
import { drawEmptyDay, drawFullDay, drawSquare } from './drawDay.ts';
import { drawMonths } from './drawMonths.ts';

const TIP = { size: 13, height: 28, gap: 7 } as const;
const DATE = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });

/**
 * Hides the count of every day until the mouse is on it, and picks the layout. The layout depends on
 * the shape of the window, because phones report a false width for a picture without a page.
 */
const STYLE = [
  '.tip{opacity:0;pointer-events:none}.day{cursor:pointer}.day:hover .tip{opacity:1}',
  '.phone{display:none}@media(orientation:portrait){.wide{display:none}.phone{display:inline}}',
].join('');

function describeDay({ count, date }: Day): string {
  const amount = count === 0 ? 'No' : count.toLocaleString('en-US');
  return `${amount} contribution${count === 1 ? '' : 's'} on ${DATE.format(new Date(date))}`;
}

/** An invisible square that reacts to the mouse, with the count that appears above it. */
function drawHover(day: Day, grid: Grid, { width, padding }: Screen): string {
  const { x, y } = grid.place(day);
  const text = describeDay(day);
  const tipWidth = Math.round(measureText(text, TIP.size) + 22);
  const middle = x + grid.cell / 2 - tipWidth / 2;
  const left = Math.round(Math.min(Math.max(middle, padding), width - padding - tipWidth));
  const top = Math.round(y - TIP.height - TIP.gap);
  const outline = drawSquare(day, grid, 'none', ` stroke="${COLORS.accent}" stroke-width="1.5"`);
  const box = `<rect x="${left}" y="${top}" width="${tipWidth}" height="${TIP.height}" rx="5" fill="${COLORS.foreground}"/>`;
  const words = drawText(text, {
    x: left + tipWidth / 2,
    y: top + 18.5,
    size: TIP.size,
    fill: COLORS.background,
    anchor: 'middle',
  });
  const size = grid.pitch.toFixed(1);
  return `<g class="day"><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" fill="transparent"/><g class="tip">${outline}${box}${words}</g></g>`;
}

function drawLayout({ year, total, days }: Contributions, screen: Screen): string {
  const { name, width, padding, text } = screen;
  // Room between the heading and the first row, so a count never covers the heading
  const grid = buildGrid(screen, days, COMMAND_HEIGHT + TIP.height);
  const y = Math.round(grid.bottom) + 12;
  const hint = `${name === 'phone' ? 'Tap' : 'Point at'} a day to see its count. ${total.toLocaleString('en-US')} in total.`;
  return [
    `<svg class="${name}" width="100%" height="100%" viewBox="0 0 ${width} ${y + 24}">`,
    drawCommand(`contributions-${year}`, screen),
    ...days.map((day) => drawEmptyDay(day, grid) + drawFullDay(day, grid)),
    drawMonths(days, grid),
    drawText(hint, { x: padding, y, size: text.small, fill: COLORS.muted }),
    ...days.filter((day) => !day.isFuture).map((day) => drawHover(day, grid, screen)),
    '</svg>',
  ].join('');
}

/**
 * The year as a page of its own. GitHub shows pictures without hover, but the same file opened in
 * the browser reacts to the mouse, so the trail links to it. It needs no script.
 */
export function drawDays(contributions: Contributions): string {
  const layouts = SCREENS.map((screen) => drawLayout(contributions, screen));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" font-family="${FONT}"><title>My contributions in ${contributions.year}</title><style>${STYLE}</style><rect width="100%" height="100%" fill="${COLORS.background}"/>${layouts.join('')}</svg>\n`;
}

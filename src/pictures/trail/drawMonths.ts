import { COLORS } from '../../constants/theme.constant.ts';
import type { Day } from '../../contributions/readContributions.ts';
import { drawText } from '../../svg/drawText.ts';
import type { Grid } from './buildGrid.ts';

const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const TEXT_SIZE = 12;

/**
 * Writes the name of each month below its first week, with the contributions of that month.
 * GitHub shows a picture without hover, so this is the number a visitor can read right away.
 */
export function drawMonths(days: readonly Day[], grid: Grid): string {
  return MONTHS.map((name, index) => {
    const own = days.filter(({ month }) => month === index + 1);
    const first = own[0];
    if (!first) return '';
    const x = Number(grid.place(first).x.toFixed(1));
    const y = Math.round(grid.getDaysEnd(grid.locate(first).row)) + 13;
    const total = own.reduce((sum, { count }) => sum + count, 0);
    const label = drawText(name, { x, y, size: TEXT_SIZE, fill: COLORS.muted });
    if (first.isFuture) return label;
    return label + drawText(String(total), { x, y: y + 16, size: TEXT_SIZE, weight: 700 });
  }).join('');
}

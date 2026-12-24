import { COLORS, DAY_SHADES } from '../../constants/theme.constant.ts';
import type { Day } from '../../contributions/readContributions.ts';
import type { Grid } from './buildGrid.ts';

/** A day as a square. `extra` takes more attributes, like a class. */
export function drawSquare(day: Day, grid: Grid, fill: string, extra = ''): string {
  const { x, y } = grid.place(day);
  const size = grid.cell.toFixed(1);
  return `<rect${extra} x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" rx="${(grid.cell * 0.22).toFixed(1)}" fill="${fill}"/>`;
}

/** The square below every day. The days that are still to come are almost invisible. */
export const drawEmptyDay = (day: Day, grid: Grid): string =>
  drawSquare(day, grid, day.isFuture ? COLORS.futureDay : COLORS.emptyDay);

/** The lit square of a day with contributions, or nothing for a day without any. */
export function drawFullDay(day: Day, grid: Grid, extra?: string): string {
  const shade = DAY_SHADES[day.level - 1];
  return shade ? drawSquare(day, grid, shade, extra) : '';
}

import type { Day } from '../../contributions/readContributions.ts';
import type { Grid } from './buildGrid.ts';

/** The snake goes down one week and up the next, so it visits every day without jumping. */
export function buildRoute(days: readonly Day[], { locate }: Grid): Day[] {
  return days.toSorted((first, second) => {
    const [one, other] = [locate(first), locate(second)];
    if (one.row !== other.row) return one.row - other.row;
    if (one.column !== other.column) return one.column - other.column;
    const isDown = one.column % 2 === 0;
    return isDown ? first.weekday - second.weekday : second.weekday - first.weekday;
  });
}

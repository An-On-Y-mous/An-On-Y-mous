import type { Day } from '../../contributions/readContributions.ts';

/** The snake goes down one week and up the next, so it visits every day without jumping. */
export function buildRoute(days: readonly Day[]): Day[] {
  return days.toSorted((first, second) => {
    if (first.week !== second.week) return first.week - second.week;
    const isDown = first.week % 2 === 0;
    return isDown ? first.weekday - second.weekday : second.weekday - first.weekday;
  });
}

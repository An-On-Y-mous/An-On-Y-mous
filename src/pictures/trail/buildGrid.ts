import type { Screen } from '../../constants/screens.constant.ts';
import type { Day } from '../../contributions/readContributions.ts';
import { COMMAND_HEIGHT } from '../../svg/drawCommand.ts';

export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface Grid {
  /** The width of a day together with the space after it. */
  readonly pitch: number;
  /** The width of a day. */
  readonly cell: number;
  /** Where the last row of days ends. */
  readonly bottom: number;
  readonly place: (day: Day) => Point;
}

/** Works out where each day goes. On a phone the year takes two rows, so the days stay large. */
export function buildGrid({ width, padding, name }: Screen, days: readonly Day[]): Grid {
  const weeks = Math.max(...days.map((day) => day.week)) + 1;
  const weeksPerRow = name === 'phone' ? Math.ceil(weeks / 2) : weeks;
  const pitch = (width - padding * 2) / weeksPerRow;
  const rowHeight = pitch * 7 + 18;
  return {
    pitch,
    cell: pitch * 0.8,
    bottom: COMMAND_HEIGHT + Math.ceil(weeks / weeksPerRow) * rowHeight,
    place: ({ week, weekday }) => ({
      x: padding + (week % weeksPerRow) * pitch,
      y: COMMAND_HEIGHT + Math.floor(week / weeksPerRow) * rowHeight + weekday * pitch,
    }),
  };
}

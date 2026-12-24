import type { Screen } from '../../constants/screens.constant.ts';
import type { Day } from '../../contributions/readContributions.ts';
import { COMMAND_HEIGHT } from '../../svg/drawCommand.ts';

/** The space below the days for the name and the total of each month. */
const MONTHS_HEIGHT = 50;

export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface Grid {
  /** The width of a day together with the space after it. */
  readonly pitch: number;
  /** The width of a day. */
  readonly cell: number;
  /** Where the last row ends, with its months. */
  readonly bottom: number;
  readonly locate: (day: Day) => { readonly row: number; readonly column: number };
  readonly place: (day: Day) => Point;
  /** Where the days of a row end and its months begin. */
  readonly getDaysEnd: (row: number) => number;
}

/**
 * Works out where each day goes. On a phone the year takes two rows of six months, so the days stay
 * large. A week that belongs to both halves is split between the rows.
 */
export function buildGrid(
  { width, padding, name }: Screen,
  days: readonly Day[],
  top = COMMAND_HEIGHT,
): Grid {
  const monthsPerRow = name === 'phone' ? 6 : 12;
  const getRow = ({ month }: Day) => Math.floor((month - 1) / monthsPerRow);
  const getFirstWeek = (row: number) => days.find((day) => getRow(day) === row)?.week ?? 0;
  const firstWeeks = Array.from({ length: 12 / monthsPerRow }, (_, row) => getFirstWeek(row));
  const locate = (day: Day) => {
    const row = getRow(day);
    return { row, column: day.week - (firstWeeks[row] ?? 0) };
  };
  const columns = Math.max(...days.map((day) => locate(day).column)) + 1;
  const pitch = (width - padding * 2) / columns;
  const rowHeight = pitch * 7 + MONTHS_HEIGHT;
  return {
    pitch,
    cell: pitch * 0.8,
    bottom: top + firstWeeks.length * rowHeight,
    locate,
    place: (day) => {
      const { row, column } = locate(day);
      return { x: padding + column * pitch, y: top + row * rowHeight + day.weekday * pitch };
    },
    getDaysEnd: (row) => top + row * rowHeight + pitch * 7,
  };
}

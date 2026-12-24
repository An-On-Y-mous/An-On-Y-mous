export interface Day {
  /** Year, month and day, like 2026-12-25. */
  readonly date: string;
  /** 1 is January. */
  readonly month: number;
  /** GitHub sends the whole year, so the days after today are in it too. */
  readonly isFuture: boolean;
  readonly count: number;
  /** 0 is a day without contributions, 4 is one of the busiest. */
  readonly level: number;
  /** The column in the picture, and the row: 0 is Sunday. */
  readonly week: number;
  readonly weekday: number;
}

export interface Contributions {
  readonly year: string;
  readonly total: number;
  readonly days: readonly Day[];
}

const LEVELS = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

/** Follows a path of names into unknown data and gives undefined when a part is missing. */
const readPath = (data: unknown, path: readonly string[]): unknown =>
  path.reduce<unknown>((value, key) => (isRecord(value) ? value[key] : undefined), data);

function readDay(value: unknown, week: number, today: string): Day {
  const [date, count, level, weekday] = [
    readPath(value, ['date']),
    readPath(value, ['contributionCount']),
    LEVELS.indexOf(String(readPath(value, ['contributionLevel']))),
    readPath(value, ['weekday']),
  ];
  if (typeof date !== 'string' || typeof count !== 'number' || typeof weekday !== 'number') {
    throw new Error('GitHub sent a day in an unknown form');
  }
  if (level < 0) throw new Error(`GitHub sent an unknown level for ${date}`);
  const month = Number(date.slice(5, 7));
  return { date, month, isFuture: date > today, count, level, week, weekday };
}

/**
 * Reads GitHub's answer to `contributions.graphql`. It checks every value, so a change at GitHub
 * stops the daily update and the last good picture stays online.
 */
export function readContributions(answer: string, today: string): Contributions {
  const data: unknown = JSON.parse(answer);
  const base = ['data', 'user', 'contributionsCollection', 'contributionCalendar'];
  const total = readPath(data, [...base, 'totalContributions']);
  const weeks = readPath(data, [...base, 'weeks']);
  if (typeof total !== 'number' || !Array.isArray(weeks) || weeks.length === 0) {
    throw new Error('GitHub sent no contribution year');
  }
  const days = weeks.flatMap((week: unknown, index) => {
    const list = readPath(week, ['contributionDays']);
    if (!Array.isArray(list)) throw new Error('GitHub sent a week without days');
    return list.map((day: unknown) => readDay(day, index, today));
  });
  const year = days[0]?.date.slice(0, 4);
  if (!year) throw new Error('GitHub sent a year without days');
  return { year, total, days };
}

/**
 * Picks the year the page shows. A new year is almost empty at first, so the last one stays until
 * 31 January. `today` is a date like 2026-12-25.
 */
export function pickYear(today: string): string {
  const [year = '', month] = today.split('-');
  return month === '01' ? String(Number(year) - 1) : year;
}

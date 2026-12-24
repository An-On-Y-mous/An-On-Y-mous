import type { Screen } from '../../constants/screens.constant.ts';
import { COLORS } from '../../constants/theme.constant.ts';
import type { Contributions } from '../../contributions/readContributions.ts';
import { drawCommand } from '../../svg/drawCommand.ts';
import { drawPiece } from '../../svg/drawPiece.ts';
import { drawText } from '../../svg/drawText.ts';
import { buildGrid } from './buildGrid.ts';
import { buildRoute } from './buildRoute.ts';
import { drawEmptyDay, drawFullDay } from './drawDay.ts';
import { drawMonths } from './drawMonths.ts';
import { drawSnake, SECONDS_PER_DAY } from './drawSnake.ts';

/** How long an eaten day stays gone, and how long it takes to grow back, in seconds. */
const GONE = 5;
const REGROW = 1.5;

/** The CSS that empties a day when the snake arrives and lets it grow back behind the snake. */
function buildEatMotion(seconds: number): string {
  const share = (time: number) => ((time / seconds) * 100).toFixed(2);
  return `.day{animation:eat ${seconds.toFixed(3)}s linear infinite}@keyframes eat{0%,${share(GONE)}%{opacity:0}${share(GONE + REGROW)}%,99.9%{opacity:1}100%{opacity:0}}`;
}

/** One year of contributions, with a snake that eats its way through them. */
export function drawTrail({ year, total, days }: Contributions, screen: Screen): string {
  const { width, padding, text, name } = screen;
  const isPhone = name === 'phone';
  const grid = buildGrid(screen, days);
  const route = buildRoute(days, grid);
  const seconds = (route.length - 1) * SECONDS_PER_DAY;
  const snake = drawSnake(route.map(grid.place), grid);

  const full = route.map((day, index) => {
    // A negative delay, so a day that the snake reaches late is full until then
    const delay = (index * SECONDS_PER_DAY - seconds).toFixed(2);
    return drawFullDay(day, grid, ` class="day" style="animation-delay:${delay}s"`);
  });

  const note = `${total.toLocaleString('en-US')} contributions in ${year}`;
  const notes = [
    ...(isPhone ? [{ value: note, fill: COLORS.muted, isUnderlined: false }] : []),
    {
      value: `${isPhone ? 'Tap' : 'Click'} to see the count of every day`,
      fill: COLORS.sand,
      isUnderlined: true,
    },
  ];
  const y = Math.round(grid.bottom) + 12;
  return drawPiece({
    width,
    height: y + (notes.length - 1) * 26 + 14,
    label: `Contribution trail. ${note}`,
    body: [
      drawCommand('contribution-trail', screen, isPhone ? undefined : note),
      ...route.map((day) => drawEmptyDay(day, grid)),
      ...full,
      snake.body,
      drawMonths(days, grid),
      ...notes.map(({ value, ...look }, row) =>
        drawText(value, { x: padding, y: y + row * 26, size: text.small, ...look }),
      ),
    ].join(''),
    motion: buildEatMotion(seconds) + snake.motion,
  });
}

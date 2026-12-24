import type { Contributions, Day } from '../../contributions/readContributions.ts';
import type { Screen } from '../../constants/screens.constant.ts';
import { COLORS, DAY_SHADES } from '../../constants/theme.constant.ts';
import { drawCommand } from '../../svg/drawCommand.ts';
import { drawPiece } from '../../svg/drawPiece.ts';
import { drawText } from '../../svg/drawText.ts';
import { buildGrid, type Grid } from './buildGrid.ts';
import { buildRoute } from './buildRoute.ts';
import { drawSnake, SECONDS_PER_DAY } from './drawSnake.ts';

/** How long an eaten day stays gone, and how long it takes to grow back, in seconds. */
const GONE = 5;
const REGROW = 1.5;

/** A day as a square. Every day gets an empty one, and a day with contributions a second one. */
function drawDay(day: Day, grid: Grid, fill: string, extra = ''): string {
  const { x, y } = grid.place(day);
  const size = grid.cell.toFixed(1);
  return `<rect${extra} x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${size}" rx="${(grid.cell * 0.22).toFixed(1)}" fill="${fill}"/>`;
}

/** The CSS that empties a day when the snake arrives and lets it grow back behind the snake. */
function buildEatMotion(seconds: number): string {
  const share = (time: number) => ((time / seconds) * 100).toFixed(2);
  return `.day{animation:eat ${seconds.toFixed(3)}s linear infinite}@keyframes eat{0%,${share(GONE)}%{opacity:0}${share(GONE + REGROW)}%,99.9%{opacity:1}100%{opacity:0}}`;
}

/** The last year of contributions, with a snake that eats its way through it. */
export function drawTrail({ total, days }: Contributions, screen: Screen): string {
  const { width, padding, text, name } = screen;
  const isPhone = name === 'phone';
  const route = buildRoute(days);
  const grid = buildGrid(screen, days);
  const seconds = (route.length - 1) * SECONDS_PER_DAY;
  const snake = drawSnake(route.map(grid.place), grid);

  const empty = route.map((day) => drawDay(day, grid, COLORS.emptyDay));
  const full = route.map((day, index) => {
    const shade = DAY_SHADES[day.level - 1];
    // A negative delay, so a day that the snake reaches late is full until then
    const delay = (index * SECONDS_PER_DAY - seconds).toFixed(2);
    return shade ? drawDay(day, grid, shade, ` class="day" style="animation-delay:${delay}s"`) : '';
  });

  const note = `${total.toLocaleString('en-US')} contributions in the last year`;
  const { bottom } = grid;
  return drawPiece({
    width,
    height: Math.round(bottom + (isPhone ? 26 : 4)),
    label: `Contribution trail. ${note}`,
    body: [
      drawCommand('contribution-trail', screen, isPhone ? undefined : note),
      ...empty,
      ...full,
      snake.body,
      isPhone
        ? drawText(note, { x: padding, y: bottom + 6, size: text.small, fill: COLORS.muted })
        : '',
    ].join(''),
    motion: buildEatMotion(seconds) + snake.motion,
  });
}

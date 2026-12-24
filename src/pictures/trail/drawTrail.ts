import type { Contributions, Day } from '../../contributions/readContributions.ts';
import type { Screen } from '../../constants/screens.constant.ts';
import { COLORS, DAY_SHADES } from '../../constants/theme.constant.ts';
import { COMMAND_HEIGHT, drawCommand } from '../../svg/drawCommand.ts';
import { drawPiece } from '../../svg/drawPiece.ts';
import { drawText } from '../../svg/drawText.ts';
import { buildRoute } from './buildRoute.ts';

const SNAKE_LENGTH = 7;
/** Where the snake is in the still picture, as a share of the year. */
const STILL_POSITION = 0.62;

interface Grid {
  readonly weeksPerRow: number;
  readonly pitch: number;
  readonly cell: number;
  readonly rowHeight: number;
}

/** On a phone the year takes two rows, so the days stay large enough to see. */
function buildGrid({ width, padding, name }: Screen, weeks: number): Grid {
  const weeksPerRow = name === 'phone' ? Math.ceil(weeks / 2) : weeks;
  const pitch = (width - padding * 2) / weeksPerRow;
  return { weeksPerRow, pitch, cell: pitch * 0.8, rowHeight: pitch * 7 + 18 };
}

const placeDay = ({ week, weekday }: Day, grid: Grid, padding: number) => ({
  x: padding + (week % grid.weeksPerRow) * grid.pitch,
  y: COMMAND_HEIGHT + Math.floor(week / grid.weeksPerRow) * grid.rowHeight + weekday * grid.pitch,
});

function drawHead(x: number, y: number, cell: number): string {
  const eye = (share: number) =>
    `<circle cx="${(x + cell * share).toFixed(1)}" cy="${(y + cell * 0.45).toFixed(1)}" r="${(cell * 0.11).toFixed(1)}" fill="${COLORS.background}"/>`;
  return eye(0.3) + eye(0.7);
}

/** The last year of contributions, with a snake that eats its way through it. */
export function drawTrail({ total, days }: Contributions, screen: Screen): string {
  const { width, padding, text, name } = screen;
  const route = buildRoute(days);
  const weeks = Math.max(...days.map((day) => day.week)) + 1;
  const grid = buildGrid(screen, weeks);
  const head = Math.round(route.length * STILL_POSITION);
  const radius = (grid.cell * 0.22).toFixed(1);

  const cells = route.map((day, index) => {
    const { x, y } = placeDay(day, grid, padding);
    const age = head - index;
    const isSnake = age >= 0 && age < SNAKE_LENGTH;
    const shade = day.level === 0 ? COLORS.emptyDay : DAY_SHADES[day.level - 1];
    const fill = isSnake ? COLORS.accent : shade;
    const opacity = isSnake ? ` opacity="${(1 - age * 0.11).toFixed(2)}"` : '';
    const day_ = `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${grid.cell.toFixed(1)}" height="${grid.cell.toFixed(1)}" rx="${radius}" fill="${fill}"${opacity}/>`;
    return age === 0 ? day_ + drawHead(x, y, grid.cell) : day_;
  });

  const rows = Math.ceil(weeks / grid.weeksPerRow);
  const bottom = COMMAND_HEIGHT + rows * grid.rowHeight;
  const note = `${total.toLocaleString('en-US')} contributions in the last year`;
  const isPhone = name === 'phone';
  return drawPiece({
    width,
    height: bottom + (isPhone ? 26 : 4),
    label: `Contribution trail. ${note}`,
    body: [
      drawCommand('contribution-trail', screen, isPhone ? undefined : note),
      ...cells,
      isPhone &&
        drawText(note, { x: padding, y: bottom + 6, size: text.small, fill: COLORS.muted }),
    ]
      .filter(Boolean)
      .join(''),
  });
}

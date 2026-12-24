import { COLORS } from '../../constants/theme.constant.ts';
import type { Grid, Point } from './buildGrid.ts';

const SNAKE_LENGTH = 7;
export const SECONDS_PER_DAY = 0.075;
/** Where the snake lies when motion is off, as a share of the year. */
const STILL_POSITION = 0.62;

/** Tells whether two days are far apart, which happens where the year goes on in the next row. */
const isJump = (from: Point, to: Point, pitch: number) =>
  Math.hypot(to.x - from.x, to.y - from.y) > pitch * 2;

/** Tells whether the snake keeps its direction in a point, so the point can be left out. */
const isStraight = (before: Point, point: Point, after: Point) =>
  Math.abs(point.x - before.x - (after.x - point.x)) < 0.01 &&
  Math.abs(point.y - before.y - (after.y - point.y)) < 0.01;

/**
 * Writes the way of the snake as CSS steps. Only the corners are needed. At both ends of the year,
 * and where it changes rows, the snake is hidden for a moment instead of flying over the picture.
 */
function buildKeyframes(route: readonly Point[], pitch: number): string {
  const last = route.length - 1;
  const step = (index: number, { x, y }: Point, opacity?: number) =>
    `${((index / last) * 100).toFixed(3)}%{transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px)${opacity === undefined ? '' : `;opacity:${opacity}`}}`;
  const steps = route.flatMap((point, index) => {
    const [before, after] = [route[index - 1], route[index + 1]];
    if (!before) return [step(0, point, 0), step(0.5, point, 1)];
    if (!after) return [step(last - 0.5, point, 1), step(last, point, 0)];
    if (isJump(point, after, pitch)) {
      return [step(index, point, 1), step(index + 0.1, point, 0), step(index + 0.9, after, 0)];
    }
    if (isJump(before, point, pitch)) return [step(index, point, 1)];
    return isStraight(before, point, after) ? [] : [step(index, point)];
  });
  return `@keyframes crawl{${steps.join('')}}`;
}

function drawEyes(cell: number): string {
  const drawEye = (share: number) =>
    `<circle cx="${(cell * share).toFixed(1)}" cy="${(cell * 0.45).toFixed(1)}" r="${(cell * 0.11).toFixed(1)}" fill="${COLORS.background}"/>`;
  return drawEye(0.3) + drawEye(0.7);
}

/** The orange snake. Every part goes the same way, each one day behind the part before it. */
export function drawSnake(route: readonly Point[], grid: Grid): { body: string; motion: string } {
  const seconds = (route.length - 1) * SECONDS_PER_DAY;
  const still = Math.round(route.length * STILL_POSITION);
  const size = grid.cell.toFixed(1);
  const parts = Array.from({ length: SNAKE_LENGTH }, (_, age) => {
    const { x, y } = route[Math.max(still - age, 0)] ?? { x: 0, y: 0 };
    const delay = (age * SECONDS_PER_DAY - (age === 0 ? 0 : seconds)).toFixed(3);
    return `<g class="snake" style="animation-delay:${delay}s" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect width="${size}" height="${size}" rx="${(grid.cell * 0.22).toFixed(1)}" fill="${COLORS.accent}" opacity="${(1 - age * 0.11).toFixed(2)}"/>${age === 0 ? drawEyes(grid.cell) : ''}</g>`;
  });
  return {
    body: parts.reverse().join(''),
    motion: `.snake{animation:crawl ${seconds.toFixed(3)}s linear infinite}${buildKeyframes(route, grid.pitch)}`,
  };
}

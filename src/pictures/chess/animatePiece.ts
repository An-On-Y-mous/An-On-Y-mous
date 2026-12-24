import { getLastSquare, type TrackedPiece } from '../../chess/trackPieces.ts';
import { createAnimation, type Hold } from '../../svg/createAnimation.ts';
import { type BoardPlace, placeSquare } from './drawBoard.ts';
import type { Timeline } from './gameTimeline.ts';

const SLIDE_EASING = 'cubic-bezier(0.77,0,0.175,1)';
/** How long it takes to turn orange, or back to the own colour. */
const TINT = 150;

/**
 * Slides a piece from square to square. The picture shows every piece on its last square, so each
 * state is the distance from there. The way back to the start is a jump while nothing is visible.
 */
export function animateSlide(
  name: string,
  piece: TrackedPiece,
  place: BoardPlace,
  timeline: Timeline,
): string {
  const last = placeSquare(getLastSquare(piece), place);
  const moveTo = (square: string) => {
    const { x, y } = placeSquare(square, place);
    return `transform:translate(${x - last.x}px,${y - last.y}px)`;
  };
  const holds: Hold[] = [];
  let [css, from] = [moveTo(piece.start), 0];
  for (const { step, square } of piece.stops) {
    holds.push({ from, to: timeline.leave(step), css });
    [css, from] = [moveTo(square), timeline.arrive(step)];
  }
  holds.push({ from, to: timeline.end, css, isCut: true });
  holds.push({ from: timeline.reset, to: timeline.length, css: moveTo(piece.start) });
  return createAnimation(name, holds, timeline, SLIDE_EASING);
}

/** Shows the orange copy of a piece from its own move until the next piece moves. */
export function animateTint(name: string, { stops }: TrackedPiece, timeline: Timeline): string {
  const { leave, lastStep, end, reset, length } = timeline;
  const holds: Hold[] = [];
  let from = 0;
  for (const { step } of stops) {
    const isLast = step === lastStep;
    const to = isLast ? end : leave(step + 1);
    holds.push({ from, to: leave(step), css: 'opacity:0' });
    holds.push({ from: leave(step) + TINT, to, css: 'opacity:1', isCut: isLast });
    from = isLast ? reset : to + TINT;
  }
  holds.push({ from, to: length, css: 'opacity:0' });
  return createAnimation(name, holds, timeline);
}

/** Takes a captured piece away at the moment the other piece arrives on its square. */
export function animateCapture(name: string, step: number, timeline: Timeline): string {
  const { leave, arrive, end, reset, length } = timeline;
  const holds = [
    { from: 0, to: leave(step), css: 'opacity:1', isCut: true },
    { from: arrive(step), to: end, css: 'opacity:0', isCut: true },
    { from: reset, to: length, css: 'opacity:1' },
  ];
  return createAnimation(name, holds, timeline);
}

/** Fades everything that changed out and in again, so nothing flies back to the start. */
export function animateRestart(name: string, timeline: Timeline): string {
  const { end, reset, length } = timeline;
  const holds = [
    { from: 0, to: end, css: 'opacity:1' },
    { from: reset, to: reset, css: 'opacity:0' },
    { from: length, to: length, css: 'opacity:1' },
  ];
  return createAnimation(name, holds, timeline);
}

/** Shows the outline around the mated king when the last piece has arrived. */
export function animateMate(name: string, timeline: Timeline): string {
  const { arrive, lastStep, end, reset, length } = timeline;
  const mate = arrive(lastStep);
  const holds = [
    { from: 0, to: mate, css: 'opacity:0' },
    { from: mate + TINT * 2, to: end, css: 'opacity:1' },
    { from: reset, to: length, css: 'opacity:0' },
  ];
  return createAnimation(name, holds, timeline);
}

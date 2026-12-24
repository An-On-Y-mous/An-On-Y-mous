import type { Timeline } from './gameTimeline.ts';

/** A state that stays the same between two moments, in milliseconds. */
export interface Hold {
  readonly from: number;
  readonly to: number;
  readonly css: string;
  /** Stay like this until the next state starts, then jump to it instead of moving there. */
  readonly isCut?: boolean;
}

/**
 * Writes one looping CSS animation for the element with the class `name`.
 * Between two states the browser moves from one to the other with the given easing.
 */
export function createAnimation(
  name: string,
  holds: readonly Hold[],
  { length }: Timeline,
  easing = 'linear',
): string {
  const toPercent = (time: number) => `${Number(((time / length) * 100).toFixed(3))}%`;
  const frames = holds.map(({ from, to, css, isCut }) => {
    const moments = [...new Set([from, to].map(toPercent))].join(',');
    return `${moments}{${css}${isCut ? ';animation-timing-function:step-end' : ''}}`;
  });
  return `.${name}{animation:${name} ${length / 1000}s ${easing} infinite}@keyframes ${name}{${frames.join('')}}`;
}

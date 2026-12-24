/** A state that stays the same between two moments, in milliseconds. */
export interface Hold {
  readonly from: number;
  readonly to: number;
  readonly css: string;
  /** Stay like this until the next state starts, then jump to it instead of moving there. */
  readonly isCut?: boolean;
  /** Move to the next state in this many equal steps, like typing letter by letter. */
  readonly steps?: number;
}

const getTiming = ({ isCut, steps }: Hold): string => {
  if (isCut) return ';animation-timing-function:step-end';
  return steps ? `;animation-timing-function:steps(${steps})` : '';
};

/**
 * Writes one looping CSS animation for the elements with the class `name`.
 * Between two states the browser moves from one to the other with the given easing.
 */
export function createAnimation(
  name: string,
  holds: readonly Hold[],
  { length }: { readonly length: number },
  easing = 'linear',
): string {
  const toPercent = (time: number) => `${Number(((time / length) * 100).toFixed(3))}%`;
  const frames = holds.map((hold) => {
    const moments = [...new Set([hold.from, hold.to].map(toPercent))].join(',');
    return `${moments}{${hold.css}${getTiming(hold)}}`;
  });
  return `.${name}{animation:${name} ${length / 1000}s ${easing} infinite}@keyframes ${name}{${frames.join('')}}`;
}

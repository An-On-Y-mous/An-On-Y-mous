/** A state that stays the same between two moments, in milliseconds. */
export interface Hold {
  readonly from: number;
  readonly to: number;
  readonly css: string;
  /** Move to the next state in this many equal steps, like typing letter by letter. */
  readonly steps?: number;
}

/**
 * Writes one looping CSS animation for the elements with the class `name`.
 * Between two states the browser moves evenly from one to the other, or in steps.
 */
export function createAnimation(
  name: string,
  holds: readonly Hold[],
  { length }: { readonly length: number },
): string {
  const toPercent = (time: number) => `${Number(((time / length) * 100).toFixed(3))}%`;
  const frames = holds.map(({ from, to, css, steps }) => {
    const moments = [...new Set([from, to].map(toPercent))].join(',');
    const timing = steps ? `;animation-timing-function:steps(${steps})` : '';
    return `${moments}{${css}${timing}}`;
  });
  return `.${name}{animation:${name} ${length / 1000}s linear infinite}@keyframes ${name}{${frames.join('')}}`;
}

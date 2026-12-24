/** All times are in milliseconds. */
const START_HOLD = 1500;
const TURN = 1100;
const SLIDE = 450;
const END_HOLD = 3500;
const FADE = 400;

/** When things happen in one round of the loop. */
export interface Timeline {
  readonly lastStep: number;
  /** A piece leaves its square, and arrives on the next one. */
  readonly leave: (step: number) => number;
  readonly arrive: (step: number) => number;
  /** The final position has been shown long enough and starts to fade. */
  readonly end: number;
  /** Everything that changed is invisible, so the pieces can go back to the start unseen. */
  readonly reset: number;
  readonly length: number;
}

/** Plans the loop for a game of any length: start, one half move after the other, final position. */
export function createTimeline(stepCount: number): Timeline {
  const lastStep = stepCount - 1;
  const leave = (step: number) => START_HOLD + step * TURN;
  const arrive = (step: number) => leave(step) + SLIDE;
  const end = arrive(lastStep) + END_HOLD;
  return { lastStep, leave, arrive, end, reset: end + FADE, length: end + FADE * 2 };
}

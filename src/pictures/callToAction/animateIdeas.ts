import { createAnimation, type Hold } from '../../svg/createAnimation.ts';
import type { Idea } from './ideas.constant.ts';

/** All times are in milliseconds. */
const TYPE = 75;
const ERASE = 32;
const PAUSE = 700;
const FADE = 250;
const HOLD = 1900;
/** The visitor's own idea stays longest, because it is the one that matters. */
const LAST_HOLD = 5000;

interface Turn {
  readonly letters: number;
  readonly start: number;
  readonly typed: number;
  readonly erase: number;
  readonly end: number;
}

/** Plans the loop: every idea is typed, stays for a while and is erased again. */
function planTurns(ideas: readonly Idea[]): Turn[] {
  let time = 0;
  return ideas.map(({ words }, index) => {
    const start = time + PAUSE;
    const typed = start + words.length * TYPE;
    const erase = typed + (index === ideas.length - 1 ? LAST_HOLD : HOLD);
    const end = erase + words.length * ERASE;
    time = end;
    return { letters: words.length, start, typed, erase, end };
  });
}

/** Moves the cover with the cursor over the words, one letter at a time. */
function animateCover(turns: readonly Turn[], letterWidth: number, length: number): string {
  const move = (letters: number) => `transform:translateX(${(letters * letterWidth).toFixed(1)}px)`;
  let free = 0;
  const holds = turns.flatMap(({ letters, start, typed, erase, end }): Hold[] => {
    const empty = { from: free, to: start, css: move(0), steps: letters };
    free = end;
    return [empty, { from: typed, to: erase, css: move(letters), steps: letters }];
  });
  return createAnimation('cover', [...holds, { from: free, to: length, css: move(0) }], { length });
}

/** The CSS of the whole loop. An idea and its drawing share the class `idea` with its number. */
export function animateIdeas(ideas: readonly Idea[], letterWidth: number): string {
  const turns = planTurns(ideas);
  const length = (turns.at(-1)?.end ?? 0) + PAUSE;
  const shows = turns.map(({ start, end }, index) =>
    createAnimation(
      `idea${index}`,
      [
        { from: 0, to: start - FADE, css: 'opacity:0' },
        { from: start, to: end, css: 'opacity:1' },
        { from: end + FADE, to: length, css: 'opacity:0' },
      ],
      { length },
    ),
  );
  return animateCover(turns, letterWidth, length) + shows.join('');
}

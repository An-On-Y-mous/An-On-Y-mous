import { COLORS } from '../../constants/theme.constant.ts';

const SECONDS_PER_LETTER = 0.18;
const STEPS_PER_LETTER = 6;
const BAR_WIDTH = 5;

export interface WordPlace {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly letters: number;
}

/**
 * Makes the big name look typed: a cover in the colour of the window slides off each word, with an
 * orange bar on its edge. Without the motion both are invisible, so the name is simply there.
 */
export function drawTyping(words: readonly WordPlace[]): { body: string; motion: string } {
  let start = 0.3;
  const covers = words.map(({ x, y, width, height, letters }, index) => {
    const seconds = letters * SECONDS_PER_LETTER;
    const end = start + seconds;
    const motion = [
      `#cover${index}{opacity:1;animation:type${index} ${seconds.toFixed(2)}s steps(${letters * STEPS_PER_LETTER}) ${start.toFixed(2)}s both,hide 1ms linear ${end.toFixed(2)}s forwards}`,
      `#bar${index}{animation:show 1ms linear ${start.toFixed(2)}s both}`,
      `@keyframes type${index}{to{transform:translateX(${width.toFixed(1)}px)}}`,
    ].join('');
    const place = `y="${y.toFixed(1)}" height="${height.toFixed(1)}"`;
    const body = `<g id="cover${index}" opacity="0"><rect x="${x.toFixed(1)}" ${place} width="${(width + BAR_WIDTH).toFixed(1)}" fill="${COLORS.background}"/><rect id="bar${index}" x="${x.toFixed(1)}" ${place} width="${BAR_WIDTH}" fill="${COLORS.accent}"/></g>`;
    start = end;
    return { body, motion };
  });
  return {
    body: covers.map((cover) => cover.body).join(''),
    motion:
      covers.map((cover) => cover.motion).join('') +
      '@keyframes hide{to{opacity:0}}@keyframes show{from{opacity:0}}',
  };
}

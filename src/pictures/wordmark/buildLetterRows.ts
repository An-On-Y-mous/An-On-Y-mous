import { LETTER_ROWS, LETTERS } from './letters.constant.ts';

const DOT_WIDTH = 2;
const SHADE_WIDTH = 2;
const LETTER_GAP = 1;

export interface LetterRows {
  /** The front of the letters. */
  readonly face: readonly string[];
  /** The side and the underside, which make the letters look solid. */
  readonly shade: readonly string[];
  readonly columns: number;
}

/** Puts the letters next to each other as rows of dots, with room for the shade on their left. */
function buildDots(word: string): boolean[][] {
  return Array.from({ length: LETTER_ROWS + 1 }, (_, row) =>
    [...word].flatMap((letter) => {
      const dots = LETTERS[letter];
      if (!dots) throw new Error(`The letter ${letter} is not drawn yet`);
      const line = dots[row] ?? '.....';
      return [
        ...Array<boolean>(SHADE_WIDTH + LETTER_GAP).fill(false),
        ...[...line].flatMap((dot) => Array<boolean>(DOT_WIDTH).fill(dot === '#')),
      ];
    }),
  );
}

/** Picks the sign for a cell beside or below the letter, or a space when nothing is there. */
function pickShade(dots: boolean[][], row: number, column: number): string {
  const isFace = (r: number, c: number) => dots[r]?.[c] ?? false;
  if (isFace(row, column)) return ' ';
  const isLeftOfFace = isFace(row, column + 1) || isFace(row, column + 2);
  const isBelowSide = isFace(row - 1, column + 1) || isFace(row - 1, column + 2);
  if (isLeftOfFace) return isBelowSide || isFace(row - 1, column) ? '-' : '`';
  return isBelowSide ? '+' : ' ';
}

/**
 * Turns a word into rows of typed signs. The front is written with the word itself, so the big
 * name is made of the small name.
 */
export function buildLetterRows(word: string): LetterRows {
  const dots = buildDots(word);
  const face = dots.map((line, row) =>
    line.map((isOn, column) => (isOn ? word[(column + row) % word.length] : ' ')).join(''),
  );
  const shade = dots.map((line, row) =>
    line.map((_, column) => pickShade(dots, row, column)).join(''),
  );
  return { face, shade, columns: dots[0]?.length ?? 0 };
}

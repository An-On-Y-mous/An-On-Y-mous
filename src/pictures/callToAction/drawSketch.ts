import { COLORS } from '../../constants/theme.constant.ts';
import { IDEAS, type Idea } from './ideas.constant.ts';

export const SKETCH = { width: 220, height: 140 } as const;

/** One drawing. Only the last one is visible when motion is off. */
function drawIdea({ lines, shade, dashes }: Idea, index: number): string {
  const isHidden = index < IDEAS.length - 1;
  return [
    `<g class="idea${index}"${isHidden ? ' opacity="0"' : ''}>`,
    shade ? `<path d="${shade}" fill="${COLORS.sketchShade}" stroke="none"/>` : '',
    dashes ? `<path d="${dashes}" stroke-dasharray="6 6"/>` : '',
    `<path d="${lines}"/></g>`,
  ].join('');
}

/** A small window that shows what is being typed. The window stays, only its content changes. */
export function drawSketch(x: number, y: number): string {
  const { width, height } = SKETCH;
  const dots = [14, 26, 38].map((dot) => `<circle cx="${dot}" cy="11" r="3"/>`).join('');
  return [
    `<g transform="translate(${x} ${y})" fill="none" stroke="${COLORS.sand}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">`,
    `<rect width="${width}" height="${height}" rx="8" fill="${COLORS.bar}"/><path d="M0 22H${width}"/>`,
    `<g fill="${COLORS.letterShade}" stroke="none">${dots}</g>`,
    ...IDEAS.map(drawIdea),
    '</g>',
  ].join('');
}

import { LINKS, PROFILE, PROJECT } from '../constants/profile.constant.ts';
import {
  DAILY_BRANCH,
  INNER_LINK_SHARE,
  OUTER_LINK_SHARE,
  REPOSITORY,
} from '../constants/page.constant.ts';
import { STACK } from '../constants/stack.constant.ts';
import { escapeText } from '../svg/drawText.ts';

/** Below this width GitHub's column is too narrow for the wide pictures. */
const PHONE_BELOW = '(max-width: 1011px)';
const DAILY_FOLDER = `https://raw.githubusercontent.com/${REPOSITORY}/${DAILY_BRANCH}`;

interface PictureOptions {
  readonly name: string;
  /** What the picture says, for screen readers and for when it cannot load. */
  readonly text: string;
  readonly folder?: string;
  readonly width?: number;
}

/** One picture in its wide and its phone version. The browser loads only the one it needs. */
function buildPicture({ name, text, folder = 'pictures', width = 1 }: PictureOptions): string {
  return `<picture><source media="${PHONE_BELOW}" srcset="${folder}/${name}-phone.svg"><img align="top" width="${Math.round(width * 100)}%" src="${folder}/${name}-wide.svg" alt="${escapeText(text)}"></picture>`;
}

/** The four links without any space between them, because a space would push the last one down. */
function buildLinks(): string {
  return LINKS.map(({ id, lines, url }, index) => {
    const isOuter = index === 0 || index === LINKS.length - 1;
    const picture = buildPicture({
      name: `link-${id}`,
      text: lines.join(' '),
      width: isOuter ? OUTER_LINK_SHARE : INNER_LINK_SHARE,
    });
    return `<a href="${url}">${picture}</a>`;
  }).join('');
}

/** The same facts as words, for people who search, copy or listen instead of looking. */
function buildTextVersion(): string {
  const links = LINKS.map(({ lines, url }) => `[${lines.join(' ')}](${url})`);
  return [
    '<details>',
    '<summary>This page as text</summary>',
    '',
    `**${PROFILE.role}**`,
    '',
    links.join(' · '),
    '',
    ...STACK.map(({ name, tools }) => `- **${name}:** ${tools.join(', ')}`),
    '',
    `**${PROJECT.name}:** ${PROJECT.summary} Built with ${PROJECT.tools.join(', ')}.`,
    '',
    '</details>',
  ].join('\n');
}

/** Builds README.md from the same facts as the pictures, so the two always say the same. */
export function buildReadme(): string {
  const tools = STACK.map((group) => `${group.name}: ${group.tools.join(', ')}`).join('. ');
  const window = [
    buildPicture({ name: 'wordmark', text: `${PROFILE.name}. ${PROFILE.role}` }),
    buildLinks(),
    buildPicture({ name: 'palette', text: `Production palette. ${tools}` }),
    buildPicture({ name: 'project', text: `${PROJECT.name}. ${PROJECT.summary}` }),
    buildPicture({
      name: 'trail',
      text: 'Contribution trail. A snake crosses my contributions of the last year',
      folder: DAILY_FOLDER,
    }),
    buildPicture({
      name: 'chess',
      text: 'Play the next move. A chess game that plays by itself',
    }),
    buildPicture({ name: 'closing', text: 'End of the page' }),
  ];
  return [
    '<!-- Written by src/drawPage.ts. Change the facts in src/constants instead of this file. -->',
    '<p align="center">',
    ...window,
    '</p>',
    '',
    buildTextVersion(),
    '',
  ].join('\n');
}

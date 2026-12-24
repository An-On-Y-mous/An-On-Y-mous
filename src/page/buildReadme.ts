import { CALL_TO_ACTION, LINKS, PROFILE, PROJECT } from '../constants/profile.constant.ts';
import { DAILY_FOLDER, INNER_LINK_SHARE, OUTER_LINK_SHARE } from '../constants/page.constant.ts';
import { STACK } from '../constants/stack.constant.ts';
import { escapeText } from '../svg/drawText.ts';

/** Below this width GitHub's column is too narrow for the wide pictures. */
const PHONE_BELOW = '(max-width: 1011px)';
/** Opened on its own, this picture shows the count of a day when the mouse is on it. */
const DAYS_URL = `${DAILY_FOLDER}/days.svg`;

interface PictureOptions {
  readonly name: string;
  /** What the picture says, for screen readers and for when it cannot load. */
  readonly text: string;
  readonly folder?: string;
  readonly width?: number;
  /** Where a click on the picture goes. */
  readonly url?: string;
  /** The small text the browser shows while the mouse rests on the picture. */
  readonly tip?: string;
}

/** One picture in its wide and its phone version. The browser loads only the one it needs. */
function buildPicture(options: PictureOptions): string {
  const { name, text, folder = 'pictures', width = 1, url, tip } = options;
  const title = tip ? ` title="${escapeText(tip)}"` : '';
  const picture = `<picture><source media="${PHONE_BELOW}" srcset="${folder}/${name}-phone.svg"><img align="top" width="${Math.round(width * 100)}%" src="${folder}/${name}-wide.svg" alt="${escapeText(text)}"${title}></picture>`;
  return url ? `<a href="${url}">${picture}</a>` : picture;
}

/** The four links without any space between them, because a space would push the last one down. */
function buildLinks(): string {
  return LINKS.map(({ id, lines, url }, index) => {
    const isOuter = index === 0 || index === LINKS.length - 1;
    return buildPicture({
      name: `link-${id}`,
      text: lines.join(' '),
      width: isOuter ? OUTER_LINK_SHARE : INNER_LINK_SHARE,
      url,
    });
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
    `[My contributions this year, day by day](${DAYS_URL})`,
    '',
    `${CALL_TO_ACTION.text} [${CALL_TO_ACTION.button}](${CALL_TO_ACTION.url})`,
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
      text: 'Contribution trail. A snake crosses my contributions of this year',
      folder: DAILY_FOLDER,
      url: DAYS_URL,
      tip: 'Click, then point at a day to see its contributions',
    }),
    buildPicture({
      name: 'chess',
      text: 'Checkmate on repeat. A chess game that plays by itself',
    }),
    buildPicture({
      name: 'call-to-action',
      text: `${CALL_TO_ACTION.text} ${CALL_TO_ACTION.button}`,
      url: CALL_TO_ACTION.url,
    }),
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

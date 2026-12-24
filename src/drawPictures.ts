import { mkdirSync, writeFileSync } from 'node:fs';
import { LINKS } from './constants/profile.constant.ts';
import { SCREENS } from './constants/screens.constant.ts';
import { readContributions } from './contributions/readContributions.ts';
import { drawChess } from './pictures/chess/drawChess.ts';
import { drawClosing } from './pictures/drawClosing.ts';
import { drawLink } from './pictures/drawLink.ts';
import { drawPalette } from './pictures/drawPalette.ts';
import { drawProject } from './pictures/drawProject.ts';
import { drawTrail } from './pictures/trail/drawTrail.ts';
import { drawWordmark } from './pictures/wordmark/drawWordmark.ts';

const FOLDER = 'pictures';
const CONTRIBUTIONS_FILE = 'data/contributions.json';

/** Draws every picture of the page, once for wide screens and once for phones. */
function drawPictures(): void {
  const contributions = readContributions(CONTRIBUTIONS_FILE);
  mkdirSync(FOLDER, { recursive: true });
  for (const screen of SCREENS) {
    const pictures: Record<string, string> = {
      wordmark: drawWordmark(screen),
      palette: drawPalette(screen),
      project: drawProject(screen),
      trail: drawTrail(contributions, screen),
      chess: drawChess(screen),
      closing: drawClosing(screen),
    };
    for (const link of LINKS) pictures[`link-${link.id}`] = drawLink(link, screen);
    for (const [name, picture] of Object.entries(pictures)) {
      writeFileSync(`${FOLDER}/${name}-${screen.name}.svg`, picture);
    }
  }
}

drawPictures();

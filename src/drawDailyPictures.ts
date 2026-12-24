import { mkdirSync, writeFileSync } from 'node:fs';
import { SCREENS } from './constants/screens.constant.ts';
import { readContributions } from './contributions/readContributions.ts';
import { drawTrail } from './pictures/trail/drawTrail.ts';

const CONTRIBUTIONS_FILE = 'data/contributions.json';
const FOLDER = 'data/daily';

/** Draws the contribution trail. GitHub Actions runs this every day and publishes the result. */
function drawDailyPictures(): void {
  const contributions = readContributions(CONTRIBUTIONS_FILE);
  mkdirSync(FOLDER, { recursive: true });
  for (const screen of SCREENS) {
    writeFileSync(`${FOLDER}/trail-${screen.name}.svg`, drawTrail(contributions, screen));
  }
  console.log(`Drew ${contributions.total} contributions on ${contributions.days.length} days`);
}

drawDailyPictures();

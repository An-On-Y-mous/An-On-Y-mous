import { mkdirSync, writeFileSync } from 'node:fs';
import { OWNER } from './constants/page.constant.ts';
import { SCREENS } from './constants/screens.constant.ts';
import { fetchContributions } from './contributions/fetchContributions.ts';
import { pickYear } from './contributions/pickYear.ts';
import { readContributions } from './contributions/readContributions.ts';
import { drawDays } from './pictures/trail/drawDays.ts';
import { drawTrail } from './pictures/trail/drawTrail.ts';

const FOLDER = 'data/daily';

/** The date where I live, like 2026-12-25, because the servers of GitHub run on another time. */
const getToday = (): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

/** Draws one year of contributions. GitHub Actions runs this every day and publishes the result. */
function drawDailyPictures(): void {
  const today = getToday();
  const contributions = readContributions(fetchContributions(OWNER, pickYear(today)), today);
  mkdirSync(FOLDER, { recursive: true });
  for (const screen of SCREENS) {
    writeFileSync(`${FOLDER}/trail-${screen.name}.svg`, drawTrail(contributions, screen));
  }
  writeFileSync(`${FOLDER}/days.svg`, drawDays(contributions));
  console.log(`Drew ${contributions.total} contributions in ${contributions.year}`);
}

drawDailyPictures();

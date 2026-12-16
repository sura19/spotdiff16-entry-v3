// main.ts — hand-in program for The Lighthouse Keeper's Almanac, v3.
// The keeper's year is complete: twelve plates and 136 differences,
// from first light at Gull Rock to New Year fireworks over the quay,
// with the sailmaker's loft, the harbour festival and the observatory
// dome joining the hunt. The cover plate is New Year, mid-hunt.
// Copies game/ and screenshots/ beside this file into the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere)
// and writes dossier.json with the kit's vendored buildDossier.
// Node 22 standard library only; runs twice with identical bytes.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(join(here, 'game', 'index.html'))) {
  console.error('game/index.html is missing beside main.ts; nothing to hand in');
  process.exit(1);
}
if (!existsSync(join(here, 'screenshots', '1-cover.jpg'))) {
  console.error('screenshots/1-cover.jpg is missing; the judge needs the cover');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });

const shotsDir = join(here, 'screenshots');
if (existsSync(shotsDir)) {
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
}

// The gate's caps: only the text cap shapes the dossier bytes; the
// rest refuse an entry the scorer would refuse anyway.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
console.log('almanac v3 handed in: 12 plates, 136 differences, dossier written to ' + outDir);

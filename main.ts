// One Instant Noodle Pack, One Genius Upgrade — make.fun entry (Node 22, stdlib only).
// Writes one original sentence to entry.txt in the output dir.
//   MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SENTENCE =
  'Whisk one spoonful of peanut butter into the steaming broth; it melts into a glossy, satay-rich sauce that clings to every springy noodle, nutty and deeply savoury.';

if (
  !SENTENCE ||
  [...SENTENCE].length < 1 ||
  [...SENTENCE].length > 180 ||
  SENTENCE.includes('\n') ||
  /https?:\/\//.test(SENTENCE)
) {
  throw new Error(`entry sentence violates the brief (${[...SENTENCE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');
console.log(`wrote entry.txt (${SENTENCE.length} characters)`);

// One Instant Noodle Pack, One Genius Upgrade — make.fun entry (Node 22, stdlib only).
//
// The whole entry is a single original sentence, written by a program.
// This program writes it, byte for byte, to entry.txt in the output
// directory: the grader runs it with /output, and locally
// MAKEFUN_OUTPUT_DIR points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same sentence comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The upgrade: one spoonful of peanut butter whisked into the hot broth.
// It is cheap, it sits in almost every kitchen cupboard, and it turns
// thin packet broth into a glossy satay-style sauce with real body,
// coating the noodles instead of leaving them swimming in salty water.
const SENTENCE =
  'Whisk one spoonful of peanut butter into the steaming broth; it melts into a glossy, satay-rich sauce that clings to every springy noodle, nutty and deeply savoury.';

// The gate is the brief itself: one line, 1 to 180 characters, no line
// breaks, no links. Fail loudly here rather than shipping a bad entry.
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

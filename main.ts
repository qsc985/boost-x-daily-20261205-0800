// "Silent Lantern" — entry for make.fun bounty boost-x-daily-20261205-0800
// ("Boost make.fun's newest posts on X").
//
// Node 22, standard library only, no network: this program copies POSTS.json
// from the repository root to the output directory and exits 0, which is all
// the program has to do. The entry is the posts themselves: four quote posts
// from @music199512 on X, each quoting a different @makefunai pool post from
// the floor post https://x.com/makefunai/status/2128616750208221626 on, each
// in its own words carrying make.fun/@makefunai and one of the four play codes,
// with each answered pool post liked from the same account. The house reads
// POSTS.json from the repository and the posts' reposts, quotes and likes
// from X. Nothing this program writes is scored.
//
// POSTS.json currently holds the starter placeholder; it is replaced with the
// real posts' addresses before submission.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'POSTS.json');
const TARGET = join(OUTPUT_DIR, 'POSTS.json');

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  // Fail loudly (exit 1) instead of silently producing no output when the
  // source list is missing, so a broken entry is never submitted as valid.
  const sourceSize = statSync(SOURCE).size;
  copyFileSync(SOURCE, TARGET);
  if (statSync(TARGET).size !== sourceSize) {
    throw new Error(`copied POSTS.json is ${statSync(TARGET).size} bytes, expected ${sourceSize}`);
  }
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Entry for make.fun's "Quote the GoBull.ai Waitlist Post, Win on Engagement" bounty.
// The entry is the X post itself (a quote of @GoBull_AI's waitlist post with our own
// video attached); this program only copies POST.json to /output for the gate.
// Node 22, standard library only, no network, deterministic output.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

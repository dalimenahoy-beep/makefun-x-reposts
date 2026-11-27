// Entry hand-in for makefun-x-reposts-02.
//
// The competition entry lives on X; this small program only delivers the
// list of post addresses to the grader. It reads POSTS.json from the bot
// directory and writes the same bytes into the output directory.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR || '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const sourcePath = join(botDir, 'POSTS.json');
const targetPath = join(outputDir, 'POSTS.json');

mkdirSync(outputDir, { recursive: true });

try {
  const payload = readFileSync(sourcePath);
  writeFileSync(targetPath, payload);

  // Read the delivered file back once, so a short or partial write is treated
  // as a failed hand-in instead of a silent bad entry.
  const delivered = readFileSync(targetPath);
  if (!delivered.equals(payload)) {
    throw new Error('the delivered POSTS.json does not match the source bytes');
  }
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Unable to hand in POSTS.json from ${sourcePath}: ${message}`);
  process.exit(1);
}

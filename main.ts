// Battery at 12 Percent: The Funniest One-Line Excuse
// Deterministic, standard library only. Writes entry.txt to
// $MAKEFUN_OUTPUT_DIR (default /output), per the kit gate:
// UTF-8 text of 1 to 140 characters, not only white space.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The excuse: 105 characters, one line, battery's own voice.
// The 12% becomes a 12-person jury; the concrete 3 a.m. /
// brightness-at-100% doomscroll is the crime, and "dead" lands
// as the last word. (DeepSeek review: juries rule, judges sentence
// — so "ruled me dead", and a fresher crime than the stock tab count.)
const LINE =
  '12%, 12 jurors: we unanimously found your 3 a.m., brightness-at-100% doomscroll guilty and ruled me dead.';

const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  console.error(`main.ts: line is ${chars} characters, outside the 1-140 gate`);
  process.exitCode = 1;
} else if (LINE.includes('\n') || LINE.includes('\r')) {
  console.error('main.ts: line must be a single line');
  process.exitCode = 1;
} else {
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
  const written = readFileSync(join(out, 'entry.txt'), 'utf8');
  if (written !== LINE) {
    console.error('main.ts: entry.txt on disk differs from the line');
    process.exitCode = 1;
  } else {
    console.error(`main.ts: entry.txt written (${chars} characters, ${Buffer.byteLength(LINE, 'utf8')} bytes)`);
  }
}

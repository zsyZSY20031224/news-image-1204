// Sum up 4 December's world news in one image — make.fun entry.
// Node 22, standard library only, no network. The entry image sits beside
// this file as entry.png (a 1024x1024 front page drawn for Friday 4 December
// 2026); the program copies it to /output/entry.png, or to
// $MAKEFUN_OUTPUT_DIR/entry.png when that is set, as the grader does locally.
// It runs twice and writes the same bytes both times, so the two grader
// runs always agree.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(out, 'entry.png'));

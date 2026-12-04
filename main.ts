// News-image entry (Node 22, standard library only): the image is the entry.png
// beside this file, and the program copies it to /output/entry.png. The gate
// takes a whole PNG or JPEG of at most 1 MiB and 1024 by 1024 pixels, and the
// judge sees exactly the bytes copied. Deterministic: the same bytes on every
// run, no network, no randomness, no timestamps.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(outDir, 'entry.png'));

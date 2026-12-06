// news-image-20261205 — entry program (Node 22, standard library only).
// The front page is the entry.png beside this file, drawn in-session by
// build_image.py (PIL, no network, no timestamps, no randomness). This program
// copies those exact bytes to /output/entry.png and checks the gate limits
// (PNG, at most 1 MiB, at most 1024x1024) before it writes, so a local run
// fails loudly instead of shipping a refused picture.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

const source = new URL('./entry.png', import.meta.url);
const bytes = readFileSync(source);

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!PNG_MAGIC.every((v, i) => bytes[i] === v)) {
  throw new Error('entry.png is not a PNG (bad magic bytes)');
}
if (bytes.toString('ascii', 12, 16) !== 'IHDR') {
  throw new Error('entry.png has no IHDR chunk where one belongs');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} cap`);
}
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.png');
writeFileSync(dest, bytes);
// Read-back: the file the grader will see must be the file we checked.
if (!readFileSync(dest).equals(bytes)) {
  throw new Error('read-back mismatch: /output/entry.png differs from entry.png');
}
console.log(`wrote entry.png (${bytes.length} bytes, ${width}x${height})`);

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { concepts } from '../src/content.mjs';

const assets = fileURLToPath(new URL('../assets/', import.meta.url));
const output = join(assets, 'responsive');
const generating = process.argv[1] === fileURLToPath(import.meta.url);
const srcsets = new Map();
const images = [
  ['ryan', [128, 256, 384]],
  ['social', [720, 1440, 2160]],
  ...concepts.map(({ slug }) => [`previews/${slug}`, [480, 768, 1440]]),
];

if (generating) mkdirSync(output, { recursive: true });
for (const [name, widths] of images) {
  const original = join(assets, `${name}.jpg`);
  const version = createHash('sha256').update(readFileSync(original)).digest('hex').slice(0, 12);
  const candidates = [];
  for (const width of widths) {
    const filename = `${basename(name)}-${version}-${width}.webp`;
    const path = join(output, filename);
    if (generating) {
      execFileSync('cwebp', ['-quiet', '-q', '82', '-m', '6', '-resize', String(width), '0', original, '-o', path]);
    }
    if (existsSync(path)) candidates.push(`/assets/responsive/${filename} ${width}w`);
  }
  if (candidates.length === widths.length) {
    if (name === 'social') candidates.push('/assets/social.jpg 4128w');
    srcsets.set(name, candidates.join(', '));
  }
}

export function imageSources(name, sizes) {
  const src = `src="/assets/${name}.jpg"`;
  const srcset = srcsets.get(name);
  return srcset ? `${src} srcset="${srcset}" sizes="${sizes}"` : src;
}

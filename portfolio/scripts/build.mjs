import { cp, copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { callingCard, commonplace, counterpoint, document, gallery, playfield } from '../src/render.mjs';

const portfolio = fileURLToPath(new URL('../', import.meta.url));
const output = join(portfolio, '..', 'public');
const assets = join(output, 'assets');
const studies = join(output, 'portfolio-studies');

await mkdir(assets, { recursive: true });
await cp(join(portfolio, 'assets'), assets, { recursive: true });
await copyFile(join(portfolio, 'ryan-soeyadi.vcf'), join(output, 'ryan-soeyadi.vcf'));
await copyFile(join(portfolio, 'src', 'interactions.js'), join(assets, 'interactions.js'));

const css = await Promise.all(['fonts.css', 'styles.css'].map(name =>
  readFile(join(portfolio, 'src', name), 'utf8')
));
await writeFile(join(assets, 'styles.css'), css.join('\n'));

const pages = { gallery, counterpoint, playfield, commonplace, 'calling-card': callingCard };
for (const [slug, render] of Object.entries(pages)) {
  const path = slug === 'gallery' ? join(studies, 'index.html') : join(studies, slug, 'index.html');
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, document(render(), slug));
}
console.log('Built the portfolio gallery and four studies.');

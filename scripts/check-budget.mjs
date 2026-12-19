// Fails the build when output size budgets are exceeded. Run after `astro build`.
import { readdirSync, statSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const KB = 1024;
const budgets = {
  htmlPage: 130 * KB, // each HTML document (CSS is inlined)
  jsChunk: 230 * KB, // any single JS chunk, except the lazy-loaded 3D library
  lazyThree: 800 * KB, // three.js chunk, loaded only on the home page after idle
  stockImage: 260 * KB, // any WebP in public/images
  headers: true // public/_headers must exist
};
const errors = [];
const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const file of walk(dist)) {
  const size = statSync(file).size;
  const rel = file.slice(dist.length).replace(/\\/g, '/');
  if (rel.endsWith('.html') && size > budgets.htmlPage) errors.push(`${rel}: ${(size / KB).toFixed(0)} KB HTML > ${budgets.htmlPage / KB} KB`);
  if (rel.startsWith('_astro/') && rel.endsWith('.js')) {
    const limit = rel.includes('three') ? budgets.lazyThree : budgets.jsChunk;
    if (size > limit) errors.push(`${rel}: ${(size / KB).toFixed(0)} KB JS > ${limit / KB} KB`);
  }
  if (rel.startsWith('images/') && rel.endsWith('.webp') && size > budgets.stockImage) errors.push(`${rel}: ${(size / KB).toFixed(0)} KB image > ${budgets.stockImage / KB} KB`);
}
try { readFileSync(join(dist, '_headers')); } catch { errors.push('dist/_headers is missing (cache and security headers)'); }
if (errors.length) { console.error('Budget failures:\n' + errors.map((e) => ' - ' + e).join('\n')); process.exit(1); }
console.log('Size budgets OK');

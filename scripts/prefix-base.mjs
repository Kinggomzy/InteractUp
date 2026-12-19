// Pages-only step: Astro's `base` prefixes its own assets, but this site writes root-relative links
// ("/booth", "/images/...") in data files and pages. When deploying under a sub-path
// (https://user.github.io/Repo/), prefix those links in the built output.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
if (!base) { console.log('No BASE_PATH set, nothing to prefix.'); process.exit(0); }
const dist = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pre = (u) => (u.startsWith('/') && !u.startsWith('//') && !u.startsWith(base + '/') ? base + u : u);

let changed = 0;
for (const file of walk(dist)) {
  if (file.endsWith('.html')) {
    let html = readFileSync(file, 'utf8');
    const out = html
      .replace(/\b(href|src|data-src|poster|action)="(\/[^"]*)"/g, (_, a, u) => `${a}="${pre(u)}"`)
      .replace(/\bsrcset="([^"]*)"/g, (_, v) => `srcset="${v.split(',').map((c) => { const [u, ...r] = c.trim().split(/\s+/); return [pre(u), ...r].join(' '); }).join(', ')}"`);
    if (out !== html) { writeFileSync(file, out); changed++; }
  } else if (file.endsWith('.webmanifest')) {
    const m = JSON.parse(readFileSync(file, 'utf8'));
    for (const k of ['start_url', 'scope', 'id']) if (typeof m[k] === 'string') m[k] = pre(m[k].startsWith('/') ? m[k] : '/' + m[k]);
    (m.icons || []).forEach((i) => { i.src = pre(i.src); });
    writeFileSync(file, JSON.stringify(m)); changed++;
  }
}
console.log(`Prefixed links with ${base} in ${changed} files.`);

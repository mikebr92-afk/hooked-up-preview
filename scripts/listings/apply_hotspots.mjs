// Add new destination hot spots proposed by state agents to LOCS in site-seo.js.
// Usage: node scripts/listings/apply_hotspots.mjs <roundDir> [--dry]
//   <roundDir>/<group>/new-hotspots.json: [{ key, n, short, in, c: [search terms], intro: [2 paras], season, parent }]
//   Their guides (sections/faq/summary/sources) are merged separately with apply_seo.mjs (guides.json).
// A destination page only goes live once it has 2+ listings (or LOCS[key].min), so adding one is safe.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const [DIR] = process.argv.slice(2);
const DRY = process.argv.includes('--dry');
const seoPath = path.join(REPO, 'site-seo.js');
const SEO = await import(seoPath);
const ANCHOR = '  // AUTO:regions:start';
let src = fs.readFileSync(seoPath, 'utf8');
if (!src.includes(ANCHOR)) throw new Error('regions anchor not found in site-seo.js');

const added = [];
for (const g of fs.readdirSync(DIR)) {
  const p = path.join(DIR, g, 'new-hotspots.json');
  if (!fs.existsSync(p)) continue;
  for (const h of JSON.parse(fs.readFileSync(p, 'utf8'))) {
    const { key, n, short, parent, season } = h;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(key || '')) throw new Error(`${g}: bad key ${key}`);
    if (SEO.LOCS[key] || added.some((a) => a.key === key)) { console.log(`skip ${key}: already exists`); continue; }
    const P = SEO.LOCS[parent];
    if (!P || !P.st) throw new Error(`${key}: parent ${parent} is not a state page`);
    if (!n || !short || !h.in || !Array.isArray(h.c) || !h.c.length || !Array.isArray(h.intro) || !h.intro.length || !season) throw new Error(`${key}: n, short, in, c, intro and season are required`);
    if (short.length > 30) throw new Error(`${key}: short must be 30 characters or fewer`);
    const L = { n, short, in: h.in, parent, c: h.c.map((x) => String(x).toLowerCase()), state: P.st, intro: h.intro, season };
    added.push({ key, L, group: g });
  }
}
if (!added.length) { console.log('no new hot spots'); process.exit(0); }
const block = added.map(({ key, L }) => `  ${JSON.stringify(key)}: ${JSON.stringify(L)},`).join('\n') + '\n';
src = src.replace(ANCHOR, block + ANCHOR);
for (const a of added) console.log(`${a.group}: ${a.key} (${a.L.n}, ${a.L.state})`);
if (!DRY) { fs.writeFileSync(seoPath, src); console.log(`written: ${added.length} hot spot(s)`); }

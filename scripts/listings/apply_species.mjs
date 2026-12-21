// Publish the national species and trip-style pages.
// Usage: node scripts/listings/apply_species.mjs ops/species-pages.json <YYYY-MM-DD reviewed>
//   <species-pages.json>: { key: { n, short, h1, in, noun, summary, intro[], season, sections[], faq[], sources[], desc, cost } }
//   The page's identity, intro and season go into LOCS in site-seo.js; summary, sections, faq and sources into data/guides.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const [FILE, REVIEWED] = process.argv.slice(2);
if (!FILE || !/^\d{4}-\d\d-\d\d$/.test(REVIEWED || '')) throw new Error('usage: apply_species.mjs <species-pages.json> <YYYY-MM-DD>');

// How each page picks its listings: sp = species tags, tt = trip-type or experience tags. This order is the menu order.
const MATCH = {
  barramundi: { sp: ['barramundi'] },
  snapper: { sp: ['snapper'] },
  kingfish: { sp: ['kingfish'] },
  marlin: { sp: ['marlin', 'black marlin', 'striped marlin', 'blue marlin'] },
  'bluefin-tuna': { sp: ['southern bluefin tuna'] },
  'coral-trout': { sp: ['coral trout'] },
  'spanish-mackerel': { sp: ['spanish mackerel'] },
  'giant-trevally': { sp: ['giant trevally'] },
  trout: { sp: ['brown trout', 'rainbow trout', 'trout'] },
  'murray-cod': { sp: ['murray cod'] },
  'reef-fishing': { tt: ['reef fishing', 'great barrier reef'] },
  'deep-sea-fishing': { tt: ['deep sea'] },
  'game-fishing': { tt: ['game fishing'] },
  'estuary-fishing': { tt: ['estuary fishing'] },
  'fly-fishing': { tt: ['fly fishing'] },
  'family-fishing': { tt: ['family friendly', 'kids welcome'] },
  'multi-day-fishing': { tt: ['multi-day', 'overnight'] },
};

const pages = JSON.parse(fs.readFileSync(FILE, 'utf8'));
for (const k of Object.keys(pages)) if (!MATCH[k]) throw new Error(`${k}: add its matching rule to MATCH first`);

const seoPath = path.join(REPO, 'site-seo.js');
let src = fs.readFileSync(seoPath, 'utf8');
const START = '  // AUTO:species:start (scripts/listings/apply_species.mjs)';
const END = '  // AUTO:species:end';
if (!src.includes(START)) {
  // First run: replace the hand-written block that follows the regions.
  const a = src.indexOf("  'barramundi': {");
  const b = src.indexOf('\n};\n\nfor (const [k, L] of Object.entries(LOCS)) L.key = k;');
  if (a < 0 || b < a) throw new Error('species block not found in site-seo.js');
  src = `${src.slice(0, a)}${START}\n${END}${src.slice(b)}`;
}
const guidesPath = path.join(REPO, 'data', 'guides.json');
const guides = JSON.parse(fs.readFileSync(guidesPath, 'utf8'));
const lines = [];
for (const [k, m] of Object.entries(MATCH)) {
  const p = pages[k];
  if (!p) throw new Error(`${k}: missing from ${FILE}`);
  for (const f of ['n', 'short', 'h1', 'in', 'noun', 'summary', 'intro', 'season', 'sections', 'faq', 'sources', 'desc', 'cost']) if (!p[f] || !p[f].length) throw new Error(`${k}: ${f} is required`);
  lines.push(`  ${JSON.stringify(k)}: ${JSON.stringify({ kind: 'species', n: p.n, short: p.short, h1: p.h1, in: p.in, noun: p.noun, ...m, desc: p.desc, cost: p.cost, intro: p.intro, season: p.season })},`);
  guides[k] = { summary: p.summary, sections: p.sections, faq: p.faq, sources: p.sources, reviewed: REVIEWED };
}
src = src.slice(0, src.indexOf(START) + START.length) + '\n' + lines.join('\n') + '\n' + src.slice(src.indexOf(END));
fs.writeFileSync(seoPath, src);
fs.writeFileSync(guidesPath, JSON.stringify(guides));
console.log(`species pages written: ${lines.length}`);

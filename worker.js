// Cloudflare Worker for hookedtrips.com
//
// For every HTML page it:
//   1. writes page-specific <head> tags (title, description, canonical, robots,
//      Open Graph/Twitter, JSON-LD) using the same helpers the app uses
//      (site-seo.js), so raw HTML and the rendered app always agree; and
//   2. server-renders a plain-HTML copy of the page content into #root, so
//      crawlers that don't run JavaScript (social previews, Bing, AI assistants)
//      still see real content and links. The React app replaces it on load.
//
// It also returns real 404s for unknown charters/locations and generates
// /sitemap.xml and /llms.txt from the live listing data in index.html.
//
// Listing cards (Rr) are read from the app bundle in index.html; full operator
// records come from /data/operators.json. Both are written by the listings build.

import * as SEO from './site-seo.js';
import STATIC_HTML from './static-pages.js';

const { SITE, LOCS } = SEO;

const STATIC_PAGES = ['/', '/charters', '/about', '/list-your-charter', '/contact', '/terms', '/privacy'];
const { CITY_KEYS, STATE_KEYS, SPECIES_KEYS } = SEO;

// ── escaping ─────────────────────────────────────────────────────────────────
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ldJson = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

// ── parser for the plain JS literals in the bundle (no eval in Workers) ──────
function parseLiteralAt(src, start) {
  let i = start;
  const ws = () => { while (i < src.length) { const c = src.charCodeAt(i); if (c === 32 || c === 10 || c === 13 || c === 9) i++; else break; } };
  function str() {
    const q = src[i++];
    let out = '';
    for (;;) {
      const j = src.indexOf(q, i);
      const b = src.indexOf('\\', i);
      if (j < 0) throw new Error('unterminated string');
      if (b < 0 || j < b) { out += src.slice(i, j); i = j + 1; return out; }
      out += src.slice(i, b);
      const n = src[b + 1];
      i = b + 2;
      if (n === 'n') out += '\n';
      else if (n === 't') out += '\t';
      else if (n === 'r') out += '\r';
      else if (n === 'u') { out += String.fromCharCode(parseInt(src.substr(i, 4), 16)); i += 4; }
      else if (n === 'x') { out += String.fromCharCode(parseInt(src.substr(i, 2), 16)); i += 2; }
      else out += n;
    }
  }
  const KEY = /[A-Za-z_$][\w$]*|\d+/y;
  const NUM = /-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/iy;
  function val() {
    ws();
    const c = src[i];
    if (c === '{') {
      i++;
      const o = {};
      for (;;) {
        ws();
        if (src[i] === '}') { i++; return o; }
        let k;
        if (src[i] === '"' || src[i] === "'") k = str();
        else { KEY.lastIndex = i; const m = KEY.exec(src); if (!m) throw new Error('bad key at ' + i); k = m[0]; i += k.length; }
        ws();
        if (src[i++] !== ':') throw new Error('expected : at ' + (i - 1));
        o[k] = val();
        ws();
        if (src[i] === ',') i++;
        else if (src[i] === '}') { i++; return o; }
        else throw new Error('expected , or } at ' + i);
      }
    }
    if (c === '[') {
      i++;
      const a = [];
      for (;;) {
        ws();
        if (src[i] === ']') { i++; return a; }
        a.push(val());
        ws();
        if (src[i] === ',') i++;
        else if (src[i] === ']') { i++; return a; }
        else throw new Error('expected , or ] at ' + i);
      }
    }
    if (c === '"' || c === "'") return str();
    if (src.startsWith('!0', i)) { i += 2; return true; }
    if (src.startsWith('!1', i)) { i += 2; return false; }
    if (src.startsWith('true', i)) { i += 4; return true; }
    if (src.startsWith('false', i)) { i += 5; return false; }
    if (src.startsWith('null', i)) { i += 4; return null; }
    if (src.startsWith('void 0', i)) { i += 6; return undefined; }
    NUM.lastIndex = i;
    const m = NUM.exec(src);
    if (m) { i += m[0].length; return Number(m[0]); }
    throw new Error('unexpected token at ' + i);
  }
  return val();
}

// ── listing data (cached per isolate, keyed on the deployed index.html) ─────
let cache = { key: null, cards: [] };

function data(html) {
  const key = html.length + ':' + html.slice(html.length >> 1, (html.length >> 1) + 64);
  if (cache.key !== key) {
    const at = html.indexOf('Rr=[');
    cache = { key, cards: at >= 0 ? parseLiteralAt(html, at + 3) : [] };
  }
  return cache;
}

// Full operator records are a separate static file (the bundle only carries the
// listing cards); charter pages get their one record inlined into the bundle.
let opsCache = { etag: null, bySlug: new Map() };

async function loadOps(env, origin) {
  const resp = await env.ASSETS.fetch(new Request(origin + '/data/operators.json', { method: 'GET' }));
  if (!resp.ok) { await resp.body?.cancel(); return opsCache.bySlug; }
  const etag = resp.headers.get('etag');
  if (etag && etag === opsCache.etag) await resp.body?.cancel();
  else opsCache = { etag, bySlug: new Map((await resp.json()).map((o) => [o.slug, o])) };
  return opsCache.bySlug;
}

async function operator(env, origin, slug) {
  const op = (await loadOps(env, origin)).get(slug);
  return op && op.status === 'active' ? op : null;
}
// Destination guide sections/FAQs live in /data/guides.json (kept out of the
// shared site-seo.js module); merged into LOCS here and inlined per page.
let guideCache = { etag: null, data: {} };
async function loadGuides(env, origin) {
  const resp = await env.ASSETS.fetch(new Request(origin + '/data/guides.json', { method: 'GET' }));
  if (!resp.ok) { await resp.body?.cancel(); return guideCache.data; }
  const etag = resp.headers.get('etag');
  if (etag && etag === guideCache.etag) { await resp.body?.cancel(); return guideCache.data; }
  const data = await resp.json();
  for (const [k, g] of Object.entries(data)) if (LOCS[k]) Object.assign(LOCS[k], g);
  guideCache = { etag, data };
  return data;
}
const GUIDE_MARK = '/*HK_GUIDE*/';
const OPS_MARK = '/*HK_OPS*/';
// The first listing photo is the LCP on list pages but is only rendered by the
// app bundle, so tell the browser about it up front.
const preloadCard = (items) => (items[0] && items[0].image ? `<link rel="preload" as="image" href="${esc(items[0].image)}" fetchpriority="high"/>\n` : '');
// JSON is valid JS; escape "<" so a record can never close the <script>.
const inlineOp = (op) => JSON.stringify(op).replace(/</g, '\\u003c');

// ── page shell ───────────────────────────────────────────────────────────────
// index.html is the single source for the app: its inline bundle and styles are
// what the listing tools patch. Serving all of that inside every page would cost
// ~200 KB (compressed) per page view, so once per deploy we split it into:
//   /app/app.<hash>.js, /app/seo.<hash>.js                cached forever
//   the page shell (<head> tags, styles, page content)    sent every time
// Styles stay inline (~20 KB): most search visitors land on one page, and a separate
// stylesheet would hold up their first paint.
// Page-specific data (one operator record, one guide) travels in a small inline
// script that the bundle reads from window.
const ROOT_DIV = '<div id="root"></div>';
let shellCache = { etag: null, text: null, parts: null, files: null };

function splitShell(html) {
  const cut = (open, close) => {
    const s = html.indexOf(open);
    if (s < 0) throw new Error('shell: ' + open + ' not found');
    const from = html.indexOf('>', s) + 1;
    const to = html.indexOf(close, from);
    const text = html.slice(from, to);
    html = html.slice(0, s) + html.slice(to + close.length);
    return text;
  };
  const js = cut('<script type="module"', '</script>');
  const css = cut('<style rel="stylesheet"', '</style>');
  html = html.replace(/\s*<link rel="modulepreload"[^>]*>/, '');
  const h = html.lastIndexOf('</head>');
  const r = html.lastIndexOf(ROOT_DIV);
  return { js, css, pre: html.slice(0, h), between: html.slice(h, r), after: html.slice(r + ROOT_DIV.length) };
}

async function hash(text) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(text)));
  return [...d.slice(0, 6)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function must(text, from, to) {
  if (!text.includes(from)) throw new Error('bundle: ' + from + ' not found');
  return text.replace(from, () => to);
}

async function getShell(env, origin) {
  const resp = await env.ASSETS.fetch(new Request(origin + '/', { method: 'GET' }));
  const etag = resp.headers.get('etag');
  if (etag && etag === shellCache.etag) {
    await resp.body?.cancel();
    return shellCache;
  }
  const text = await resp.text();
  const { js, css, ...parts } = splitShell(text);
  const seo = await (await env.ASSETS.fetch(new Request(origin + '/site-seo.js', { method: 'GET' }))).text();
  const seoPath = `/app/seo.${await hash(seo)}.js`;
  let app = must(js, 'from"/site-seo.js"', `from"${seoPath}"`);
  app = must(app, `[${OPS_MARK}]`, '(window.__HK_OPS||[])');
  app = must(app, `{${GUIDE_MARK}}`, '(window.__HK_GUIDE||{})');
  const appPath = `/app/app.${await hash(app)}.js`;
  shellCache = {
    etag, text, parts,
    files: { [seoPath]: seo, [appPath]: app },
    css: `<style>${css}</style>\n`,
    // At the end of <body>: the server-rendered page paints first, then the app takes over.
    scripts: `<link rel="modulepreload" href="${seoPath}" fetchpriority="low"/>\n<script type="module" src="${appPath}" fetchpriority="low"></script>\n`,
  };
  return shellCache;
}

// /app/* files. A page cached just before a deploy may ask for the previous hash:
// give it the current file, but only cache that answer briefly.
function appFile(sh, path) {
  const m = path.match(/^\/app\/(app|seo)\.[0-9a-f]+\.js$/);
  if (!m) return null;
  const exact = sh.files[path];
  const body = exact ?? sh.files[Object.keys(sh.files).find((k) => k.startsWith(`/app/${m[1]}.`))];
  if (body == null) return null;
  return new Response(body, { headers: {
    'content-type': 'text/javascript;charset=UTF-8',
    'cache-control': exact ? 'public, max-age=31536000, immutable' : 'public, max-age=60',
    'x-content-type-options': 'nosniff',
  } });
}

// ── <head> ───────────────────────────────────────────────────────────────────
function setTag(head, re, tag) {
  return re.test(head) ? head.replace(re, tag) : tag ? head + tag + '\n' : head;
}

// Returns the rewritten <head> prefix plus the extra tags to append before </head>.
function writeHead(html, m, extra = '') {
  const img = m.image || SEO.DEFAULT_IMAGE;
  const url = m.path ? SITE + m.path : null;
  const meta = (attr, key, val) => (val == null || val === '' ? '' : `<meta ${attr}="${key}" content="${esc(val)}"/>`);
  const reMeta = (attr, key) => new RegExp(`<meta ${attr}="${key}"[^>]*/>`);

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`);
  html = setTag(html, reMeta('name', 'description'), meta('name', 'description', m.desc));
  html = setTag(html, reMeta('name', 'robots'), meta('name', 'robots', m.robots || SEO.ROBOTS_INDEX));
  html = setTag(html, /<link rel="canonical"[^>]*\/>/, url ? `<link rel="canonical" href="${esc(url)}"/>` : '');
  html = setTag(html, reMeta('property', 'og:url'), meta('property', 'og:url', url));
  html = setTag(html, reMeta('property', 'og:title'), meta('property', 'og:title', m.title));
  html = setTag(html, reMeta('property', 'og:description'), meta('property', 'og:description', m.desc));
  html = setTag(html, reMeta('property', 'og:image'), meta('property', 'og:image', img.url));
  html = setTag(html, reMeta('property', 'og:image:width'), meta('property', 'og:image:width', img.width));
  html = setTag(html, reMeta('property', 'og:image:height'), meta('property', 'og:image:height', img.height));
  html = setTag(html, reMeta('property', 'og:image:alt'), meta('property', 'og:image:alt', img.alt));
  html = setTag(html, reMeta('name', 'twitter:title'), meta('name', 'twitter:title', m.title));
  html = setTag(html, reMeta('name', 'twitter:description'), meta('name', 'twitter:description', m.desc));
  html = setTag(html, reMeta('name', 'twitter:image'), meta('name', 'twitter:image', img.url));
  const ld = m.ld ? `<script type="application/ld+json" data-ld="page">${ldJson(m.ld)}</script>\n` : '';
  return { head: html, tail: ld + extra };
}

// ── server-rendered page content (replaced by the React app on load) ────────
const SSR_CSS = `<style>
.ssr{font-family:var(--sans);color:#2D2D2D;background:#F5F0E8;line-height:1.6}
.ssr a{color:#0B3954}
.ssr-nav{background:#082B3F;display:flex;justify-content:space-between;align-items:center;padding:18px 32px}
.ssr-nav img{display:block}
.ssr-navlink{color:#F5F0E8!important;margin-right:18px;font-size:14px;text-decoration:none}
.ssr-cta{color:#F5F0E8!important;border:1px solid rgba(245,240,232,.5);border-radius:999px;padding:8px 18px;text-decoration:none;font-size:14px}
.ssr-main{max-width:1180px;margin:0 auto;padding:40px 32px 64px}
.ssr h1,.ssr h2{font-family:var(--serif);color:#0B3954;line-height:1.12;font-weight:600}
.ssr h1{font-size:clamp(32px,4.4vw,48px);margin:0 0 12px}
.ssr h2{font-size:clamp(22px,2.4vw,28px);margin:40px 0 14px}
.ssr h3{font-size:17px;margin:0 0 4px;color:#0B3954}
.ssr-short{background:#FAF6EE;border-left:4px solid #1F7A7A;border-radius:8px;padding:14px 18px;margin:16px 0 8px;max-width:76ch}
.ssr-short p{margin:0}
.ssr-sources{font-size:13px;color:#5A5A5A}
.ssr-glance{display:grid;grid-template-columns:max-content 1fr;gap:6px 18px;margin:0}
.ssr-glance dt{font-weight:600;color:#0B3954}
.ssr-glance dd{margin:0}
.ssr-table{border-collapse:collapse;width:100%;font-size:14px}
.ssr-table th,.ssr-table td{text-align:left;padding:8px 10px;border-bottom:1px solid rgba(11,57,84,.12);vertical-align:top}
.ssr p{margin:0 0 12px;max-width:72ch}
.ssr ul{margin:0 0 18px}
.ssr main h3{margin-top:18px}
.ssr-crumbs{font-size:13px;color:#5A5A5A;margin-bottom:12px}
.ssr-crumbs a{color:#5A5A5A}
.ssr-grid{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:14px}
.ssr-grid li{background:#FAF6EE;border:1px solid rgba(11,57,84,.12);border-radius:12px;overflow:hidden}
.ssr-grid img{display:block;width:100%;height:auto;aspect-ratio:800/550;object-fit:cover}
.ssr main .ssr-grid h3{margin:16px 18px 4px}
.ssr .ssr-grid p{margin:0 18px 16px;font-size:14px;color:#5A5A5A}
.ssr-chips{display:flex;flex-wrap:wrap;gap:10px;list-style:none;padding:0}
.ssr-chips a{display:inline-block;padding:7px 14px;border:1px solid rgba(11,57,84,.2);border-radius:999px;text-decoration:none;font-size:14px}
@media(max-width:720px){.ssr-main{padding:28px 20px 48px}}
.ssr-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:0 0 20px}
.ssr-gallery img{width:100%;height:auto;aspect-ratio:800/550;object-fit:cover;border-radius:8px}
.ssr-photo{width:100%;max-height:460px;object-fit:cover;border-radius:12px;margin:8px 0 16px}
.ssr-foot{background:#082B3F;color:#F5F0E8;padding:40px 32px}
.ssr-foot nav{max-width:1180px;margin:0 auto;display:flex;flex-wrap:wrap;gap:6px 22px;font-size:14px}
.ssr-foot a{color:#F5F0E8}
</style>
`;

const LOGO = '<img src="/hooked-trips-logo-nav.webp" alt="Hooked Trips" width="67" height="38"/>';

function nav() {
  return `<header class="ssr-nav"><a href="/">${LOGO}</a><span><a class="ssr-navlink" href="/charters">Find a charter</a><a class="ssr-cta" href="/list-your-charter">Add your charter</a></span></header>`;
}

let LIVE = new Set(Object.keys(LOCS)); // set per request from the live listing data
const live = (k) => LIVE.has(k);

function footer() {
  const links = [
    ['/charters', 'Browse all charters'],
    ...STATE_KEYS.filter(live).map((k) => ['/fishing-charters/' + k, LOCS[k].n]),
    ...CITY_KEYS.filter(live).map((k) => ['/fishing-charters/' + k, LOCS[k].short + ' fishing charters']),
    ...SPECIES_KEYS.filter(live).map((k) => ['/fishing-charters/' + k, LOCS[k].h1]),
    ['/about', 'About'], ['/list-your-charter', 'List your charter'], ['/contact', 'Contact'],
    ['/terms', 'Terms'], ['/privacy', 'Privacy'],
  ];
  return `<footer class="ssr-foot"><nav>${links.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join('')}</nav></footer>`;
}

function page(main, { header } = {}) {
  return `${header || ''}<div class="ssr">${header ? '' : nav()}${main}${footer()}</div>`;
}

function crumbsHtml(trail) {
  return `<nav class="ssr-crumbs" aria-label="Breadcrumb">${trail
    .map(([name, href], i) => (i < trail.length - 1 ? `<a href="${href}">${esc(name)}</a>` : `<span>${esc(name)}</span>`))
    .join(' › ')}</nav>`;
}

const unit = (u) => (/person/.test(u) ? 'person' : 'group');

function cardList(cards) {
  return `<ul class="ssr-grid">${cards.map((c, i) => `<li>${c.image ? `<img src="${esc(c.image)}" alt="${esc(SEO.cardAlt(c))}" width="800" height="550" ${i < 1 ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}/>` : ''}<h3><a href="/charters/${esc(c.slug)}">${esc(c.name)}</a></h3><p>${esc(c.location)}${
    c.species?.length ? ' · ' + esc(c.species.join(', ')) : ''}${c.price ? ` · From ${SEO.money(c.price)} / ${unit(c.priceUnit)}` : ''}</p></li>`).join('')}</ul>`;
}

function locationChips(cards) {
  const chip = (k, label) => `<li><a href="/fishing-charters/${k}">${esc(label)}</a></li>`;
  const groups = STATE_KEYS.filter(live).map((sk) => `<h3><a href="/fishing-charters/${sk}">${esc(LOCS[sk].n)} fishing charters</a></h3>`
    + `<ul class="ssr-chips">${[...SEO.regionLocs(cards, sk), ...SEO.childLocs(cards, sk)].map((k) => chip(k, LOCS[k].short + ' Fishing Charters')).join('')}</ul>`).join('');
  return `<h2>Browse fishing charters by location</h2>${groups}
<h2>Browse by species</h2><ul class="ssr-chips">${SPECIES_KEYS.filter(live).map((k) => chip(k, LOCS[k].h1)).join('')}</ul>`;
}

const ICON = (d) => `<svg viewBox="0 0 24 24" width="16" height="16" stroke-width="1.6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const HOME_HERO = `<header class="nav"><div class="nav-inner"><a class="brand" href="/"><img src="/hooked-trips-logo-nav.webp" alt="Hooked Trips" width="67" height="38" style="display:block"/></a><div class="nav-cta"><a class="nav-link-light" href="/charters">Find a charter</a><a class="btn btn-ghost-light" href="/list-your-charter">Add your charter</a></div></div></header>
<section class="hero"><div class="hero-bg hero-bg--photo"><img src="/images/hero-marlin-1536.webp" srcset="/images/hero-marlin-640.webp 640w, /images/hero-marlin-1024.webp 1024w, /images/hero-marlin-1536.webp 1536w" sizes="100vw" width="1536" height="1024" fetchpriority="high" alt="Angler hooked up to a breaching marlin at sunrise"/><div class="hero-bg--photo-vignette"></div></div><div class="hero-inner"><div class="hero-text"><h1 class="hero-title"><span>Find </span><span>Australia's </span><span class="accent-word">best </span><span>fishing </span><span>charters</span></h1><p class="hero-sub">Hook a marlin offshore. Watch a trout sip your dry fly. Feel a metre barra engulf your lure. We've got the charter for every session.</p></div><div class="hero-search-wrap"><div class="searchbar searchbar--pill"><div class="sb-field"><div class="sb-input">${ICON('<path d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/>')}<input placeholder="Where do you want to fish?" aria-label="Where do you want to fish?"/></div></div><div class="sb-divider"></div><div class="sb-field"><div class="sb-input">${ICON('<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M21 18c0-2.5-1.8-4.5-4-4.5"/>')}<select class="sb-placeholder" aria-label="Number of anglers"><option>How many anglers?</option></select></div></div><a class="btn btn-primary sb-search" href="/charters">${ICON('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>')}<span>Search</span></a></div></div></div></section>`;

// Links from a charter or destination to the species and trip-style guides that apply to it.
function collectionChips(title, items, cards) {
  const c = SEO.collectionsFor(items, cards);
  return c.length ? `<h2>${esc(title)}</h2><ul class="ssr-chips">${c.map(([k]) => `<li><a href="/fishing-charters/${k}">${esc(LOCS[k].h1)}</a></li>`).join('')}</ul>` : '';
}

function renderHome(cards) {
  const act = SEO.activeCards(cards);
  const byState = (st) => act.filter((c) => c.state === st).length;
  return page(
    `<main class="ssr-main">
<h2>Browse by region</h2><ul class="ssr-grid">${STATE_KEYS.map((k) => live(k) ? `<li><h3><a href="/fishing-charters/${k}">${esc(LOCS[k].n)}</a></h3><p>${byState(LOCS[k].st)} charters</p></li>` : `<li><h3>${esc(LOCS[k].n)}</h3><p>Coming soon</p></li>`).join('')}</ul>
<h2>Popular destinations &amp; species</h2><h3>Top destinations</h3><ul class="ssr-chips">${CITY_KEYS.filter(live).map((k) => `<li><a href="/fishing-charters/${k}">${esc(LOCS[k].short)} (${SEO.locItems(cards, LOCS[k]).length})</a></li>`).join('')}</ul>
<h3>Target species &amp; styles</h3><ul class="ssr-chips">${SPECIES_KEYS.filter(live).map((k) => `<li><a href="/fishing-charters/${k}">${esc(LOCS[k].n)} (${SEO.locItems(cards, LOCS[k]).length})</a></li>`).join('')}</ul>
<h2>Built by anglers, for anglers</h2>
<h3>1. Tell us where &amp; what</h3><p>Pick a region, a species you're chasing, or just browse. Operators can't pay to rank higher.</p>
<h3>2. Compare honestly</h3><p>Boat specs, target species by season, and what each operator actually offers.</p>
<h3>3. Book &amp; go fish</h3><p>Send your dates and group size. We pass your enquiry to the operator, who confirms availability and price with you.</p>
${(() => { const g = SEO.homeGuide(cards); return `<section><h2>${esc(g.h)}</h2>${g.paras.map((x) => `<p>${esc(x)}</p>`).join('')}<h2>Frequently asked questions</h2>${g.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section>`; })()}
</main>`,
    { header: HOME_HERO },
  );
}

function renderCharters(cards) {
  const act = SEO.photoFirst(SEO.activeCards(cards));
  return page(`<main class="ssr-main">${crumbsHtml([['Home', '/'], ['Fishing Charters', '/charters']])}
<h1>Find your fishing charter</h1><p>${act.length} operators across Australia</p>
${cardList(act)}${locationChips(cards)}
<p><a href="/list-your-charter">List your charter →</a></p></main>`);
}

function sectionsHtml(sections) {
  return (sections || []).map((x) => `<h2>${esc(x.h)}</h2>${(x.p || []).map((p) => `<p>${esc(p)}</p>`).join('')}${
    x.items?.length ? `<ul>${x.items.map(([t, d]) => `<li><strong>${esc(t)}</strong>${d ? ` — ${esc(d)}` : ''}</li>`).join('')}</ul>` : ''}`).join('');
}

function compareTable(rows) {
  return `<table class="ssr-table"><thead><tr><th>Charter</th><th>Departs</th><th>Style</th><th>Duration</th><th>From</th><th>Main species</th></tr></thead><tbody>${rows
    .map((r) => `<tr><td><a href="/charters/${esc(r.slug)}">${esc(r.name)}</a></td><td>${esc(r.from)}</td><td>${esc(r.styles)}</td><td>${esc(r.duration)}</td><td>${esc(r.price)}</td><td>${esc(r.species)}</td></tr>`).join('')}</tbody></table>`;
}

function shortHtml(g) {
  return g.summary ? `<aside class="ssr-short" aria-label="In short"><p><strong>In short:</strong> ${esc(g.summary)}</p></aside>` : '';
}
function suitsHtml(g) {
  return g.suits.length ? `<h2>${esc(g.suitsTitle)}</h2><ul>${g.suits.map(([t, d]) => `<li><strong>${esc(t)}</strong> — ${esc(d)}</li>`).join('')}</ul>` : '';
}
function sourcesHtml(g) {
  if (!g.sources.length && !g.reviewed) return '';
  return `<h2>Sources</h2><div class="ssr-sources">${g.sources.length ? `<ul>${g.sources.map((u) => `<li><a href="${esc(u)}" rel="nofollow noopener">${esc(SEO.sourceLabel(u))}</a></li>`).join('')}</ul>` : ''}${
    g.reviewed ? `<p>Guide last reviewed ${esc(SEO.reviewedLabel(g.reviewed))}. Listings are checked against each operator's own website.</p>` : ''}</div>`;
}

function renderLocation(key, L, items, cards) {
  const g = SEO.locGuide(L, items, cards);
  return page(`<main class="ssr-main">${crumbsHtml(SEO.locTrail(key, L))}
<h1>${esc(SEO.locH1(L))}</h1>
<p>Compare ${items.length} fishing ${items.length === 1 ? 'charter' : 'charters'} ${esc(L.in)}. Browse trips, target species and prices — then enquire direct with the operator.</p>
${shortHtml(g)}
${SEO.subLocGroups(cards, key).map(([h, ks]) => `<h2>${esc(h)}</h2><ul class="ssr-chips">${ks.map((k) => `<li><a href="/fishing-charters/${k}">${esc(LOCS[k].n)} (${SEO.locItems(cards, LOCS[k]).length})</a></li>`).join('')}</ul>`).join('')}
${cardList(items)}
<section><h2>${esc(g.heading)}</h2>${g.paras.map((p) => `<p>${esc(p)}</p>`).join('')}
${sectionsHtml(g.sections)}
${suitsHtml(g)}
${g.compare.length ? `<h2>${esc(g.compareTitle)}</h2>${compareTable(g.compare)}` : ''}
<h2>Frequently asked questions</h2>${g.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
${sourcesHtml(g)}</section>
${SEO.isSpecies(L) ? '' : collectionChips(`Species and trip types ${L.in}`, items, cards)}
${locationChips(cards)}</main>`);
}

function renderCharter(op, cards) {
  const g = SEO.charterGuide(op, cards);
  const rel = SEO.relatedCharters(op, cards, 6);
  const trail = SEO.charterTrail(op, cards);
  const ct = SEO.cheapestTrip(op);
  const imgs = SEO.charterImages(op);
  const li = (arr) => (arr?.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '');
  const trips = (op.trips || []).map((t) => `<h3>${esc(t.name)}</h3><p>${[
    t.duration_hours && SEO.hrs(t.duration_hours), t.departure_time && SEO.departs(t.departure_time),
    t.max_group && `up to ${t.max_group} guests`, t.price && `${SEO.money(t.price)} per ${unit(t.price_model)}`,
  ].filter(Boolean).map(esc).join(' · ')}</p>${t.suitability_notes ? `<p>${esc(t.suitability_notes)}</p>` : ''}${li(t.what_included)}`).join('');
  const species = (op.all_species || []).map((s) => `<li><strong>${esc(s.name)}</strong>${s.season ? ` (${esc(s.season)})` : ''}${s.notes ? ` — ${esc(s.notes)}` : ''}</li>`).join('');
  const boat = [
    op.boat_name && `Vessel: ${op.boat_name}`, op.boat_type && `Type: ${op.boat_type}`,
    op.boat_length_m && `Length: ${op.boat_length_m}m`, op.max_capacity && `Max capacity: ${op.max_capacity} guests`,
    op.survey_certification && `Survey: ${op.survey_certification}`,
  ].filter(Boolean);
  const captains = (op.captains || []).map((c) => `<h3>${esc(c.name)}</h3>${c.years_experience ? `<p>${esc(c.years_experience)} years experience</p>` : ''}${c.bio ? `<p>${esc(c.bio)}</p>` : ''}`).join('');
  return page(`<main class="ssr-main">${crumbsHtml(trail)}
<h1>${esc(op.name)}</h1>
<p>${esc(op.primary_location)}${ct ? ` · From ${SEO.money(ct.price)} per ${unit(ct.price_model)}` : ''}</p>
${imgs[0] ? `<img class="ssr-photo" src="${esc(imgs[0].replace(SITE, ''))}" srcset="${esc(SEO.photoSet(imgs[0].replace(SITE, '')) || imgs[0].replace(SITE, ''))}" sizes="${SEO.PHOTO_SIZES}" alt="${esc(SEO.photoAlt(op, 0, cards))}" width="1200" height="800" fetchpriority="high"/>` : ''}
${imgs.length > 1 ? `<div class="ssr-gallery">${imgs.slice(1).map((u, i) => `<img src="${esc(SEO.photoSmall(u.replace(SITE, '')))}" alt="${esc(SEO.photoAlt(op, i + 1, cards))}" width="800" height="550" loading="lazy" decoding="async"/>`).join('')}</div>` : ''}
<h2>About ${esc(op.name)}</h2>${g.lead ? `<p>${esc(g.lead)}</p>` : ''}<p>${esc(op.description)}</p>
<h2>${esc(op.name)} at a glance</h2><dl class="ssr-glance">${g.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
${g.highlights.length ? `<h3>Highlights</h3>${li(g.highlights)}` : ''}
${trips ? `<h2>Trips offered</h2>${trips}` : ''}
${species ? `<h2>What you could catch</h2><ul>${species}</ul>` : ''}
${boat.length ? `<h2>The boat</h2>${li(boat)}${li(op.boat_features)}` : ''}
${op.whats_included?.length ? `<h2>What's included</h2>${li(op.whats_included)}` : ''}
${op.what_to_bring?.length ? `<h2>What to bring</h2>${li(op.what_to_bring)}` : ''}
${op.cancellation_policy ? `<h2>Cancellation policy</h2><p>${esc(op.cancellation_policy)}</p>` : ''}
${op.weather_policy ? `<h2>Weather policy</h2><p>${esc(op.weather_policy)}</p>` : ''}
${captains ? `<h2>Meet the crew</h2>${captains}` : ''}
${op.departure_address ? `<h2>Where you'll meet</h2><p>${esc(op.departure_address)}</p>` : ''}
<h2>Frequently asked questions about ${esc(op.name)}</h2>${g.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
${collectionChips('More charters like this', cards.filter((c) => c.slug === op.slug), cards)}
${rel.items.length ? `<h2>More fishing charters ${esc(rel.loc ? rel.loc[1].in : 'nearby')}</h2>${cardList(rel.items)}${rel.loc ? `<p><a href="/fishing-charters/${rel.loc[0]}">See all fishing charters ${esc(rel.loc[1].in)} →</a></p>` : ''}` : ''}
<p><small>${op.partner_status === 'partner' ? 'This listing was supplied by the operator and checked against their website.' : 'Listings on Hooked Trips are compiled from publicly available information.'} Always confirm specifics directly with the operator before booking.</small></p></main>`);
}

const STATIC_LINKS = '<p><a href="/charters">Browse fishing charters</a> · <a href="/list-your-charter">List your charter</a> · <a href="mailto:hello@hookedtrips.com">hello@hookedtrips.com</a></p>';
function renderStatic(path, cards) {
  let extra = '';
  if (path === '/about') {
    const m = SEO.methodology(cards);
    extra = `<h2>${esc(m.h)}</h2>${m.paras.map((x) => `<p>${esc(x)}</p>`).join('')}<ul>${m.items.map(([a, b]) => `<li><strong>${esc(a)}</strong>: ${esc(b)}</li>`).join('')}</ul>`;
  } else if (path === '/contact') {
    extra = "<p>Questions about a listing, a trip or your own charter business? Email hello@hookedtrips.com.</p>";
  }
  return page(`<main class="ssr-main">${STATIC_HTML[path]}${extra}${STATIC_LINKS}</main>`);
}

function render404(cards) {
  return page(`<main class="ssr-main"><h1>Nothing on the line.</h1><p>That page doesn't exist — you might have followed a bad link or the URL changed.</p>
<p><a href="/charters">Browse all fishing charters</a> · <a href="/">Home</a></p>${locationChips(cards)}</main>`);
}

// ── generated files ──────────────────────────────────────────────────────────
function sitemap(cards, ops) {
  // lastmod: when each listing was last checked; destination pages use their newest listing or guide review.
  const when = (slug) => ops?.get(slug)?.verified_at || '';
  const newest = (items) => items.map((c) => when(c.slug)).filter(Boolean).sort().pop() || '';
  const act = SEO.activeCards(cards);
  const urls = [
    ...STATIC_PAGES.map((u) => [u, u === '/' || u === '/charters' ? newest(act) : '']),
    ...Object.keys(LOCS).filter(live).map((k) => ['/fishing-charters/' + k, [newest(SEO.locItems(cards, LOCS[k])), LOCS[k].reviewed || ''].sort().pop()]),
    ...act.map((c) => ['/charters/' + c.slug, when(c.slug), ops?.get(c.slug) ? SEO.charterImages(ops.get(c.slug)) : []]),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls
    .map(([u, d, imgs]) => `  <url><loc>${SITE}${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}${(imgs || []).map((i) => `<image:image><image:loc>${esc(i)}</image:loc></image:image>`).join('')}</url>`).join('\n')}\n</urlset>\n`;
}

// ── AI-assistant friendly versions (llms.txt, llms-full.txt, page.md) ───────
const ops = (n) => `${n} ${n === 1 ? 'operator' : 'operators'}`;
const styleList = (c) => (c.trip_type_tags || []).filter((t) => !/^(Half Day|Full Day|Family Friendly)$/.test(t)).slice(0, 4).join(', ');
const oneLine = (c) => [
  c.location && `departs ${c.location}`,
  styleList(c),
  c.species?.length && `targets ${SEO.list(c.species.slice(0, 4))}`,
  c.price ? `from ${SEO.money(c.price)} per ${unit(c.priceUnit)}` : 'price on enquiry',
].filter(Boolean).join('; ');

// Destination pages a listing appears under (city/region page, else its state).
function destinations(cards) {
  const act = SEO.activeCards(cards);
  const out = [];
  for (const sk of STATE_KEYS.filter(live)) {
    const kids = SEO.childLocs(cards, sk);
    for (const k of kids) out.push([k, LOCS[k], SEO.locItems(cards, LOCS[k])]);
    const covered = new Set(kids.flatMap((k) => SEO.locItems(cards, LOCS[k]).map((c) => c.slug)));
    const rest = act.filter((c) => c.state === LOCS[sk].st && !covered.has(c.slug));
    if (rest.length) out.push([sk, { ...LOCS[sk], n: `elsewhere in ${LOCS[sk].n}` }, rest]);
  }
  return out;
}

function llms(cards) {
  const act = SEO.activeCards(cards);
  const lines = [
    '# Hooked Trips',
    '',
    `> Hooked Trips (hookedtrips.com) is an Australian fishing charter directory. It lists ${act.length} real, currently operating charter and fishing-guide businesses across ${SEO.stateList(cards)}, with their trips, published prices, target species, boats and departure points. Anglers compare operators and enquire directly through the site.`,
    '',
    `Listings are checked against each operator's own website and tourism listings and are updated regularly. Prices are as published by the operator. Every charter and destination page is also available as Markdown by adding .md to its URL (for example ${SITE}/fishing-charters/cairns.md). The complete directory as one Markdown file: ${SITE}/llms-full.txt`,
    '',
    '## Destinations',
    '',
    ...STATE_KEYS.filter(live).flatMap((sk) => [
      `- [${SEO.locH1(LOCS[sk])}](${SITE}/fishing-charters/${sk}): ${ops(SEO.locItems(cards, LOCS[sk]).length)}`,
      ...[...SEO.regionLocs(cards, sk), ...SEO.childLocs(cards, sk)].map((k) => `  - [${SEO.locH1(LOCS[k])}](${SITE}/fishing-charters/${k}): ${ops(SEO.locItems(cards, LOCS[k]).length)}`),
    ]),
    '',
    '## Species and fishing styles',
    '',
    ...SPECIES_KEYS.filter(live).map((k) => `- [${LOCS[k].h1}](${SITE}/fishing-charters/${k}): ${ops(SEO.locItems(cards, LOCS[k]).length)}`),
    '',
    ...destinations(cards).flatMap(([k, L, items]) => [
      `## Fishing charters ${L.n.startsWith('elsewhere') ? L.n : L.in}`,
      '',
      ...items.map((c) => `- [${c.name}](${SITE}/charters/${c.slug}): ${oneLine(c)}`),
      '',
    ]),
    '## About',
    '',
    `- [About Hooked Trips](${SITE}/about)`,
    `- [List your fishing charter](${SITE}/list-your-charter)`,
    `- [Contact](${SITE}/contact)`,
    '',
  ];
  return lines.join('\n');
}

const mdClean = (x) => String(x ?? '').replace(/\s+/g, ' ').trim();
const mdCell = (x) => mdClean(x).replace(/\|/g, '/');

function charterMd(op, cards) {
  const g = SEO.charterGuide(op, cards);
  const m = SEO.charterMeta(op, cards);
  const url = `${SITE}/charters/${op.slug}`;
  const L = [`# ${op.name}`, '', `> ${mdClean(m.desc)}`, '', `Page: ${url}`, ...(op.verified_at ? [`Last checked: ${op.verified_at} (against the operator's own website)`] : []), ''];
  if (g.place.L) L.push(`Destination guide: [${SEO.locH1(g.place.L)}](${SITE}/fishing-charters/${g.place.key})`, '');
  L.push('## At a glance', '', ...g.facts.map(([k, v]) => `- **${k}:** ${mdClean(v)}`), '');
  if (g.highlights.length) L.push('## Highlights', '', ...g.highlights.map((h) => `- ${mdClean(h)}`), '');
  L.push('## About', '');
  if (g.lead) L.push(mdClean(g.lead), '');
  L.push(mdClean(op.description), '');
  if ((op.trips || []).length) {
    L.push('## Trips', '');
    for (const t of op.trips) {
      L.push(`### ${mdClean(t.name)}`, '');
      const b = [
        t.duration_hours && `- Duration: ${SEO.hrs(t.duration_hours)}`,
        t.departure_time && `- Departs: ${t.departure_time}`,
        t.max_group && `- Group size: up to ${t.max_group}`,
        `- Price: ${t.price ? `${SEO.money(t.price)} per ${unit(t.price_model)}` : 'on enquiry'}`,
        t.target_species?.length && `- Targets: ${t.target_species.join(', ')}`,
        t.what_included?.length && `- Included: ${t.what_included.join(', ')}`,
        t.suitability_notes && `- Notes: ${mdClean(t.suitability_notes)}`,
      ].filter(Boolean);
      L.push(...b, '');
    }
  }
  if ((op.all_species || []).length) L.push('## What you could catch', '', ...op.all_species.map((x) => `- **${x.name}**${x.season ? ` (${x.season})` : ''}${x.notes ? `: ${mdClean(x.notes)}` : ''}`), '');
  if ((op.captains || []).length) L.push('## Crew', '', ...op.captains.map((c) => `- **${c.name}**${c.years_experience ? ` (${c.years_experience} years)` : ''}${c.bio ? `: ${mdClean(c.bio)}` : ''}`), '');
  if (op.cancellation_policy) L.push('## Cancellation policy', '', mdClean(op.cancellation_policy), '');
  if (op.weather_policy) L.push('## Weather policy', '', mdClean(op.weather_policy), '');
  L.push('## Frequently asked questions', '', ...g.faq.flatMap(([q, a]) => [`### ${q}`, '', mdClean(a), '']));
  L.push('## Enquire', '', `Send an enquiry to ${op.name} through Hooked Trips: ${url}`, '');
  return L.join('\n');
}

function locationMd(key, L, items, cards) {
  const g = SEO.locGuide(L, items, cards);
  const m = SEO.locMeta(key, L, items);
  const url = `${SITE}/fishing-charters/${key}`;
  const out = [`# ${SEO.locH1(L)}`, '', `> ${mdClean(g.summary || m.desc)}`, '', `Page: ${url}`, ...(g.reviewed ? [`Guide last reviewed: ${g.reviewed}`] : []), '', `## ${g.heading}`, '', ...g.paras.flatMap((p) => [mdClean(p), ''])];
  for (const x of g.sections) {
    out.push(`## ${x.h}`, '', ...(x.p || []).flatMap((p) => [mdClean(p), '']));
    if (x.items?.length) out.push(...x.items.map(([t, d]) => `- **${t}**${d ? `: ${mdClean(d)}` : ''}`), '');
  }
  if (g.suits.length) out.push(`## ${g.suitsTitle}`, '', ...g.suits.map(([t, d]) => `- **${t}**: ${mdClean(d)}`), '');
  if (g.compare.length) {
    out.push(`## ${g.compareTitle}`, '', '| Charter | Departs | Style | Duration | From | Main species |', '|---|---|---|---|---|---|',
      ...g.compare.map((r) => `| [${mdCell(r.name)}](${SITE}/charters/${r.slug}) | ${mdCell(r.from)} | ${mdCell(r.styles)} | ${mdCell(r.duration)} | ${mdCell(r.price)} | ${mdCell(r.species)} |`), '');
  }
  else out.push(`## Fishing charters ${L.in}`, '', ...items.map((c) => `- [${c.name}](${SITE}/charters/${c.slug}): ${oneLine(c)}`), '');
  out.push('## Frequently asked questions', '', ...g.faq.flatMap(([q, a]) => [`### ${q}`, '', mdClean(a), '']));
  for (const [h, ks] of SEO.subLocGroups(cards, key)) out.push(`## ${h}`, '', ...ks.map((k) => `- [${SEO.locH1(LOCS[k])}](${SITE}/fishing-charters/${k})`), '');
  if (g.sources.length) out.push('## Sources', '', ...g.sources.map((u) => `- ${u}`), '');
  return out.join('\n');
}

let fullCache = { key: null, text: '' };
function llmsFull(cards, ops) {
  // Rebuilt only when the deployed listing data changes.
  if (fullCache.key === cards && fullCache.ops === ops) return fullCache.text;
  const parts = [llms(cards), '', '---', ''];
  for (const [k, L] of Object.entries(LOCS)) {
    if (!live(k) || L.sp || L.tt) continue;
    parts.push(locationMd(k, L, SEO.locItems(cards, L), cards), '', '---', '');
  }
  for (const c of SEO.activeCards(cards)) {
    const op = ops.get(c.slug);
    if (op) parts.push(charterMd(op, cards), '', '---', '');
  }
  fullCache = { key: cards, ops, text: parts.join('\n') };
  return fullCache.text;
}

function mdResponse(request, text, canonical) {
  return new Response(request.method === 'HEAD' ? null : text, {
    headers: {
      'content-type': 'text/markdown;charset=UTF-8',
      'cache-control': 'public, max-age=3600',
      'x-robots-tag': 'noindex',
      ...(canonical ? { link: `<${canonical}>; rel="canonical"` } : {}),
    },
  });
}

// ── request handling ─────────────────────────────────────────────────────────
function htmlResponse(request, html, status, extraHeaders = {}) {
  return new Response(request.method === 'HEAD' ? null : html, {
    status,
    headers: {
      'content-type': 'text/html;charset=UTF-8',
      'cache-control': 'public, max-age=300',
      'x-prerendered': '1',
      ...extraHeaders,
    },
  });
}

const PAGE_RE = /^\/(?:$|app\/|(?:charters|fishing-charters|about|list-your-charter|contact|terms|privacy|admin)(?:\/|$)|sitemap\.xml$|llms(?:-full)?\.txt$)/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let path = url.pathname;

    if (request.method !== 'GET' && request.method !== 'HEAD') return env.ASSETS.fetch(request);

    // One canonical form per URL: no trailing slash (except the homepage).
    if (path.length > 1 && path.endsWith('/')) {
      return Response.redirect(url.origin + path.replace(/\/+$/, '') + url.search, 301);
    }

    // Everything that isn't a page (icons, data files…) is a static asset. Unknown
    // paths fall through to a real 404 instead of a copy of the homepage.
    const lower = path.toLowerCase();
    if (lower !== path && PAGE_RE.test(lower)) return Response.redirect(url.origin + lower + url.search, 301);
    if (path === '/index.html') return Response.redirect(url.origin + '/', 301);
    if (!PAGE_RE.test(path)) {
      const file = await env.ASSETS.fetch(request);
      if (file.status !== 404) return file;
      await file.body?.cancel();
    }

    const sh = await getShell(env, url.origin);
    if (path.startsWith('/app/')) {
      const f = appFile(sh, path);
      if (f) return f;
      // One record at a time for in-app navigation, so nobody downloads the whole directory.
      const d = path.match(/^\/app\/(op|guide)\/([^/]+)\.json$/);
      if (d) {
        const key = decodeURIComponent(d[2]);
        const rec = d[1] === 'op' ? await operator(env, url.origin, key) : (await loadGuides(env, url.origin))[key];
        return Response.json(rec ?? null, { status: rec ? 200 : 404, headers: { 'cache-control': 'public, max-age=300', 'x-robots-tag': 'noindex' } });
      }
    }
    const guides = await loadGuides(env, url.origin);
    const shell = sh.text;
    const c = data(shell);
    LIVE = new Set(SEO.liveLocKeys(c.cards));

    if (path === '/sitemap.xml') {
      return new Response(sitemap(c.cards, await loadOps(env, url.origin)), { headers: { 'content-type': 'application/xml;charset=UTF-8', 'cache-control': 'public, max-age=3600' } });
    }
    if (path === '/llms.txt') {
      return new Response(llms(c.cards), { headers: { 'content-type': 'text/plain;charset=UTF-8', 'cache-control': 'public, max-age=3600' } });
    }
    if (path === '/llms-full.txt') {
      const ops = await loadOps(env, url.origin);
      return new Response(llmsFull(c.cards, ops), { headers: { 'content-type': 'text/plain;charset=UTF-8', 'cache-control': 'public, max-age=3600' } });
    }
    let md;
    if ((md = path.match(/^\/charters\/([^/]+)\.md$/))) {
      const op = await operator(env, url.origin, decodeURIComponent(md[1]));
      if (op) return mdResponse(request, charterMd(op, c.cards), `${SITE}/charters/${op.slug}`);
    } else if ((md = path.match(/^\/fishing-charters\/([^/]+)\.md$/))) {
      const key = decodeURIComponent(md[1]);
      const L = Object.prototype.hasOwnProperty.call(LOCS, key) ? LOCS[key] : null;
      if (L && live(key)) return mdResponse(request, locationMd(key, L, SEO.locItems(c.cards, L), c.cards), `${SITE}/fishing-charters/${key}`);
    }

    let meta;
    let body;
    let status = 200;
    let extraHead = SSR_CSS;
    const headers = {};
    const act = SEO.activeCards(c.cards);
    let m;
    let opInline = '';
    let guideInline = '';

    if (path === '/') {
      meta = SEO.pageMeta('/', { count: act.length, cards: act });
      body = renderHome(c.cards);
      extraHead += '<link rel="preload" as="font" type="font/woff2" href="/fonts/familjen-grotesk-italic.woff2" crossorigin/>\n';
      extraHead += '<link rel="preload" as="image" href="/images/hero-marlin-1536.webp" imagesrcset="/images/hero-marlin-640.webp 640w, /images/hero-marlin-1024.webp 1024w, /images/hero-marlin-1536.webp 1536w" imagesizes="100vw" fetchpriority="high"/>\n';
    } else if (path === '/charters') {
      meta = SEO.pageMeta('/charters', { count: act.length, cards: SEO.photoFirst(act) });
      body = renderCharters(c.cards);
      extraHead += preloadCard(SEO.photoFirst(act));
    } else if ((m = path.match(/^\/charters\/([^/]+)$/))) {
      const op = await operator(env, url.origin, decodeURIComponent(m[1]));
      if (op) {
        opInline = inlineOp(op);
        extraHead += `<link rel="alternate" type="text/markdown" href="/charters/${esc(op.slug)}.md"/>\n`;
        meta = SEO.charterMeta(op, c.cards);
        body = renderCharter(op, c.cards);
      }
    } else if ((m = path.match(/^\/fishing-charters\/([^/]+)$/))) {
      const key = decodeURIComponent(m[1]);
      const L = Object.prototype.hasOwnProperty.call(LOCS, key) ? LOCS[key] : null;
      if (L && live(key)) {
        const items = SEO.locItems(c.cards, L);
        meta = SEO.locMeta(key, L, items);
        body = renderLocation(key, L, items, c.cards);
        extraHead += preloadCard(items);
        extraHead += `<link rel="alternate" type="text/markdown" href="/fishing-charters/${esc(key)}.md"/>\n`;
        if (guides[key]) guideInline = `${JSON.stringify(key)}:${JSON.stringify(guides[key]).replace(/</g, '\\u003c')}`;
      }
    } else if (Object.hasOwn(STATIC_HTML, path)) {
      meta = SEO.pageMeta(path);
      body = renderStatic(path, c.cards);
    } else if (/^\/admin(\/|$)/.test(path)) {
      meta = SEO.pageMeta('admin');
      body = '';
      extraHead = '';
      headers['x-robots-tag'] = 'noindex, nofollow';
    }

    if (!meta) {
      meta = SEO.pageMeta('404');
      body = render404(c.cards);
      status = 404;
      headers['x-robots-tag'] = 'noindex';
    }

    const { pre, between, after } = sh.parts;
    const { head, tail } = writeHead(pre, meta, extraHead);
    const pageData = [opInline && `window.__HK_OPS=[${opInline}]`, guideInline && `window.__HK_GUIDE={${guideInline}}`].filter(Boolean).join(';');
    const html = head + sh.css + tail + between + `<div id="root">${body || ''}</div>\n` + (pageData ? `<script>${pageData}</script>\n` : '') + sh.scripts + after;
    return htmlResponse(request, html, status, headers);
  },
};

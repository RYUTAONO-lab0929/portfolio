// Checks the built site in dist/ for the SEO basics: one absolute canonical per indexable page,
// unique title/description/H1, a real robots.txt and sitemap, a noindex 404, and the GA4 tag.
// Usage: npm run build && npm run check:seo
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const GA_ID = 'G-C5ZSLQ86TF';
const errors = [];
const fail = (msg) => errors.push(msg);
const read = (p) => readFileSync(join(dist, p), 'utf8');

const robots = read('robots.txt');
const sitemapLine = robots.match(/^Sitemap: (https:\/\/\S+)$/m);
if (!/^User-agent: \*/m.test(robots) || !sitemapLine) fail('robots.txt: missing User-agent or https Sitemap line');
const origin = sitemapLine ? new URL(sitemapLine[1]).origin : '';

const sitemap = read('sitemap.xml');
if (!sitemap.startsWith('<?xml') || !sitemap.includes('<urlset')) fail('sitemap.xml: not an XML urlset');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!locs.length) fail('sitemap.xml: no URLs');

const seen = { title: new Map(), description: new Map(), h1: new Map() };
for (const loc of locs) {
  const url = new URL(loc);
  if (url.origin !== origin) fail(`${loc}: sitemap URL is not on ${origin}`);
  if (!url.pathname.endsWith('/')) fail(`${loc}: sitemap URL should end with /`);
  const file = join(url.pathname, 'index.html').replace(/^\//, '');
  if (!existsSync(join(dist, file))) { fail(`${loc}: no built page (${file})`); continue; }
  const html = read(file);
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
  if (canonicals.length !== 1 || canonicals[0] !== loc) fail(`${loc}: canonical ${JSON.stringify(canonicals)}`);
  if (/noindex/.test(html)) fail(`${loc}: indexable page has noindex`);
  if (!html.includes(GA_ID)) fail(`${loc}: GA4 tag missing`);
  const og = html.match(/<meta property="og:image" content="(https:\/\/[^"]+)"/);
  if (!og) fail(`${loc}: og:image missing or not absolute`);
  const values = {
    title: html.match(/<title>([^<]*)<\/title>/)?.[1],
    description: html.match(/<meta name="description" content="([^"]*)"/)?.[1],
    h1: [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim()),
  };
  if (values.h1.length !== 1) fail(`${loc}: expected 1 H1, found ${values.h1.length}`);
  values.h1 = values.h1[0];
  for (const key of Object.keys(seen)) {
    if (!values[key]) fail(`${loc}: empty ${key}`);
    else if (seen[key].has(values[key])) fail(`${loc}: duplicate ${key} with ${seen[key].get(values[key])}`);
    else seen[key].set(values[key], loc);
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { fail(`${loc}: invalid JSON-LD`); }
  }
  for (const img of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(img[0])) fail(`${loc}: <img> without alt`);
}

const notFound = read('404.html');
if (!/<meta name="robots" content="noindex"/.test(notFound) || /rel="canonical"/.test(notFound)) fail('404.html: should be noindex without canonical');

const all = [robots, sitemap, notFound, ...locs.map((l) => read(join(new URL(l).pathname, 'index.html').replace(/^\//, '')))].join('\n');
if (/localhost|127\.0\.0\.1/.test(all)) fail('localhost found in built output');

if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join('\n')); process.exit(1); }
console.log(`✓ SEO checks passed for ${locs.length} sitemap URLs + robots.txt + 404 (${origin})`);

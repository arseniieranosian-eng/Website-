// Owner Mode (brief of 02.12.2026): on every built page the owner code stands in the same inline script as the GA loader and BEFORE it (the state is read before gtag.js can be requested),
// uses the key seo_owner_mode and the ga-disable lock, and no service URL (?owner=...) appears in the sitemap, canonical, hreflang or internal links.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : n.endsWith('.html') ? [p] : []; });
const errors = [];
let n = 0;
for (const f of walk('dist')) {
  const h = readFileSync(f, 'utf8');
  if (!h.includes('window.__loadGA')) continue; // pages without the analytics block (redirect stubs)
  n++;
  const i = h.indexOf("var OWNER_KEY = 'seo_owner_mode'");
  const j = h.indexOf('googletagmanager.com/gtag/js');
  const k = h.indexOf("window['ga-disable-' + gaId] = true");
  if (i < 0 || k < 0) { errors.push(`${f}: owner code missing`); continue; }
  if (!(i < k && k < j)) errors.push(`${f}: the owner state must be read before the gtag.js loader`);
  if (!/id="owner-mode-badge"|owner-mode-badge/.test(h) || !h.includes('Owner Mode \\u2014 GA4 disabled')) errors.push(`${f}: badge missing`);
  if (/[?&]owner=/.test(h.replace(/<script[\s\S]*?<\/script>/g, ''))) errors.push(`${f}: a link / meta with ?owner=`);
}
if (/owner=/.test(readFileSync('dist/sitemap.xml', 'utf8'))) errors.push('sitemap.xml has ?owner=');
if (n < 100) errors.push(`only ${n} pages carry the analytics block`);
if (errors.length) { console.error('✗ check-owner-mode:\n  - ' + errors.slice(0, 20).join('\n  - ')); process.exit(1); }
console.log(`✓ check-owner-mode: ok (${n} pages)`);

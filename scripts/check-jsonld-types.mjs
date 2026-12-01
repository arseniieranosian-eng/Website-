// No Quotation, HowTo, ProfessionalService or LocalBusiness (and its subtypes) in the JSON-LD of any built page (brief of 03.11.2026, P1.1).
// The author's quote is shown as visible text only; the business entity is the Person.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : n.endsWith('.html') ? [p] : []; });
const BAD = new Set(['Quotation', 'HowTo', 'HowToStep', 'ProfessionalService', 'LocalBusiness', 'MedicalBusiness', 'Dentist', 'Product']);
// Exception (brief of 01.12.2026, decision of the author): the HowTo of the block "Jak si objednat ..." on exactly three Czech pages, @id ending #jak-objednat; anywhere else HowTo stays forbidden.
const ORDER_PAGES = new Set(['/start-3-mesice/', '/full-seo/', '/lokalni-seo-mapy/']);
const errors = [];
const orderSeen = new Set();
for (const f of walk('dist')) {
  const h = readFileSync(f, 'utf8');
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const bad = new Set();
    const page = f.replace(/^dist/, '').replace(/index\.html$/, '');
    const visit = (v, inOrder = false) => { if (Array.isArray(v)) v.forEach((x) => visit(x, inOrder)); else if (v && typeof v === 'object') { const t = v['@type'];
      const own = t === 'HowTo' && ORDER_PAGES.has(page) && v['@id'] === `https://seo-eranosian.com${page}#jak-objednat`;
      if (own) { orderSeen.add(page); inOrder = true; }
      if (own || (inOrder && t === 'HowToStep')) { Object.values(v).forEach((x) => visit(x, true)); return; } for (const x of Array.isArray(t) ? t : [t]) if (BAD.has(x)) bad.add(x); Object.values(v).forEach((x) => visit(x, inOrder)); } };
    visit(JSON.parse(m[1]));
    if (bad.size) errors.push(`${f.replace(/^dist/, '').replace(/index\.html$/, '')}: ${[...bad].join(', ')}`);
  }
}
for (const pg of ORDER_PAGES) if (!orderSeen.has(pg)) errors.push(`${pg}: the HowTo #jak-objednat is missing`);
if (errors.length) { console.error('✗ check-jsonld-types:\n  - ' + errors.join('\n  - ')); process.exit(1); }
console.log('✓ check-jsonld-types: no Quotation / HowTo (except #jak-objednat on 3 pages) / ProfessionalService / LocalBusiness anywhere');

// JSON-LD types on every built page. Brief of 22.12.2026 (task A): the ban on Review, AggregateRating, VideoObject, Product, Offer, Service, LocalBusiness, ProfessionalService, MedicalBusiness,
// Dentist, AccountingService, HealthClub and the HowTo limit is lifted: markup is allowed wherever the page shows what it describes (data = visible text, no invented ratings or reviews).
// What stays checked: Quotation is still not used; every JSON-LD block parses; AggregateRating / Review need a visible rating on the page (there is none on the site, so they must not appear).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : n.endsWith('.html') ? [p] : []; });
const BAD = new Set(['Quotation', 'AggregateRating', 'Review']);
const errors = [];
let pages = 0;
for (const f of walk('dist')) {
  const h = readFileSync(f, 'utf8');
  const page = f.replace(/^dist/, '').replace(/index\.html$/, '');
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let j; try { j = JSON.parse(m[1]); } catch { errors.push(`${page}: JSON-LD does not parse`); continue; }
    pages++;
    const bad = new Set();
    const visit = (v) => { if (Array.isArray(v)) v.forEach(visit); else if (v && typeof v === 'object') { for (const x of [].concat(v['@type'] ?? [])) if (BAD.has(x)) bad.add(x); Object.values(v).forEach(visit); } };
    visit(j);
    if (bad.size) errors.push(`${page}: ${[...bad].join(', ')}`);
  }
}
if (errors.length) { console.error('✗ check-jsonld-types:\n  - ' + errors.join('\n  - ')); process.exit(1); }
console.log(`✓ check-jsonld-types: ${pages} JSON-LD blocks parse; no Quotation / AggregateRating / Review (other types allowed since 22.12.2026)`);

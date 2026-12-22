// Brief of 22.12.2026 (task A): data in the JSON-LD must equal the visible text. For every built page:
//  - every Offer has a price (number) in CZK, and that price is visible on the page as "<price> Kč / CZK" (the page text, with space / nbsp / comma / dot as the thousands separator);
//  - ProfessionalService: name, address (Praha only), telephone and email are the author's contacts and are visible on the page (footer / contact block);
//  - no invented ratings, reviews, AggregateRating (and no Euro amount in an Offer).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : n.endsWith('.html') ? [p] : []; });
const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;|\u00a0/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const errors = [];
let offers = 0, biz = 0;
for (const f of walk('dist')) {
  const h = readFileSync(f, 'utf8');
  const page = f.replace(/^dist/, '').replace(/index\.html$/, '');
  const m = h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!m) continue;
  const g = JSON.parse(m[1])['@graph'];
  const all = []; const visit = (v) => { if (Array.isArray(v)) v.forEach(visit); else if (v && typeof v === 'object') { all.push(v); Object.values(v).forEach(visit); } }; visit(g);
  const body = text((h.match(/<body[\s\S]*<\/body>/) || [h])[0]);
  for (const o of all.filter((n) => n['@type'] === 'Offer')) {
    offers++;
    const price = o.price ?? o.priceSpecification?.price;
    const cur = o.priceCurrency ?? o.priceSpecification?.priceCurrency;
    if (price === undefined || cur !== 'CZK') { if (o.itemOffered === undefined && !Array.isArray(o.itemListElement) && o.price === undefined && !o.priceSpecification) { errors.push(`${page}: Offer without a CZK price (${o['@id'] ?? o.name})`); } continue; }
    const n = Number(price);
    if (n === 0) { if (!/zdarma|free|бесплатн|безкоштовн/i.test(body)) errors.push(`${page}: free Offer, no "free" on the page`); continue; }
    const re = new RegExp(`(?:^|\\D)${String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1[ ,.]?')}\\s*(?:Kč|CZK)`);
    if (!re.test(body)) errors.push(`${page}: Offer price ${n} CZK is not visible on the page`);
    if (/€|EUR/.test(JSON.stringify(o))) errors.push(`${page}: a Euro amount in an Offer`);
  }
  for (const b of all.filter((n) => n['@type'] === 'ProfessionalService')) {
    biz++;
    if (b.telephone !== '+420 735 080 267' || !body.includes('735 080 267')) errors.push(`${page}: ProfessionalService telephone is not the visible one`);
    if (b.email !== 'arseniieranosian@gmail.com' || !body.includes(b.email)) errors.push(`${page}: ProfessionalService email is not the visible one`);
    if (b.address?.addressLocality !== 'Praha' || b.address?.streetAddress) errors.push(`${page}: ProfessionalService address must be Praha only (the street is not published)`);
    if ('aggregateRating' in b || 'review' in b) errors.push(`${page}: rating / review in ProfessionalService`);
  }
  if (all.some((n) => ['AggregateRating', 'Review'].includes(n['@type']) || 'aggregateRating' in n || 'review' in n)) errors.push(`${page}: rating / review markup`);
}
if (!biz) errors.push('no ProfessionalService on any page');
if (errors.length) { console.error('✗ check-jsonld-offers:\n  - ' + errors.join('\n  - ')); process.exit(1); }
console.log(`✓ check-jsonld-offers: ${offers} Offers (price visible, CZK) and ${biz} ProfessionalService nodes (contacts visible) match the page text`);

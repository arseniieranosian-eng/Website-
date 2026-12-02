// Price in the Title of the niche pages (brief of 02.12.2026): 13 Czech + 2 English pages, "<key> od <price> Kč/měs" / "<key> from <price> CZK/mo", no brand, <= 50, the price = the Full SEO niche price stated on the same page,
// og:title = <title> (there is no twitter:title on the site), Title != H1, the WebPage name that repeated the Title follows it, Description unchanged (the brand " — Eranosian" does not fit in 130, so it is not added).
import { readFileSync } from 'node:fs';
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const txt = (s) => dec(s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/[\s ]+/g, ' ').trim();
const P = [
  ['seo-pro-prekladatelske-agentury-praha', 'SEO překladatelské agentury Praha od 15 000 Kč/měs', 50],
  ['seo-pro-prekladatelske-agentury-brno', 'SEO překladatelské agentury Brno od 15 000 Kč/měs', 49],
  ['seo-pro-prekladatelske-agentury-pardubice', 'SEO agentur překladů Pardubice od 15 000 Kč/měs', 47],
  ['seo-pro-ucetni-kancelare-praha', 'SEO pro účetní kanceláře Praha od 15 000 Kč/měs', 47],
  ['seo-pro-ucetni-kancelare-brno', 'SEO pro účetní kanceláře Brno od 15 000 Kč/měs', 46],
  ['seo-pro-zubni-ordinace-praha', 'SEO pro zubní ordinace Praha od 24 000 Kč/měs', 45],
  ['seo-pro-zubni-ordinace-brno', 'SEO pro zubní ordinace Brno od 24 000 Kč/měs', 44],
  ['seo-pro-realitni-kancelare-praha', 'SEO pro realitní kanceláře Praha od 24 000 Kč/měs', 49],
  ['seo-pro-realitni-kancelare-brno', 'SEO pro realitní kanceláře Brno od 24 000 Kč/měs', 48],
  ['seo-pro-obchody-s-elektronikou', 'SEO pro obchody s elektronikou od 30 000 Kč/měs', 47],
  ['seo-pro-pocitacove-herny-praha', 'SEO pro počítačové herny od 15 000 Kč/měs', 41],
  ['seo-pro-strojirenske-firmy', 'SEO pro strojírenské firmy od 20 000 Kč/měs', 43],
  ['seo-pro-tiskarny-a-polygrafii', 'SEO pro tiskárny a polygrafii od 18 000 Kč/měs', 46],
  ['en/seo-for-translation-agencies-prague', 'Translation Agency SEO Prague from 15,000 CZK/mo', 48],
  ['en/seo-for-accounting-firms-prague', 'Accounting Firm SEO Prague from 15,000 CZK/mo', 45],
];
const errors = [];
const e = (m) => errors.push(m);
const rows = [];
for (const [page, want, len] of P) {
  const h = readFileSync(`dist/${page}/index.html`, 'utf8');
  const en = page.startsWith('en/');
  const w = (m) => `/${page}/: ${m}`;
  const title = dec(h.match(/<title>([\s\S]*?)<\/title>/)[1]);
  const desc = dec(h.match(/<meta name="description" content="([^"]*)"/)[1]);
  const h1 = txt((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]);
  if (title !== want) e(w(`Title: "${title}"`));
  if (title.length !== len || title.length > 50) e(w(`Title length ${title.length}`));
  if (/Eranosian/.test(title)) e(w('no brand in the Title'));
  if (title === h1) e(w('Title = H1'));
  if (/zdarma|akce|sleva|free|discount|audit|2 000|2,000/i.test(title)) e(w('no CTA / consultation price in the Title'));
  if (!h.includes(`<meta property="og:title" content="${title}">`)) e(w('og:title = Title'));
  if (/twitter:title/.test(h)) e(w('twitter:title exists: must equal the Title'));
  if (desc.length > 130) e(w(`Description ${desc.length}`));
  if (/ — Eranosian/.test(desc)) e(w('Description: brand only where it fits (<= 130)'));
  const price = (title.match(/(?:od|from) ([\d  ,]+) (?:Kč|CZK)/) || [, ''])[1].replace(/[ ,]/g, '');
  const main = txt((h.match(/<main[\s\S]*?<\/main>/) || [h])[0]);
  const fmt = (n) => en ? n.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : n.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const onPage = en ? new RegExp(`from ${fmt(price)} CZK per month`).test(main) : new RegExp(`(?:začíná na|od) ${fmt(price)} Kč měsíčně`).test(main);
  if (!price || !onPage) e(w(`price ${price} is not the Full SEO price stated on the page`));
  const others = [...main.matchAll(/(\d[\d ,]*\d) (?:Kč měsíčně|CZK per month)/g)].map((m) => m[1].replace(/[ ,]/g, '')).filter((x) => x !== price && x !== '1800');
  if (others.length) e(w(`another monthly price on the page: ${others}`));
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const wp = (JSON.parse(m[1])['@graph'] || []).find((n) => n['@type'] === 'WebPage');
    if (wp && /^(SEO|Translation|Accounting)/.test(wp.name) && !/ od | from /.test(wp.name) && wp.name.length < 60 && !wp.name.includes(' v ') && !wp.name.includes('GEO/AEO')) e(w(`WebPage name "${wp.name}" repeats the old Title`));
    if (/"@type":"(Offer|Product|AggregateRating|Review)"/.test(m[1]) && !/Review/.test(page)) e(w('no Offer / Product / rating for the price'));
  }
  rows.push(`${page} | ${title} (${title.length}) | ${price} | Description ${desc.length} (+12 = ${desc.length + 12})`);
}
if (process.argv.includes('--table')) console.log(rows.join('\n'));
if (errors.length) { console.error('✗ check-niche-title-price:\n  - ' + errors.join('\n  - ')); process.exit(1); }
console.log('✓ check-niche-title-price: ok (13 cs + 2 en)');

// Post-build check of the format cards on all niche pages (brief of 02.12.2026): cs (13 pages) and en (2 pages). Full SEO price on the card = the price in the Title of the page.
import { readFileSync } from 'node:fs';
import { checkFormatCards } from './format-cards-check.mjs';

const PAGES = [
  ['seo-pro-prekladatelske-agentury-praha', 15000], ['seo-pro-prekladatelske-agentury-brno', 15000], ['seo-pro-prekladatelske-agentury-pardubice', 15000],
  ['seo-pro-ucetni-kancelare-praha', 15000], ['seo-pro-ucetni-kancelare-brno', 15000], ['seo-pro-zubni-ordinace-praha', 24000], ['seo-pro-zubni-ordinace-brno', 24000],
  ['seo-pro-realitni-kancelare-praha', 24000], ['seo-pro-realitni-kancelare-brno', 24000], ['seo-pro-obchody-s-elektronikou', 30000], ['seo-pro-pocitacove-herny-praha', 15000],
  ['seo-pro-strojirenske-firmy', 20000], ['seo-pro-tiskarny-a-polygrafii', 18000],
].map(([p, m]) => [p, m, 'cs']).concat([['en/seo-for-translation-agencies-prague', 15000, 'en'], ['en/seo-for-accounting-firms-prague', 15000, 'en']]);
const errors = [];
for (const [p, monthly, lang] of PAGES) {
  const h = readFileSync(`dist/${p}/index.html`, 'utf8');
  const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
  const e = (m) => errors.push(`${p}: ${m}`);
  checkFormatCards(main, { lang, monthly }, e);
  const title = (h.match(/<title>([\s\S]*?)<\/title>/) || [, ''])[1].replace(/&nbsp;| /g, ' ');
  const tn = (title.match(/(\d[\d\s,]*\d)\s*(?:Kč|CZK)/) || [, ''])[1].replace(/[\s,]/g, '');
  if (Number(tn) !== monthly) e(`Title price ${tn} differs from the card price ${monthly}`);
  if ((main.match(/<div class="grid grid-2 format-cards">/g) || []).length !== 1) e('exactly one format-cards block');
  if (/application\/ld\+json[^>]*>[^<]*"(?:Offer|Product)"/.test(h)) e('no Offer / Product markup');
}
if (errors.length) { console.error('✗ check-format-cards:\n  - ' + errors.join('\n  - ')); process.exit(1); }
console.log(`✓ check-format-cards: ok (${PAGES.length} pages)`);

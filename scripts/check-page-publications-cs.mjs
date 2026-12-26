// /odborne-publikace/ (cs only, brief of 22.12.2026): meta, H1, no hreflang, canonical, 4 cards in order, external links, badge, JSON-LD, menu + footer, sitemap.
import { readFileSync, existsSync } from 'node:fs';
const errors = [];
const e = (m) => errors.push(m);
const f = 'dist/odborne-publikace/index.html';
if (!existsSync(f)) { console.error('✗ check-page-publications-cs: page missing'); process.exit(1); }
const h = readFileSync(f, 'utf8');
const nb = (s) => s.replace(/\u00a0|&nbsp;/g, ' ');
const txt = (s) => nb(s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' '));
const title = h.match(/<title>([^<]*)<\/title>/)?.[1];
const desc = h.match(/<meta name="description" content="([^"]*)"/)?.[1];
if (title !== 'Odborné publikace – Arsenii Eranosian') e(`title: ${title}`);
if (desc !== 'Články a výzkumy o SEO, GEO/AEO a lokalizaci webů, které jsem publikoval na externích odborných webech.') e(`description: ${desc}`);
if ((h.match(/<h1[^>]*>([^<]*)<\/h1>/)?.[1] || '').trim() !== 'Odborné publikace') e('H1');
if (!h.includes('<link rel="canonical" href="https://seo-eranosian.com/odborne-publikace/"')) e('canonical');
if (/hreflang=/.test(h.replace(/<ul class="lang-switch"[\s\S]*?<\/ul>/, '').replace(/<a [^>]*hreflang=[^>]*>/g, ''))) e('hreflang present');
if (/<link rel="alternate" hreflang/.test(h)) e('hreflang <link> present');
const lead = 'Publikuji odborné články a výzkumy na externích webech. Níže najdete přehled mých dosavadních publikací o SEO, GEO/AEO a lokalizaci.';
if (!txt(h).includes(lead)) e('intro paragraph');
if ((h.match(/<h2[^>]*>Články a výzkumy<\/h2>/g) || []).length !== 1) e('H2 Články a výzkumy');
const cards = [...h.matchAll(/<a class="publication-card"[^>]*>[\s\S]*?<\/a>/g)].map((m) => m[0]);
if (cards.length !== 4) e(`4 cards expected, found ${cards.length}`);
const want = [
  ['https://ceskyexpert.cz/marketing-a-seo/geo-optimalizace/', 'ceskyexpert.cz', '26. 12. 2026', 'GEO optimalizace: jak být vidět v AI vyhledávačích'],
  ['https://media24.cz/article/stomatologie-v-praze-google-a-seznam-ukazuji-z-velke-casti-jine-weby', 'media24.cz', '22. 12. 2026', 'Stomatologie v Praze: Google a Seznam ukazují z velké části jiné weby'],
  ['https://freshmedia.site/blog/seo-vs-geo', 'freshmedia.site', '5. 12. 2026', 'SEO и GEO/AEO: что остаётся прежним, а что меняется'],
  ['https://kbpreklady.com/informacni-clanky/lokalizace-webu-ne-jen-preklad', 'kbpreklady.com', '30. 7. 2026', 'Lokalizace webu pro zahraniční trh: víc než jen překlad']
];
want.forEach(([url, site, date, ttl], i) => {
  const c = cards[i] || '';
  const t = txt(c);
  if (!c.includes(`href="${url}"`)) e(`card ${i + 1}: href`);
  if (!/target="_blank"/.test(c) || !/rel="noopener"/.test(c)) e(`card ${i + 1}: target/rel`);
  if (!t.includes(site) || !t.includes(date) || !t.includes(ttl)) e(`card ${i + 1}: site/date/title`);
  if (!/<img[^>]*class="publication-card__image"[^>]*width="960" height="540"/.test(c)) e(`card ${i + 1}: image 16:9`);
  if ((i === 2) !== /v ruštině<\/span>/.test(c)) e(`card ${i + 1}: language badge only on the Russian one`);
});
if (/KB P[ŘR]EKLADY|KB Překlady|kb-preklady/i.test(txt(h))) e('client name must not appear in the visible text (anonymisation, check-case-cs)');
// JSON-LD
const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => { const j = JSON.parse(m[1]); return j['@graph'] || [j]; });
const types = new Set(ld.flatMap((n) => [].concat(n['@type'])));
for (const t of ['WebPage', 'CollectionPage', 'BreadcrumbList', 'Person', 'WebSite', 'ItemList']) if (!types.has(t)) e(`JSON-LD type ${t}`);
const list = ld.find((n) => n['@type'] === 'ItemList');
if (!list || list.itemListElement.length !== 4 || list.itemListElement.some((x, i) => x.url !== want[i][0] || nb(x.name) !== want[i][3])) e('ItemList must equal the visible cards');
const bc = ld.find((n) => n['@type'] === 'BreadcrumbList');
if (!bc || bc.itemListElement.map((x) => x.name).join(' > ') !== 'Domů > Odborné publikace') e(`breadcrumb: ${bc && bc.itemListElement.map((x) => x.name).join(' > ')}`);
// menu: "Kdo jsem" ends with the new page (cs), footer link, other languages untouched
const who = h.match(/id="nav-who">([\s\S]*?)<\/ul>/)?.[1] || '';
const names = [...who.matchAll(/<a [^>]*>([^<]*)<\/a>/g)].map((m) => m[1].trim());
if (names.join(' | ') !== 'O mně | Recenze | Časté dotazy | Odborné publikace') e(`Kdo jsem menu: ${names.join(' | ')}`);
if (!/<footer[\s\S]*href="\/odborne-publikace\/"[\s\S]*<\/footer>/.test(h)) e('footer link');
for (const p of ['dist/en/index.html', 'dist/ru/index.html', 'dist/uk/index.html']) if (existsSync(p) && /odborne-publikace/.test(readFileSync(p, 'utf8'))) e(`${p}: link must exist only on the Czech pages`);
if (!/<loc>https:\/\/seo-eranosian\.com\/odborne-publikace\/<\/loc>/.test(readFileSync('dist/sitemap.xml', 'utf8'))) e('sitemap');
if (errors.length) { console.error('✗ check-page-publications-cs:\n' + errors.map((x) => '  - ' + x).join('\n')); process.exit(1); }
console.log('✓ check-page-publications-cs: ok (4 cards, order, links, badge, JSON-LD, menu, footer, sitemap)');

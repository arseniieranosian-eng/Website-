// Shared check of the "Kolik to stojí?" format cards (FormatCards.astro, brief of 02.12.2026): intro line + 4 cards, exact prices, no price paragraph, no forbidden words.
// Usage: checkFormatCards(rawMainHtml, { lang: 'cs' | 'en', monthly: 15000 }, e)
const NB = ' ';
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const txt = (s) => dec(s.replace(/<[^>]+>/g, ' ')).replace(/[\s ]+/g, ' ').trim();
const num = (n, lang) => (lang === 'cs' ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : n.toLocaleString('en-US'));
export function checkFormatCards(main, { lang, monthly }, e) {
  const cards = [...main.matchAll(/<div class="card format-card">([\s\S]*?)<\/div>/g)].map((m) => m[1]);
  if (cards.length !== 4) { e(`format cards: ${cards.length} instead of 4`); return; }
  const t = cards.map((c) => txt(c));
  const kc = lang === 'cs' ? 'Kč' : 'CZK';
  const eur = (n) => `(approx. €${Math.round(n / 24.435 / 10) * 10})`.replace(/(\d)(\d{3})\)/, '$1,$2)');
  const want = lang === 'cs' ? [
    [`od 2 000 ${kc} za hodinu`, `3 000 ${kc} s auditem a plánem na 12 měsíců`, 'Rozhovor o webu a dalším postupu.', 'Více o konzultaci'],
    [`50 000 ${kc} za 3 měsíce`, `25 000 ${kc} na začátku, dalších 25 000 ${kc} po dohodě`, 'Písemná smlouva.', 'Více o SEO Startu'],
    [`od ${num(monthly, lang)} ${kc} měsíčně`, 'Roční písemná smlouva, každý měsíc se platí předem.', 'Více o Full SEO'],
    ['Samostatně za zvláštní cenu, součástí Startu i Full SEO.', 'Minimální délka 4 měsíce.', 'Více o mapách'],
  ] : [
    [`from 2,000 ${kc} per hour ${eur(2000)}`, `3,000 ${kc} ${eur(3000)} with an audit and a 12-month plan`],
    [`50,000 ${kc} for 3 months ${eur(50000)}`, `25,000 ${kc} ${eur(25000)} at the start, another 25,000 ${kc} by agreement`, 'Written contract.'],
    [`from ${num(monthly, lang)} ${kc} per month ${eur(monthly)}`, 'One-year written contract, each month paid in advance.'],
    ['Priced separately; included in Start and Full SEO.', 'Minimum 4 months.'],
  ];
  want.forEach((parts, i) => { for (const p of parts) if (!t[i].includes(p)) e(`format card ${i + 1}: missing "${p}" in "${t[i]}"`); });
  const links = cards.map((c) => (c.match(/<a class="link-arrow" href="([^"]+)"/) || [, ''])[1]);
  const wantLinks = lang === 'cs' ? ['/konzultace/', '/start-3-mesice/', '/full-seo/', '/lokalni-seo-mapy/'] : ['/en/consulting/', '/en/3-month-start/', '/en/full-seo/', '/en/maps/'];
  if (JSON.stringify(links) !== JSON.stringify(wantLinks)) e(`format card links: ${JSON.stringify(links)}`);
  if (cards.some((c) => /class="btn/.test(c))) e('format cards: links, not buttons');
  const i0 = main.indexOf('<div class="grid grid-2 format-cards">');
  const before = main.slice(Math.max(0, i0 - 400), i0);
  const intro = lang === 'cs' ? 'Začnete bezplatným auditem technických chyb. Formát spolupráce vybereme až po něm.' : 'You start with a free audit of technical errors. We choose the format after it.';
  if (!before.includes(`<p class="answer">${intro}</p>`)) e('format cards: intro line');
  if (/Konzultace stojí|A consultation costs 2,000 CZK per hour/.test(before)) e('format cards: the price paragraph must be gone from the block');
  if (lang === 'en' && !main.includes('Euro amounts are approximate, at the Czech National Bank rate of 27 November 2026: 1 EUR = 24.435 CZK.')) e('format cards: EN rate note');
  if (/záruk|garantuj|za výsledek|DPH|VAT|guarantee/i.test(cards.join(' '))) e('format cards: no guarantee / result / VAT wording');
}

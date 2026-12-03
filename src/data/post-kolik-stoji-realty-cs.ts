// Czech content of the blog article /blog/kolik-stoji-seo-pro-realitni-kancelar/ (brief of 03.12.2026, block "Realitní kanceláře"): the decisive article of the real-estate funnel, about the PRICE, not the result.
// Facts only from the service pages (Konzultace, SEO Start, Full SEO) and the niche page of the real-estate agencies (Full SEO from 24 000 Kč per month). No promises of a result, term, position or number of enquiries;
// no "payment for result", no VAT, no prices of other niches, no portal / site names, no ratings or reviews, no reviewer. The prices come from the single sources (consulting-shared, start-shared, niche-prices).
// The author's quote is a plain blockquote without Quotation markup (the wording is the brief's; the author confirms it before publishing). Question 5 of the FAQ rests on the neighbouring articles (the author confirms it).
import { walk } from '../lib/cs-typo';
import { fmtKc, PRICES } from './consulting-shared';
import { START_PAYMENTS, START_PRICE } from './start-shared';
import { NICHE_PRICE } from './niche-prices';

// Date of publication: the author sets it by hand on the day the article goes out (the brief: 3. 12. 2026). Do NOT bump it when the page is edited.
export const POST_KOLIK_STOJI_REALTY_PUBLISHED = '2026-12-03';
export const KOLIK_STOJI_STATUS_DATE = '3. 12. 2026'; // the date of the price status in the source line (K4)

// Prices for the calculator and the text: ONE place (update when the prices change). Full SEO for real-estate agencies: niche-prices.ts.
export const CALC_PRICES = { consulting: PRICES.audit, start: START_PRICE, fullYear: NICHE_PRICE.realty.monthly * 12 } as const;

const [PAY1, PAY2] = START_PAYMENTS;
const Q = fmtKc(PRICES.questions);
const A = fmtKc(PRICES.audit);
const S = fmtKc(START_PRICE);
const F = fmtKc(NICHE_PRICE.realty.monthly);

const raw = {
  lang: 'cs' as const,
  authorLabel: 'Autor',
  authorName: 'Arsenii Eranosian',
  readLabel: 'Čtení',
  readUnit: 'min',
  publishedLabel: 'Publikováno',
  cover: { src: '/images/blog/kolik-stoji-seo-pro-realitni-kancelar.webp', width: 1200, height: 630, alt: 'Ilustrace: web realitní kanceláře se třemi formáty spolupráce a kalkulačka' },

  lead: 'Článek ukazuje, kolik stojí konzultace, SEO Start a Full SEO pro realitní kancelář a z čeho se cena skládá. Je o ceně, ne o výsledku: žádný výsledek ani pozici nezaručuji.',

  priceTitle: 'Kolik stojí SEO pro realitní kancelář?',
  priceAnswer: `Konzultace stojí od ${Q} za hodinu, s auditem a plánem na 12 měsíců ${A}. SEO Start stojí ${S} za 3 měsíce. Full SEO pro realitní kancelář stojí od ${F} měsíčně při roční smlouvě. Bezplatný audit se týká jen technických chyb. Výsledek ani pozici nezaručuji.`,
  sourceLabel: 'Zdroj:',
  source: { before: 'stránky', consulting: 'Konzultace', mid1: ',', start: 'SEO Start', mid2: 'a', full: 'Full SEO', after: `na tomto webu, stav k ${KOLIK_STOJI_STATUS_DATE}.` },
  landingLead: 'Podrobnosti pro obor:',
  landingPraha: 'SEO pro realitní kanceláře v Praze',
  landingBrno: 'SEO pro realitní kanceláře v Brně',

  partsTitle: 'Z čeho se skládá cena?',
  partsAnswer: 'Cena Full SEO závisí na rozsahu práce a oboru. U realitní kanceláře ji nejvíc určuje počet stránek, které je třeba udržet v pořádku: nabídky, lokality, makléři a texty. Roční smlouvu uzavírám po bezplatném auditu. Tabulka ukazuje, co z toho poznáte na svém webu.',
  quote: 'Cena Full SEO závisí na tom, kolik stránek je potřeba udržet v pořádku.',
  parts: {
    head: ['Co ovlivňuje cenu', 'Jak se to projeví u realitní kanceláře', 'Jak to poznáte na svém webu'],
    rows: [
      ['Nabídky nemovitostí', 'Čím víc nabídek a čím častěji se mění, tím víc stránek je třeba hlídat, včetně prodaných', 'Kolik adres nabídek je v sitemapě a co se s nimi děje po prodeji'],
      ['Filtry a duplicity', 'Filtry vytvářejí stránky, které se mohou lišit jen málo', 'Vyzkoušejte filtr v nabídkách a sledujte, zda se mění adresa'],
      ['Stránky lokalit', 'Pro každou čtvrť nebo městskou část je potřeba stránka s vlastním obsahem, ne šablona', 'Spočítejte lokality, ve kterých kancelář působí'],
      ['Pobočky a makléři', 'Každá pobočka a každý makléř znamená stránku a údaje, které kancelář ověřuje', 'Kolik poboček a makléřů má web'],
      ['Texty', 'Stránky služeb, lokalit a FAQ je potřeba napsat a ověřit', 'Které stránky už mají vlastní text'],
    ],
  },
  partsNote: 'Tabulka neříká, kolik která položka stojí. Přesný rozsah poznám až po bezplatném auditu.',

  formatsTitle: 'Co dostanete v jednotlivých formátech?',
  formatsAnswer: 'Tabulka ukazuje, co je v ceně každého formátu. Vychází z mých stránek služeb k 3. 12. 2026. U konzultace dostanete odpovědi a plán, u Startu a Full SEO práci na webu s týdenním reportem. Přesný rozsah Full SEO určuji individuálně a upřesním ho po bezplatném auditu.',
  formats: {
    head: ['', 'Konzultace', 'SEO Start', 'Full SEO'],
    rows: [
      ['Cena', `od ${Q} za hodinu; ${A} s auditem a plánem na 12 měsíců`, `${S} za 3 měsíce`, `od ${F} měsíčně (pro realitní kanceláře)`],
      ['Platba', '—', `${fmtKc(PAY1)} na začátku, dalších ${fmtKc(PAY2)} po dohodě; písemná smlouva`, 'každý měsíc předem; roční písemná smlouva'],
      ['Délka', '1 hodina; u varianty s auditem bez časového omezení', '3 měsíce', '12 měsíců'],
      ['Co dostanete', 'Odpovědi na otázky k webu a SEO a krátké písemné shrnutí; u varianty s auditem prezentace s plánem na 12 měsíců. Práci neprovádím.', 'Audit a opravy, analýza klíčových slov a konkurence, návrh struktury, optimalizace hlavních stránek, GA4 a Search Console, profily na Google, Mapy.com a Firmy.cz, optimalizace pro AI, týdenní report. 1. měsíc: audit a plán na 12 měsíců. 2. měsíc: obsah a optimalizace podle dotazů klientů. 3. měsíc: škálování, odkazy, vyhodnocení.', 'SEO audit webu, analýza klíčových slov, on-page SEO, obsah každý měsíc (rozsah volím individuálně), průběžný technický dohled, GA4 a Search Console, linkbuilding, profily na mapách bez omezení počtu, roční strategie, čtvrtletní plány priorit a roční vyhodnocení, optimalizace pro AI, týdenní report.'],
    ],
  },

  diffTitle: 'Čím se liší Start od Full SEO?',
  diffAnswer: `SEO Start je prvních 3 měsíce za ${S}: audit, analýza, plán na 12 měsíců, technické opravy a první úpravy obsahu. Full SEO je roční spolupráce od ${F} měsíčně s obsahem, odkazy a čtvrtletními plány priorit. Oboje doplňuje týdenní report.`,

  notTitle: 'Co cena nezahrnuje?',
  notAnswer: 'Cena nezahrnuje reklamu, platby realitním portálům za inzeráty ani vytvoření nového webu. Texty pro SEO jsou součástí Full SEO, rozsah volím individuálně a upřesním ho po bezplatném auditu. Všechny služby dělám osobně a práci dál nepředávám. Výsledek ani pozici nezaručuji.',

  calcTitle: 'Kolika provizím odpovídá cena SEO?',
  calcAnswer: `Cenu SEO můžete porovnat s provizí, kterou kancelář dostane za jeden obchod. Vydělte cenu svou průměrnou provizí a zjistíte, kolika provizím odpovídá. Full SEO počítáme od ${F} měsíčně za 12 měsíců. Kalkulačka počítá jen cenu, neodhaduje, kolik poptávek SEO přinese, a nic neslibuje.`,
  calc: {
    label: 'Vaše průměrná provize za jeden obchod (Kč)',
    placeholder: 'např. 100 000',
    hint: 'Zadejte částku v Kč, např. 100 000',
    rowConsulting: `Konzultace s auditem a plánem (${A}):`,
    rowStart: `SEO Start (${S}):`,
    rowFull: `Full SEO na 12 měsíců (od ${F} × 12 = ${fmtKc(NICHE_PRICE.realty.monthly * 12)}):`,
    times: '× vaše provize',
    lessThan: 'méně než 0,1',
    note: 'Počítá se hrubá provize bez daní a nákladů. Kalkulačka počítá jen cenu, neodhaduje, kolik poptávek SEO přinese, a nic neslibuje. Výsledek ani pozici nezaručuji.',
    noscript: 'Kalkulačka potřebuje JavaScript. Postup: vydělte cenu svou průměrnou provizí.',
    example: 'Ilustrační příklad: při provizi 100 000 Kč vychází Start na 0,5 provize a Full SEO na rok na 2,9 provize. Číslo je jen pro ukázku, není to průměr trhu.',
  },

  faqTitle: 'Časté otázky',
  faq: [
    { q: 'Je cena Full SEO pevná?', a: `Full SEO začíná na ${F} měsíčně. Přesná cena závisí na rozsahu práce a oboru. Roční písemnou smlouvu uzavírám po bezplatném auditu a každý měsíc se platí předem. Výsledek ani pozici nezaručuji a žádný termín slíbit nemohu. Audit pošlu do 24 hodin, bez hovoru.` },
    { q: 'Můžu začít jen konzultací?', a: `Ano. Konzultace stojí od ${Q} za hodinu, s auditem a plánem na 12 měsíců ${A}. Dostanete odpovědi a plán, práci při ní neprovádím. Bezplatný audit se týká jen technických chyb. Pokud chcete práci provést, navazuje SEO Start nebo Full SEO.` },
    { q: 'Jak dlouho trvá spolupráce?', a: 'SEO Start trvá 3 měsíce, Full SEO 12 měsíců. Ve třetím měsíci Startu vyhodnocuji práci a plánuji další kroky. Žádný termín výsledku slíbit nemohu, proto ho neuvádím. Každý týden posílám report o tom, co je hotovo, proč a jaké jsou výsledky.' },
    { q: 'Proč se cena SEO liší podle oboru?', a: 'Obory se liší rozsahem práce: počtem stránek, tím, co je třeba ověřit, a texty, které je potřeba napsat. U realitní kanceláře jsou to hlavně nabídky, lokality a makléři. Proto uvádím cenu „od“. Přesný rozsah poznám až po bezplatném auditu technických chyb.' },
    { q: 'Kdo píše texty a kdo je schvaluje?', a: 'Texty píšu já a práci dál nepředávám. Údaje o nabídkách, makléřích a lokalitách před zveřejněním ověřuje kancelář, protože je zná nejlépe. Texty pro SEO jsou součástí Full SEO, rozsah volím individuálně a po bezplatném auditu technických chyb ho společně s vámi upřesníme.' },
  ] as { q: string; a: string }[],

  disclosure: 'Jsem SEO specialista, proto může být moje hodnocení zaujaté.',
  endTitle: 'Chcete vědět, jaké technické chyby má váš web?',
  endText: 'Bezplatný audit se týká jen technických chyb. Prezentaci dostanete do 24 hodin, bez hovoru a bez závazku.',
  endCta: 'Chci bezplatný audit',
  mistake: { before: 'Našli jste chybu?', link: 'Napište mi.' },
  moreTitle: 'Další články',
  moreMore: 'Číst článek',

  schema: {
    about: ['cena SEO pro realitní kancelář', 'kolik stojí SEO pro realitní kancelář', 'cena Full SEO', 'z čeho se skládá cena SEO'],
  },
};

export const POST_KOLIK_STOJI_REALTY_CS = walk(raw);

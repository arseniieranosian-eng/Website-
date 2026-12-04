// Czech content of the blog article /blog/kolik-stoji-seo-pro-obchod-s-elektronikou/ (brief of 04.12.2026, group "Obchody s elektronikou"): about the PRICE, not the result. Same rules as the real-estate price article
// (post-kolik-stoji-realty-cs.ts): facts only from the service pages and the niche page (Full SEO from 30 000 Kč per month, "podle rozsahu webu"); no promises, no "payment for result", no VAT, no prices of other niches
// or comparisons with them, no platform / marketplace / site names, no size thresholds of the catalogue (the author does not define them), no ratings or reviews, no reviewer. The author's quote is a plain blockquote
// (the wording is the brief's; the author confirms it). Prices come from the single sources (consulting-shared, start-shared, niche-prices).
import { walk } from '../lib/cs-typo';
import { fmtKc, PRICES } from './consulting-shared';
import { START_PAYMENTS, START_PRICE } from './start-shared';
import { NICHE_PRICE } from './niche-prices';

// Date of publication: the author sets it by hand on the day the article goes out (the brief: 4. 12. 2026). Do NOT bump it when the page is edited.
export const POST_KOLIK_STOJI_ELECTRONICS_PUBLISHED = '2026-12-04';
export const KOLIK_STOJI_ELECTRONICS_STATUS_DATE = '4. 12. 2026';

// Prices for the calculator: ONE place (update when the prices change). Full SEO for electronics stores: niche-prices.ts.
export const ELECTRONICS_CALC_PRICES = { consulting: PRICES.audit, start: START_PRICE, fullMonth: NICHE_PRICE.electronics.monthly, fullYear: NICHE_PRICE.electronics.monthly * 12 } as const;

const [PAY1, PAY2] = START_PAYMENTS;
const Q = fmtKc(PRICES.questions);
const A = fmtKc(PRICES.audit);
const S = fmtKc(START_PRICE);
const F = fmtKc(NICHE_PRICE.electronics.monthly);

const raw = {
  lang: 'cs' as const,
  authorLabel: 'Autor',
  authorName: 'Arsenii Eranosian',
  readLabel: 'Čtení',
  readUnit: 'min',
  publishedLabel: 'Publikováno',
  cover: { src: '/images/blog/kolik-stoji-seo-pro-obchod-s-elektronikou.webp', width: 1200, height: 630, alt: 'Ilustrace: internetový obchod se třemi formáty spolupráce a kalkulačka' },

  lead: 'Článek ukazuje, kolik stojí konzultace, SEO Start a Full SEO pro obchod s elektronikou a z čeho se cena skládá. Je o ceně, ne o výsledku: žádný výsledek ani pozici nezaručuji.',

  priceTitle: 'Kolik stojí SEO pro obchod s elektronikou?',
  priceAnswer: `Konzultace stojí od ${Q} za hodinu, s auditem a plánem na 12 měsíců ${A}. SEO Start stojí ${S} za 3 měsíce. Full SEO pro obchod s elektronikou stojí od ${F} měsíčně při roční smlouvě, podle rozsahu webu. Bezplatný audit se týká jen technických chyb. Výsledek ani pozici nezaručuji.`,
  sourceLabel: 'Zdroj:',
  source: { before: 'stránky', consulting: 'Konzultace', mid1: ',', start: 'SEO Start', mid2: 'a', full: 'Full SEO', after: `na tomto webu, stav k ${KOLIK_STOJI_ELECTRONICS_STATUS_DATE}.` },
  landingLead: 'Podrobnosti pro obor:',
  landingLink: 'SEO pro obchody s elektronikou',

  partsTitle: 'Z čeho se skládá cena?',
  partsAnswer: 'Cena Full SEO závisí na rozsahu práce a oboru. U obchodu s elektronikou ji nejvíc určuje objem webu: počet kategorií, filtry a varianty produktů. Čím víc kategorií a variant, tím vyšší cena. Pevné hranice podle velikosti neuvádím, rozsah poznám až po bezplatném auditu technických chyb.',
  quote: 'Cena roste s tím, kolik kategorií, filtrů a variant produktů je potřeba udržet v pořádku.',
  parts: {
    head: ['Co ovlivňuje cenu', 'Jak se to projeví u obchodu s elektronikou', 'Jak to poznáte na svém webu'],
    rows: [
      ['Počet produktů a kategorií', 'Čím větší katalog, tím víc stránek je třeba hlídat a udržovat', 'Kolik adres kategorií a produktů je v sitemapě'],
      ['Filtry', 'Filtry vytvářejí velké množství podobných adres', 'Vyzkoušejte filtr v kategorii a sledujte, zda se mění adresa'],
      ['Varianty produktů', 'Barvy, kapacity a další varianty mohou vytvářet podobné stránky', 'Zkontrolujte, zda má každá varianta vlastní adresu, nebo jde o jednu stránku produktu'],
    ],
  },
  partsNote: 'Tabulka neříká, kolik která položka stojí. Přesný rozsah poznám až po bezplatném auditu.',

  formatsTitle: 'Co dostanete v jednotlivých formátech?',
  formatsAnswer: 'Tabulka ukazuje, co je v ceně každého formátu. Vychází z mých stránek služeb k 4. 12. 2026. U konzultace dostanete odpovědi a plán, u Startu a Full SEO práci na webu s týdenním reportem. Přesný rozsah Full SEO určuji individuálně a upřesním ho po bezplatném auditu.',
  formats: {
    head: ['', 'Konzultace', 'SEO Start', 'Full SEO'],
    rows: [
      ['Cena', `od ${Q} za hodinu; ${A} s auditem a plánem na 12 měsíců`, `${S} za 3 měsíce`, `od ${F} měsíčně (podle rozsahu webu)`],
      ['Platba', '—', `${fmtKc(PAY1)} na začátku, dalších ${fmtKc(PAY2)} po dohodě; písemná smlouva`, 'každý měsíc předem; roční písemná smlouva'],
      ['Délka', '1 hodina; u varianty s auditem bez časového omezení', '3 měsíce', '12 měsíců'],
      ['Co dostanete', 'Odpovědi na otázky k webu a SEO a krátké písemné shrnutí; u varianty s auditem prezentace s plánem na 12 měsíců. Práci neprovádím.', 'Audit a opravy, analýza klíčových slov a konkurence, návrh struktury, optimalizace hlavních stránek, GA4 a Search Console, profily na Google, Mapy.com a Firmy.cz, optimalizace pro AI, týdenní report. 1. měsíc: audit a plán na 12 měsíců. 2. měsíc: obsah a optimalizace podle dotazů klientů. 3. měsíc: škálování, odkazy, vyhodnocení.', 'SEO audit webu, analýza klíčových slov, on-page SEO, obsah každý měsíc (rozsah volím individuálně), průběžný technický dohled, GA4 a Search Console, linkbuilding, profily na mapách bez omezení počtu, roční strategie, čtvrtletní plány priorit a roční vyhodnocení, optimalizace pro AI, týdenní report.'],
    ],
  },

  diffTitle: 'Čím se liší Start od Full SEO?',
  diffAnswer: `SEO Start je prvních 3 měsíce za ${S}: audit, analýza, plán na 12 měsíců, technické opravy a první úpravy obsahu. Full SEO je roční spolupráce od ${F} měsíčně s obsahem, odkazy a čtvrtletními plány priorit. Oboje doplňuje týdenní report.`,

  notTitle: 'Co cena nezahrnuje?',
  notAnswer: 'Cena nezahrnuje reklamu, platby platformám a tržištím ani vývoj nebo předělání internetového obchodu. Texty pro SEO jsou součástí Full SEO, rozsah volím individuálně a upřesním ho po bezplatném auditu. Všechny služby dělám osobně a práci dál nepředávám. Výsledek ani pozici nezaručuji.',

  calcTitle: 'Kolika objednávkám odpovídá cena SEO?',
  calcAnswer: `Cenu SEO můžete porovnat s marží, kterou obchod vydělá na jedné objednávce. Zadejte průměrnou hodnotu objednávky a marži v procentech a kalkulačka ukáže, kolika objednávkám cena odpovídá. Full SEO počítáme od ${F} měsíčně. Kalkulačka počítá jen cenu a nic neslibuje.`,
  calc: {
    labelOrder: 'Průměrná hodnota objednávky (Kč)',
    placeholderOrder: 'např. 5 000',
    labelMargin: 'Marže na objednávce (%)',
    placeholderMargin: 'např. 20',
    help: 'Marží se myslí rozdíl mezi prodejní a nákupní cenou, před provozními náklady a daněmi.',
    hint: 'Zadejte hodnotu objednávky v Kč a marži v %, např. 5 000 a 20',
    rowConsulting: `Konzultace s auditem a plánem (${A}) — objednávek:`,
    rowStart: `SEO Start (${S}) — objednávek:`,
    rowFullMonth: `Full SEO za měsíc (od ${F}) — objednávek:`,
    rowFullYear: `Full SEO na 12 měsíců (od ${F} × 12 = ${fmtKc(NICHE_PRICE.electronics.monthly * 12)}) — objednávek:`,
    note: 'Marží se myslí rozdíl mezi prodejní a nákupní cenou, před provozními náklady a daněmi. Kalkulačka počítá jen cenu, neodhaduje, kolik objednávek SEO přinese, a nic neslibuje. Výsledek ani pozici nezaručuji.',
    noscript: 'Kalkulačka potřebuje JavaScript. Postup: marže na objednávce = hodnota objednávky × marže; cenu vydělte marží na objednávce.',
    example: `Ilustrační příklad: při průměrné objednávce 5 000 Kč a marži 20 % vychází marže 1 000 Kč na objednávku. Start odpovídá 50 objednávkám a Full SEO za jeden měsíc 30 objednávkám. Čísla jsou jen pro ukázku, nejsou to průměr trhu.`,
  },

  faqTitle: 'Časté otázky',
  faq: [
    { q: 'Je cena Full SEO pevná?', a: `Full SEO začíná na ${F} měsíčně. Přesná cena závisí na rozsahu webu a oboru. Roční písemnou smlouvu uzavírám po bezplatném auditu a každý měsíc se platí předem. Výsledek ani pozici nezaručuji a žádný termín slíbit nemohu. Audit pošlu do 24 hodin, bez hovoru.` },
    { q: 'Můžu začít jen konzultací?', a: `Ano. Konzultace stojí od ${Q} za hodinu, s auditem a plánem na 12 měsíců ${A}. Dostanete odpovědi a plán, práci při ní neprovádím. Bezplatný audit se týká jen technických chyb. Pokud chcete práci provést, navazuje SEO Start nebo Full SEO.` },
    { q: 'Jak dlouho trvá spolupráce?', a: 'SEO Start trvá 3 měsíce, Full SEO 12 měsíců. Ve třetím měsíci Startu vyhodnocuji práci a plánuji další kroky. Žádný termín výsledku slíbit nemohu, proto ho neuvádím. Každý týden posílám report o tom, co je hotovo, proč a jaké jsou výsledky.' },
    { q: 'Proč cena závisí na velikosti webu?', a: 'U obchodu s elektronikou roste práce s počtem kategorií, filtrů a variant produktů, protože každou z těchto částí je potřeba zkontrolovat a udržet v pořádku. Pevné hranice podle velikosti neuvádím. Proto je cena „od“ a přesný rozsah poznám až po bezplatném auditu technických chyb.' },
    { q: 'Je v ceně reklama nebo předělání e-shopu?', a: 'Ne. Cena nezahrnuje reklamu, platby platformám a tržištím ani vývoj nebo předělání obchodu. Zaměřuji se na to, aby byl web srozumitelný pro vyhledávače i pro odpovědi umělé inteligence. Všechny služby dělám osobně a práci dál nepředávám. Čas ani výsledek nelze zaručit.' },
  ] as { q: string; a: string }[],

  disclosure: 'Jsem SEO specialista, proto může být moje hodnocení zaujaté.',
  endTitle: 'Chcete vědět, jaké technické chyby má váš web?',
  endText: 'Bezplatný audit se týká jen technických chyb. Prezentaci dostanete do 24 hodin, bez hovoru a bez závazku.',
  endCta: 'Chci bezplatný audit',
  mistake: { before: 'Našli jste chybu?', link: 'Napište mi.' },
  moreTitle: 'Další články',
  moreMore: 'Číst článek',

  schema: {
    about: ['cena SEO pro obchod s elektronikou', 'kolik stojí SEO pro e-shop', 'cena Full SEO', 'z čeho se skládá cena SEO'],
  },
};

export const POST_KOLIK_STOJI_ELECTRONICS_CS = walk(raw);

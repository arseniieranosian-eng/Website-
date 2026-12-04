// Czech content of the blog article /blog/kolik-stoji-seo-pro-zubni-ordinaci/ (brief of 04.12.2026, group "Zubní ordinace"): about the PRICE of the author's work, not about treatment or results (YMYL).
// Facts only from the service pages and the niche pages (Full SEO from 24 000 Kč per month, Praha and Brno the same). No medical statements, no portal / catalogue / site names, no prices of other niches,
// no size thresholds. The medical reservations are the author's: texts about treatment are approved by the doctor, the author writes no medical claims. Development / rebuilding of the site is deliberately NOT
// mentioned in the exclusions (the author clarifies before publication). The quote is my wording, the author confirms it.
import { walk } from '../lib/cs-typo';
import { fmtKc, PRICES } from './consulting-shared';
import { START_PAYMENTS, START_PRICE } from './start-shared';
import { NICHE_PRICE } from './niche-prices';

// Date of publication: the author sets it by hand on the day the article goes out (the brief: 4. 12. 2026). Do NOT bump it when the page is edited.
export const POST_KOLIK_STOJI_DENTAL_PUBLISHED = '2026-12-04';
export const KOLIK_STOJI_DENTAL_STATUS_DATE = '4. 12. 2026';

// Prices for the calculator: ONE place (update when the prices change). Full SEO for dental practices: niche-prices.ts.
export const DENTAL_CALC_PRICES = { consulting: PRICES.audit, start: START_PRICE, fullMonth: NICHE_PRICE.dental.monthly, fullYear: NICHE_PRICE.dental.monthly * 12 } as const;

const [PAY1, PAY2] = START_PAYMENTS;
const Q = fmtKc(PRICES.questions);
const A = fmtKc(PRICES.audit);
const S = fmtKc(START_PRICE);
const F = fmtKc(NICHE_PRICE.dental.monthly);

const raw = {
  lang: 'cs' as const,
  authorLabel: 'Autor',
  authorName: 'Arsenii Eranosian',
  readLabel: 'Čtení',
  readUnit: 'min',
  publishedLabel: 'Publikováno',
  cover: { src: '/images/blog/kolik-stoji-seo-pro-zubni-ordinaci.webp', width: 1200, height: 630, alt: 'Ilustrace: zubní ordinace se třemi formáty spolupráce a kalkulačka' },

  lead: 'Článek ukazuje, kolik stojí konzultace, SEO Start a Full SEO pro zubní ordinaci a z čeho se cena skládá. Je o ceně mé práce, ne o léčbě ani o výsledku: žádný výsledek ani pozici nezaručuji.',

  priceTitle: 'Kolik stojí SEO pro zubní ordinaci?',
  priceAnswer: `Konzultace stojí od ${Q} za hodinu, s auditem a plánem na 12 měsíců ${A}. SEO Start stojí ${S} za 3 měsíce. Full SEO pro zubní ordinaci stojí od ${F} měsíčně při roční smlouvě, v Praze i v Brně stejně. Bezplatný audit se týká jen technických chyb. Výsledek ani pozici nezaručuji.`,
  sourceLabel: 'Zdroj:',
  source: { before: 'stránky', consulting: 'Konzultace', mid1: ',', start: 'SEO Start', mid2: 'a', full: 'Full SEO', after: `na tomto webu, stav k ${KOLIK_STOJI_DENTAL_STATUS_DATE}.` },
  landingLead: 'Podrobnosti pro obor:',
  landingPraha: 'SEO pro zubní ordinace v Praze',
  landingBrno: 'v Brně',

  partsTitle: 'Z čeho se skládá cena?',
  partsAnswer: 'Cena Full SEO závisí na rozsahu práce a oboru. U zubní ordinace ji nejvíc určuje, kolik služeb a lékařů je třeba popsat a kolik profilů na mapách je potřeba vést. Čím víc stránek a profilů, tím vyšší cena. Pevné hranice neuvádím, rozsah poznám až po bezplatném auditu technických chyb.',
  quote: 'Cena roste s tím, kolik stránek a profilů je potřeba udržet v pořádku.',
  parts: {
    head: ['Co ovlivňuje cenu', 'Jak se to projeví u zubní ordinace', 'Jak to poznáte na svém webu'],
    rows: [
      ['Služby ordinace', 'Každá služba potřebuje vlastní srozumitelnou stránku; čím víc služeb, tím víc stránek', 'Spočítejte služby, které ordinace nabízí a které mají vlastní stránku'],
      ['Lékaři a pobočky', 'Stránka každého lékaře má ověřené údaje, každá pobočka vlastní údaje', 'Kolik lékařů a poboček ordinace má a kolik z nich má vlastní stránku'],
      ['Profily na mapách', 'Počet poboček a profilů na Google, Mapy.com a Firmy.cz může cenu mírně změnit', 'Kolik profilů ordinace má a kolik by jich mělo být'],
    ],
  },
  partsNote: 'Tabulka neříká, kolik která položka stojí. Přesný rozsah poznám až po bezplatném auditu.',

  formatsTitle: 'Co dostanete v jednotlivých formátech?',
  formatsAnswer: 'Tabulka ukazuje, co je v ceně každého formátu. Vychází z mých stránek služeb k 4. 12. 2026. U konzultace dostanete odpovědi a plán, u Startu a Full SEO práci na webu s týdenním reportem. Přesný rozsah Full SEO určuji individuálně a upřesním ho po bezplatném auditu.',
  formats: {
    head: ['', 'Konzultace', 'SEO Start', 'Full SEO'],
    rows: [
      ['Cena', `od ${Q} za hodinu; ${A} s auditem a plánem na 12 měsíců`, `${S} za 3 měsíce`, `od ${F} měsíčně (pro zubní ordinace)`],
      ['Platba', '—', `${fmtKc(PAY1)} na začátku, dalších ${fmtKc(PAY2)} po dohodě; písemná smlouva`, 'každý měsíc předem; roční písemná smlouva'],
      ['Délka', '1 hodina; u varianty s auditem bez časového omezení', '3 měsíce', '12 měsíců'],
      ['Co dostanete', 'Odpovědi na otázky k webu a SEO a krátké písemné shrnutí; u varianty s auditem prezentace s plánem na 12 měsíců. Práci neprovádím.', 'Audit a opravy, analýza klíčových slov a konkurence, návrh struktury, optimalizace hlavních stránek, GA4 a Search Console, profily na Google, Mapy.com a Firmy.cz, optimalizace pro AI, týdenní report. 1. měsíc: audit a plán na 12 měsíců. 2. měsíc: obsah a optimalizace podle dotazů klientů. 3. měsíc: škálování, odkazy, vyhodnocení.', 'SEO audit webu, analýza klíčových slov, on-page SEO, obsah každý měsíc (rozsah volím individuálně), průběžný technický dohled, GA4 a Search Console, linkbuilding, profily na mapách bez omezení počtu, roční strategie, čtvrtletní plány priorit a roční vyhodnocení, optimalizace pro AI, týdenní report.'],
    ],
  },

  diffTitle: 'Čím se liší Start od Full SEO?',
  diffAnswer: `SEO Start je prvních 3 měsíce za ${S}: audit, analýza, plán na 12 měsíců, technické opravy a první úpravy obsahu. Full SEO je roční spolupráce od ${F} měsíčně s obsahem, odkazy a čtvrtletními plány priorit. Oboje doplňuje týdenní report.`,

  notTitle: 'Co cena nezahrnuje?',
  notAnswer: 'Cena nezahrnuje reklamu ani platby portálům a katalogům. Texty pro web jsou součástí Full SEO, medicínská tvrzení nepíšu a texty o léčbě schvaluje lékař ordinace. Počet profilů na mapách může cenu mírně změnit. Všechny služby dělám osobně a práci dál nepředávám. Výsledek ani pozici nezaručuji.',

  calcTitle: 'Kolika novým pacientům odpovídá cena SEO?',
  calcAnswer: `Cenu SEO můžete porovnat se ziskem, který ordinace získá od jednoho nového pacienta. Zadejte svůj průměrný zisk a kalkulačka ukáže, kolika novým pacientům cena odpovídá. Full SEO počítáme od ${F} měsíčně. Kalkulačka počítá jen cenu a nic neslibuje.`,
  calc: {
    labelOrder: 'Průměrný zisk ordinace z jednoho nového pacienta (Kč)',
    placeholderOrder: 'např. 5 000',
    help: 'Ziskem se myslí příjem z léčby po odečtení nákladů na ni, před daněmi.',
    hint: 'Zadejte zisk v Kč, např. 5 000',
    rowConsulting: `Konzultace s auditem a plánem (${A}) — pacientů:`,
    rowStart: `SEO Start (${S}) — pacientů:`,
    rowFullMonth: `Full SEO za měsíc (od ${F}) — pacientů:`,
    rowFullYear: `Full SEO na 12 měsíců (od ${F} × 12 = ${fmtKc(NICHE_PRICE.dental.monthly * 12)}) — pacientů:`,
    note: 'Ziskem se myslí příjem z léčby po odečtení nákladů na ni, před daněmi. Kalkulačka počítá jen cenu, neodhaduje, kolik pacientů SEO přinese, a nic neslibuje. Výsledek ani pozici nezaručuji.',
    noscript: 'Kalkulačka potřebuje JavaScript. Postup: cenu vydělte svým průměrným ziskem z jednoho nového pacienta.',
    example: 'Ilustrační příklad: při průměrném zisku 5 000 Kč z jednoho nového pacienta vychází Start na 10 pacientů a Full SEO za jeden měsíc na 5 pacientů. Číslo je jen pro ukázku, není to průměr trhu.',
  },

  faqTitle: 'Časté otázky',
  faq: [
    { q: 'Je cena Full SEO pevná?', a: `Full SEO začíná na ${F} měsíčně. Přesná cena závisí na rozsahu práce a oboru, počet profilů na mapách ji může mírně změnit. Roční písemnou smlouvu uzavírám po bezplatném auditu a každý měsíc se platí předem. Výsledek ani pozici nezaručuji.` },
    { q: 'Můžu začít jen konzultací?', a: `Ano. Konzultace stojí od ${Q} za hodinu, s auditem a plánem na 12 měsíců ${A}. Dostanete odpovědi a plán, práci při ní neprovádím. Bezplatný audit se týká jen technických chyb. Pokud chcete práci provést, navazuje SEO Start nebo Full SEO.` },
    { q: 'Jak dlouho trvá spolupráce?', a: 'SEO Start trvá 3 měsíce, Full SEO 12 měsíců. Ve třetím měsíci Startu vyhodnocuji práci a plánuji další kroky. Žádný termín výsledku slíbit nemohu, proto ho neuvádím. Každý týden posílám report o tom, co je hotovo, proč a jaké jsou výsledky.' },
    { q: 'Proč se cena může lišit podle počtu poboček a profilů?', a: 'Při více pobočkách je potřeba vést víc profilů na mapách a ověřit víc údajů, proto se cena může mírně lišit. Pevný ceník podle počtu profilů neuvádím. Profily na mapách jsou součástí Startu i Full SEO. Cena je „od“ a přesný rozsah poznám až po bezplatném auditu technických chyb.' },
    { q: 'Kdo píše texty o léčbě?', a: 'Texty pro web píšu já a jsou součástí Full SEO. Texty o léčbě musí schválit lékař ordinace, já je nehodnotím. Medicínská tvrzení nepíšu: připravuji strukturu a formulace, obsah o léčbě ověřuje lékař. Všechny služby dělám osobně a práci dál nepředávám. Výsledek ani pozici nezaručuji.' },
  ] as { q: string; a: string }[],

  disclosure: 'Jsem SEO specialista, proto může být moje hodnocení zaujaté.',
  endTitle: 'Chcete vědět, jaké technické chyby má váš web?',
  endText: 'Bezplatný audit se týká jen technických chyb. Prezentaci dostanete do 24 hodin, bez hovoru a bez závazku.',
  endCta: 'Chci bezplatný audit',
  mistake: { before: 'Našli jste chybu?', link: 'Napište mi.' },
  moreTitle: 'Další články',
  moreMore: 'Číst článek',

  schema: {
    about: ['cena SEO pro zubní ordinaci', 'kolik stojí SEO pro zubní ordinaci', 'cena Full SEO', 'z čeho se skládá cena SEO'],
  },
};

export const POST_KOLIK_STOJI_DENTAL_CS = walk(raw);

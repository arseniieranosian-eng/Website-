// Czech content of the blog article /blog/kolik-stoji-seo-pro-pocitacovou-hernu/ (brief of 05.12.2026, group "Počítačové herny"): about the PRICE, not the result. Facts only from the service pages and the niche page
// (Full SEO from 15 000 Kč per month). No prices of other niches, no club / game / platform / catalogue names, no size thresholds. Development / rebuilding of the site is NOT mentioned. Maps profiles are NOT a price
// factor (the service pages say "bez omezení počtu profilů"). The quote is my wording, the author confirms it.
import { walk } from '../lib/cs-typo';
import { fmtKc, PRICES } from './consulting-shared';
import { START_PAYMENTS, START_PRICE } from './start-shared';
import { NICHE_PRICE } from './niche-prices';

// Date of publication: the author sets it by hand on the day the article goes out (the brief: 5. 12. 2026). Do NOT bump it when the page is edited.
export const POST_KOLIK_STOJI_GAMING_PUBLISHED = '2026-12-05';
export const KOLIK_STOJI_GAMING_STATUS_DATE = '5. 12. 2026';

// Prices for the calculator: ONE place (update when the prices change). Full SEO for gaming clubs: niche-prices.ts.
export const GAMING_CALC_PRICES = { consulting: PRICES.audit, start: START_PRICE, fullMonth: NICHE_PRICE.gaming.monthly, fullYear: NICHE_PRICE.gaming.monthly * 12 } as const;

const [PAY1, PAY2] = START_PAYMENTS;
const Q = fmtKc(PRICES.questions);
const A = fmtKc(PRICES.audit);
const S = fmtKc(START_PRICE);
const F = fmtKc(NICHE_PRICE.gaming.monthly);

const raw = {
  lang: 'cs' as const,
  authorLabel: 'Autor',
  authorName: 'Arsenii Eranosian',
  readLabel: 'Čtení',
  readUnit: 'min',
  publishedLabel: 'Publikováno',
  cover: { src: '/images/blog/kolik-stoji-seo-pro-pocitacovou-hernu.webp', width: 1200, height: 630, alt: 'Ilustrace: počítačová herna se třemi formáty spolupráce a kalkulačka' },

  lead: 'Článek ukazuje, kolik stojí konzultace, SEO Start a Full SEO pro počítačovou hernu a z čeho se cena skládá. Je o ceně, ne o výsledku: žádný výsledek ani pozici nezaručuji.',

  priceTitle: 'Kolik stojí SEO pro počítačovou hernu?',
  priceAnswer: `Konzultace stojí od ${Q} za hodinu, s auditem a plánem na 12 měsíců ${A}. SEO Start stojí ${S} za 3 měsíce. Full SEO pro počítačovou hernu stojí od ${F} měsíčně při roční smlouvě. Bezplatný audit se týká jen technických chyb. Výsledek ani pozici nezaručuji.`,
  sourceLabel: 'Zdroj:',
  source: { before: 'stránky', consulting: 'Konzultace', mid1: ',', start: 'SEO Start', mid2: 'a', full: 'Full SEO', after: `na tomto webu, stav k ${KOLIK_STOJI_GAMING_STATUS_DATE}.` },
  landingLead: 'Podrobnosti pro obor:',
  landingLink: 'SEO pro počítačové herny',

  partsTitle: 'Z čeho se skládá cena?',
  partsAnswer: 'Cena Full SEO závisí na rozsahu práce a oboru. U počítačové herny ji nejvíc určuje, kolik heren a poboček, tarifů a služeb je třeba popsat a jak je řešená rezervace. Čím víc stránek, tím vyšší cena. Pevné hranice neuvádím, rozsah poznám až po bezplatném auditu technických chyb.',
  quote: 'Cena roste s tím, kolik heren, tarifů a služeb je potřeba udržet v pořádku.',
  parts: {
    head: ['Co ovlivňuje cenu', 'Jak se to projeví u počítačové herny', 'Jak to poznáte na svém webu'],
    rows: [
      ['Počet heren a poboček', 'Každá herna nebo pobočka potřebuje vlastní stránku a vlastní údaje', 'Kolik heren a poboček má web a kolik z nich má vlastní stránku'],
      ['Tarify a služby', 'Tarify a služby je potřeba srozumitelně popsat; čím jich je víc, tím víc stránek', 'Spočítejte tarify a služby, které mají vlastní stránku'],
      ['Rezervace', 'Rezervace je součástí toho, co je třeba zkontrolovat a udržet v pořádku', 'Zda lze rezervovat přímo na webu, nebo přes jiný web'],
    ],
  },
  partsNote: 'Tabulka neříká, kolik která položka stojí. Přesný rozsah poznám až po bezplatném auditu.',

  formatsTitle: 'Co dostanete v jednotlivých formátech?',
  formatsAnswer: 'Tabulka ukazuje, co je v ceně každého formátu. Vychází z mých stránek služeb k 4. 12. 2026. U konzultace dostanete odpovědi a plán, u Startu a Full SEO práci na webu s týdenním reportem. Přesný rozsah Full SEO určuji individuálně a upřesním ho po bezplatném auditu.',
  formats: {
    head: ['', 'Konzultace', 'SEO Start', 'Full SEO'],
    rows: [
      ['Cena', `od ${Q} za hodinu; ${A} s auditem a plánem na 12 měsíců`, `${S} za 3 měsíce`, `od ${F} měsíčně (pro počítačové herny)`],
      ['Platba', '—', `${fmtKc(PAY1)} na začátku, dalších ${fmtKc(PAY2)} po dohodě; písemná smlouva`, 'každý měsíc předem; roční písemná smlouva'],
      ['Délka', '1 hodina; u varianty s auditem bez časového omezení', '3 měsíce', '12 měsíců'],
      ['Co dostanete', 'Odpovědi na otázky k webu a SEO a krátké písemné shrnutí; u varianty s auditem prezentace s plánem na 12 měsíců. Práci neprovádím.', 'Audit a opravy, analýza klíčových slov a konkurence, návrh struktury, optimalizace hlavních stránek, GA4 a Search Console, profily na Google, Mapy.com a Firmy.cz, optimalizace pro AI, týdenní report. 1. měsíc: audit a plán na 12 měsíců. 2. měsíc: obsah a optimalizace podle dotazů klientů. 3. měsíc: škálování, odkazy, vyhodnocení.', 'SEO audit webu, analýza klíčových slov, on-page SEO, obsah každý měsíc (rozsah volím individuálně), průběžný technický dohled, GA4 a Search Console, linkbuilding, profily na mapách bez omezení počtu, roční strategie, čtvrtletní plány priorit a roční vyhodnocení, optimalizace pro AI, týdenní report.'],
    ],
  },

  diffTitle: 'Čím se liší Start od Full SEO?',
  diffAnswer: `SEO Start je prvních 3 měsíce za ${S}: audit, analýza, plán na 12 měsíců, technické opravy a první úpravy obsahu. Full SEO je roční spolupráce od ${F} měsíčně s obsahem, odkazy a čtvrtletními plány priorit. Oboje doplňuje týdenní report.`,

  notTitle: 'Co cena nezahrnuje?',
  notAnswer: 'Cena nezahrnuje reklamu ani platby platformám a katalogům. Texty pro SEO jsou součástí Full SEO, rozsah volím individuálně a upřesním ho po bezplatném auditu. Profily na mapách jsou součástí Startu i Full SEO. Všechny služby dělám osobně a práci dál nepředávám. Výsledek ani pozici nezaručuji.',

  calcTitle: 'Kolika rezervacím odpovídá cena SEO?',
  calcAnswer: `Cenu SEO můžete porovnat se ziskem, který herna vydělá na jedné rezervaci. Zadejte svůj průměrný zisk a kalkulačka ukáže, kolika rezervacím cena odpovídá. Full SEO počítáme od ${F} měsíčně. Kalkulačka počítá jen cenu, neodhaduje, kolik rezervací SEO přinese, a nic neslibuje.`,
  calc: {
    labelOrder: 'Průměrný zisk z jedné rezervace (Kč)',
    placeholderOrder: 'např. 500',
    help: 'Ziskem se myslí tržba z rezervace po odečtení nákladů na ni, před daněmi.',
    hint: 'Zadejte zisk v Kč, např. 500',
    rowConsulting: `Konzultace s auditem a plánem (${A}) — rezervací:`,
    rowStart: `SEO Start (${S}) — rezervací:`,
    rowFullMonth: `Full SEO za měsíc (od ${F}) — rezervací:`,
    rowFullYear: `Full SEO na 12 měsíců (od ${F} × 12 = ${fmtKc(NICHE_PRICE.gaming.monthly * 12)}) — rezervací:`,
    note: 'Ziskem se myslí tržba z rezervace po odečtení nákladů na ni, před daněmi. Kalkulačka počítá jen cenu, neodhaduje, kolik rezervací SEO přinese, a nic neslibuje. Výsledek ani pozici nezaručuji.',
    noscript: 'Kalkulačka potřebuje JavaScript. Postup: cenu vydělte svým průměrným ziskem z jedné rezervace.',
    example: 'Ilustrační příklad: při průměrném zisku 500 Kč z jedné rezervace vychází Start na 100 rezervací a Full SEO za jeden měsíc na 30 rezervací. Číslo je jen pro ukázku, není to průměr trhu.',
  },

  faqTitle: 'Časté otázky',
  faq: [
    { q: 'Je cena Full SEO pevná?', a: `Full SEO začíná na ${F} měsíčně. Přesná cena závisí na rozsahu práce a oboru. Roční písemnou smlouvu uzavírám po bezplatném auditu a každý měsíc se platí předem. Výsledek ani pozici nezaručuji a žádný termín slíbit nemohu. Audit pošlu do 24 hodin, bez hovoru.` },
    { q: 'Můžu začít jen konzultací?', a: `Ano. Konzultace stojí od ${Q} za hodinu, s auditem a plánem na 12 měsíců ${A}. Dostanete odpovědi a plán, práci při ní neprovádím. Bezplatný audit se týká jen technických chyb. Pokud chcete práci provést, navazuje SEO Start nebo Full SEO.` },
    { q: 'Jak dlouho trvá spolupráce?', a: 'SEO Start trvá 3 měsíce, Full SEO 12 měsíců. Ve třetím měsíci Startu vyhodnocuji práci a plánuji další kroky. Žádný termín výsledku slíbit nemohu, proto ho neuvádím. Každý týden posílám report o tom, co je hotovo, proč a jaké jsou výsledky.' },
    { q: 'Proč cena závisí na počtu heren, tarifů a služeb?', a: 'U počítačové herny roste práce s počtem heren a poboček, tarifů a služeb, protože každou z těchto částí je potřeba popsat a udržet v pořádku. Pevné hranice neuvádím. Proto je cena „od“ a přesný rozsah poznám až po bezplatném auditu technických chyb.' },
    { q: 'Je v ceně reklama?', a: 'Ne. Cena nezahrnuje reklamu ani platby platformám a katalogům. Zaměřuji se na to, aby byl web srozumitelný pro vyhledávače i pro odpovědi umělé inteligence. Texty pro SEO jsou součástí Full SEO. Všechny služby dělám osobně a práci dál nepředávám. Čas ani výsledek nelze zaručit.' },
  ] as { q: string; a: string }[],

  disclosure: 'Jsem SEO specialista, proto může být moje hodnocení zaujaté.',
  endTitle: 'Chcete vědět, jaké technické chyby má váš web?',
  endText: 'Bezplatný audit se týká jen technických chyb. Prezentaci dostanete do 24 hodin, bez hovoru a bez závazku.',
  endCta: 'Chci bezplatný audit',
  mistake: { before: 'Našli jste chybu?', link: 'Napište mi.' },
  moreTitle: 'Další články',
  moreMore: 'Číst článek',

  schema: {
    about: ['cena SEO pro počítačovou hernu', 'kolik stojí SEO pro počítačovou hernu', 'cena Full SEO', 'z čeho se skládá cena SEO'],
  },
};

export const POST_KOLIK_STOJI_GAMING_CS = walk(raw);

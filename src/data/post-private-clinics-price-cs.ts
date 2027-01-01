// Czech content of the blog article /blog/kolik-stoji-seo-pro-soukromou-kliniku/ (brief of 01.01.2027, cs only): about the PRICE of the author's work, not about medicine or results (YMYL).
// Modelled on post-kolik-stoji-dental-cs.ts. The texts are the brief's, verbatim. Prices come from the shared constants (Full SEO for clinics: CLINICS_FULL_SEO_FROM = 30 000 Kč).
// The quote is the brief's default [?2]; the dates are the author's [?1] (empty = not shown, not in the markup); the scope-calculator multipliers are [?5] (default N = 3, M = 2).
import { walk } from '../lib/cs-typo';
import { fmtKc, PRICES } from './consulting-shared';
import { START_PAYMENTS, START_PRICE } from './start-shared';
import { CLINICS_FULL_SEO_FROM } from './page-private-clinics-cs';

// [?1] Publication date: the author sets it by hand (YYYY-MM-DD) when the article goes out. Empty = no date in the text and in the markup.
export const POST_PRIVATE_CLINICS_PRICE_PUBLISHED = '2027-01-01';
// Hides the blog card until the author publishes (the page itself is still built, like the other drafts).
export const POST_PRIVATE_CLINICS_PRICE_DRAFT = false;
// Date in the source line: the brief's wording; the author may change it.
export const PRICE_SOURCE_DATE = 'leden 2027';

// [?5] Multipliers of the scope calculator: service pages and doctor profiles per department (the author may change them).
export const SCOPE_PAGES_PER_DEPT = 3;
export const SCOPE_DOCTORS_PER_DEPT = 2;

const [PAY1, PAY2] = START_PAYMENTS;
const Q = fmtKc(PRICES.questions);
const A = fmtKc(PRICES.audit);
const S = fmtKc(START_PRICE);
const F = fmtKc(CLINICS_FULL_SEO_FROM);

const raw = {
  lang: 'cs' as const,
  authorLabel: 'Autor',
  authorName: 'Arsenii Eranosian',
  readLabel: 'Čtení',
  readUnit: 'min',
  publishedLabel: 'Publikováno',

  lead: 'Článek ukazuje, kolik stojí konzultace, SEO Start a Full SEO pro soukromou kliniku a z čeho se cena skládá. Je o ceně mé práce, ne o medicíně. Žádný výsledek ani pozici nezaručuji.',

  priceTitle: 'Kolik stojí SEO pro soukromou kliniku?',
  priceAnswer: `Konzultace stojí od ${Q} za hodinu, s technickým auditem a plánem na 12 měsíců je to ${A}. SEO Start na 3 měsíce vyjde na ${S}. Full SEO pro kliniku s více odděleními začíná od ${F} měsíčně při ročním písemném závazku. Přesnou cenu stanovím individuálně po bezplatném auditu.`,
  landingLead: 'Podrobnosti pro obor:',
  landingText: 'SEO pro soukromé kliniky v Praze',
  source: { before: 'Ceny vycházejí ze stránek', consulting: 'Konzultace', mid1: ',', start: 'SEO Start', mid2: ',', full: 'Full SEO', mid3: 'a', maps: 'Lokální SEO a mapy', after: 'na tomto webu.' },

  partsTitle: 'Z čeho se skládá cena SEO pro kliniku s více odděleními?',
  partsAnswer: 'Cenu Full SEO určuje hlavně počet oddělení, služeb a lékařů na webu. Každé oddělení potřebuje vlastní stránky služeb, profily lékařů a FAQ. K tomu patří profily na Google Maps a Mapy.com. Čím víc oddělení klinika má, tím víc stránek a profilů je potřeba vytvořit a udržovat.',
  quote: 'Cenu neurčuje diagnóza ani specializace, ale počet oddělení, služeb a profilů, které na webu a v mapách udržujete.',
  parts: {
    head: ['Faktor', 'Jak se projeví', 'Jak to zjistit'],
    rows: [
      ['Počet oddělení a služeb', 'stránky služeb, ceníky', 'kolik oddělení má web'],
      ['Počet lékařů', 'profily lékařů, schvalování', 'kolik lékařů je na webu'],
      ['Profily na mapách', 'Google Maps + Mapy.com', 'kolik profilů klinika má'],
    ],
  },

  formatsTitle: 'Co dostanete v jednotlivých formátech spolupráce?',
  formatsAnswer: 'Konzultace je jednorázová: hodina otázek a odpovědí, nebo audit s plánem na rok. Start trvá 3 měsíce a pokryje audit, technické opravy, klíčová slova a první obsah. Full SEO je roční spolupráce zahrnující obsah každý měsíc, technický monitoring, linkbuilding, profily na kartách a čtvrtletní plány.',
  formats: {
    head: ['', 'Konzultace', 'SEO Start', 'Full SEO'],
    rows: [
      ['Cena', `od ${Q} za hodinu; ${A} s auditem a plánem na 12 měsíců`, `${S} za 3 měsíce`, `od ${F} měsíčně (pro soukromé kliniky)`],
      ['Platba', 'předem, před konzultací; po platbě se na ni připravím a pak ji provedu', `${fmtKc(PAY1)} na začátku, dalších ${fmtKc(PAY2)} po dohodě; písemná smlouva`, 'každý měsíc předem; roční písemná smlouva'],
      ['Délka', '1 hodina; u varianty s auditem bez časového omezení', '3 měsíce', '12 měsíců'],
      ['Co dostanete', 'Odpovědi na otázky k webu a SEO a krátké písemné shrnutí; u varianty s auditem prezentace s plánem na 12 měsíců. Práci neprovádím.', 'Audit a opravy, analýza klíčových slov a konkurence, návrh struktury, optimalizace hlavních stránek, GA4 a Search Console, profily na Google a Mapy.com, optimalizace pro AI, týdenní report. 1. měsíc: audit a plán na 12 měsíců. 2. měsíc: obsah a optimalizace podle dotazů pacientů. 3. měsíc: škálování, odkazy, vyhodnocení.', 'SEO audit webu, analýza klíčových slov, on-page SEO, obsah každý měsíc (rozsah volím individuálně), průběžný technický dohled, GA4 a Search Console, linkbuilding, profily na mapách bez omezení počtu, roční strategie, čtvrtletní plány priorit a roční vyhodnocení, optimalizace pro AI, týdenní report.'],
    ],
  },

  diffTitle: 'Čím se liší SEO Start od Full SEO pro kliniku?',
  diffAnswer: `Start je tříměsíční balíček za ${S}: audit, plán, technické opravy a první úpravy obsahu. Full SEO je roční spolupráce od ${F} měsíčně: průběžný obsah, linkbuilding, čtvrtletní plány a neomezený počet profilů na kartách. Oba formáty zahrnují týdenní report a písemný závazek.`,

  notTitle: 'Co cena SEO pro kliniku nezahrnuje?',
  notAnswer: 'V ceně není placená reklama, poplatky katalogům ani portálům. Texty pro web jsou součástí Full SEO, ale lékařská tvrzení nepíšu — texty o léčbě schvaluje lékař příslušného oddělení. Počet profilů na kartách může cenu mírně ovlivnit. Všechny práce provádím osobně, bez přeprodeje externím dodavatelům.',

  calcTitle: 'Kolik práce znamená web vaší kliniky?',
  calcAnswer: 'Kalkulačka ukazuje, kolik stránek a profilů vaše klinika přibližně potřebuje. Zadejte počet oddělení a označte, jestli chcete optimalizaci map. Výsledek je orientační odhad rozsahu prací, ne nabídka ani závazek. Přesný objem stanovím po bezplatném auditu, který pokrývá jen technické chyby webu.',
  calc: {
    title: 'Kolik práce znamená web vaší kliniky?',
    deptLegend: 'Počet oddělení',
    depts: ['1', '2', '3', '4', '5', '6+'],
    mapsLabel: 'Chci optimalizaci Google Maps a Mapy.com',
    reset: 'Resetovat',
    disclaimer: 'Orientační odhad, ne nabídka ani závazek.',
    hint: 'Vyberte počet oddělení.',
    rowPages: 'Orientační počet stránek služeb:',
    rowDoctors: 'Orientační počet profilů lékařů:',
    rowMaps: 'Profily na mapách:',
    rowScope: 'Orientační měsíční rozsah:',
    yes: 'ano',
    no: 'ne',
    atLeast: 'alespoň',
    scopeFull: `Rozsah odpovídá Full SEO od ${F} měsíčně. Přesnou cenu stanovím po auditu.`,
    scopeStart: `Rozsah může odpovídat i formátu Start (${S} / 3 měsíce).`,
    noscript: 'Pro zobrazení kalkulačky je potřeba zapnout JavaScript.',
  },
  source2: { label: 'Zdroj: vlastní ceník a praxe autora, {DATE}.' },

  faqTitle: 'Časté otázky',
  faq: [
    { q: 'Je cena Full SEO pro kliniku pevná?', a: `Základ je od ${F} měsíčně, ale přesná cena závisí na počtu oddělení, služeb a profilů na kartách. Rozsah a cenu stanovím po bezplatném technickém auditu. Audit pokrývá jen technické chyby webu a nezahrnuje analýzu klíčových slov, obsahu ani konkurence.` },
    { q: 'Můžu začít jen konzultací, než se rozhodnu pro Start nebo Full SEO?', a: `Ano, konzultace stojí od ${Q} za hodinu. S auditem a plánem na rok je to ${A}. Při konzultaci odpovídám na otázky a dodám písemné shrnutí, ale práci na webu neprovádím. Pokud se poté rozhodnete pro Start nebo Full SEO, konzultaci do ceny nezapočítávám.` },
    { q: 'Proč je cena pro kliniku vyšší než pro jednotlivou ordinaci?', a: 'Klinika s více odděleními potřebuje víc stránek služeb, víc profilů lékařů a víc profilů na kartách než jedna ordinace. Každé oddělení má vlastní nabídku a vlastní tým. Rozsah práce roste s každým oddělením, a proto roste i měsíční cena. Přesný objem stanovím po auditu.' },
    { q: 'Jak dlouho trvá, než se projeví výsledky SEO?', a: 'Technické opravy se projeví v prvních týdnech. Viditelné změny v organickém vyhledávání obvykle přijdou za dva až čtyři měsíce. V konkurenčních oborech to může být déle. Přesné termíny ani pozice neslibuji, protože závisí na konkurenci a na tom, jak se mění vyhledávače.' },
    { q: 'Kdo schvaluje texty o léčbě na webu kliniky?', a: 'Texty pro web píšu já, ale veškerá lékařská tvrzení a popisy léčebných postupů schvaluje lékař příslušného oddělení. Bez jeho souhlasu se text na web nepublikuje. Já nejsem lékař a neposuzuji odbornou správnost lékařských informací. Za medicínský obsah na webu zodpovídá klinika.' },
  ] as { q: string; a: string }[],

  disclosure: 'Jsem SEO specialista, ne lékař ani ekonomický poradce. Ceny v tomto článku jsou orientační a vycházejí z mé praxe. Přesnou cenu stanovím individuálně po auditu. Výsledky SEO nezaručuji.',
  endTitle: 'Chcete vědět, jaké technické chyby má web vaší kliniky?',
  endText: 'Pošlu vám prezentaci do 24 hodin, bez telefonátu a bez závazků.',
  endCta: 'Chci bezplatný audit',
  mistake: { before: 'Našli jste chybu?', link: 'Napište mi.' },
  moreTitle: 'Další články',
  moreMore: 'Číst článek',

  schema: {
    about: ['cena SEO pro soukromou kliniku', 'kolik stojí SEO pro kliniku', 'cena Full SEO', 'z čeho se skládá cena SEO'],
  },
};

export const POST_PRIVATE_CLINICS_PRICE_CS = walk(raw);

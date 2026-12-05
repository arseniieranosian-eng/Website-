// Czech content of the joint blog article /blog/seo-nebo-placena-reklama/ (brief of 05.12.2026, group "Jak vybrat první krok v SEO"): the ECONOMICS of the choice between SEO and paid advertising (the calculator,
// three scenarios), not a table "fast / long-term" (that is in /blog/seo-a-reklama/, which stays unchanged). Authors: Arsenii Eranosian and Ilya Naumuk (Fresh Media, link https://freshmedia.site/, "web v ruštině").
// PUBLISHED 05.12.2026 (the author removed the draft flag after Ilya's approval; the date was set by the author). While POST_SEO_NEBO_REKLAMA_DRAFT is true the article is noindex and listed nowhere.
// Statements about Meta are NOT written (the author has not sent the Meta pages). Ilya approved his sentence on 05.12.2026 (the marker [K SCHVÁLENÍ ILYOU] is removed).
// Every quotation of a primary source carries its URL and the date of the check (VERIFIED). No market numbers (CPC, conversion, cost of a lead), no VAT, no registry data of Fresh Media.
import { walk } from '../lib/cs-typo';

// The author sets both dates by hand on the day the article goes out; empty string = no date in the byline and in the markup. Do NOT invent them.
export const POST_SEO_NEBO_REKLAMA_PUBLISHED = '2026-12-05';
export const POST_SEO_NEBO_REKLAMA_UPDATED = '';
// true = noindex (the canonical stays), no listing, no sitemap entry, no cards; false only with the author's decision (and without any [K SCHVÁLENÍ ILYOU] marker).
export const POST_SEO_NEBO_REKLAMA_DRAFT = false;
export const ILYA_MARKER = '[K SCHVÁLENÍ ILYOU]';
// Date on which the quoted pages were opened and read (re-check before publication).
const VERIFIED = '5. 12. 2026';

const raw = {
  lang: 'cs' as const,
  authorLabel: 'Autoři',
  authorName: 'Arsenii Eranosian',
  authorRole: '(SEO a GEO/AEO)',
  coAuthor: { name: 'Ilya Naumuk', role: '(placená reklama, Fresh Media,', note: 'web v ruštině', url: 'https://freshmedia.site/' },
  readLabel: 'Čtení',
  readUnit: 'min',
  publishedLabel: 'Publikováno',
  updatedLabel: 'Aktualizováno',
  cover: { src: '/images/blog/seo-nebo-placena-reklama.webp', width: 1200, height: 630, alt: 'Ilustrace: SEO, placená reklama a jejich kombinace jako tři scénáře v kalkulačce' },

  intro: [
    'Výběr mezi SEO a placenou reklamou není otázka vkusu, ale aritmetiky: kolik kanál stojí, jaký zisk přinese jeden klient a z kolika poptávek se klient stane.',
    'Pod textem najdete kalkulačku, která počítá jen z čísel, která zadáte. Nehodnotí, co je lepší, a nic neslibuje.',
  ],
  disclosure: {
    title: 'Kdo píšeme a co prodáváme',
    text: 'Arsenii: Jsem SEO specialista, proto může být moje hodnocení zaujaté. Ilya: Jsem specialista na placenou reklamu, proto může být moje hodnocení také zaujaté. Mezi námi neprobíhá žádná platba ani dohoda o vzájemných odkazech.',
  },

  diffTitle: 'Čím se SEO liší od placené reklamy?',
  diffAnswer: 'Za placenou reklamu platíte podle modelu kanálu, typicky za kliknutí nebo za zobrazení. SEO je práce na webu a jeho obsahu, kterou platíte specialistovi, a za jednotlivé kliky se neplatí. Každý kanál má vlastní náklady, proto je v tomto článku počítáme zvlášť a porovnáváme jen na číslech, která zadáte vy.',

  searchTitle: 'Jak se platí za reklamu ve vyhledávání (Google Ads, Sklik)?',
  searchAnswer: 'Google Ads podle své nápovědy spouští aukci pokaždé, když je k dispozici reklamní místo, a při platbě za kliknutí platíte za každé kliknutí na reklamu. Sklik uvádí, že se platí za proklik reklamy. Výdaje v jednotlivých dnech se podle Sklik nápovědy mohou od denního rozpočtu lišit. Přesné citace a zdroje jsou pod textem.',
  searchSourcesLabel: `Zdroje (stránky otevřeny a přečteny ${VERIFIED}):`,
  searchSources: [
    { text: 'Google Ads Help, Understanding bidding basics', url: 'https://support.google.com/google-ads/answer/2459326', quote: '„Google Ads runs an auction every single time it has an ad space available.“' },
    { text: 'Google Ads Help, Cost-per-click (CPC): Definition', url: 'https://support.google.com/google-ads/answer/116495', quote: '„Cost-per-click (CPC) bidding means that you pay for each click on your ads.“' },
    { text: 'Sklik nápověda, Jak se platí', url: 'https://napoveda.sklik.cz/zaciname-inzerovat/jak-se-plati/', quote: '„Platí se za proklik reklamy.“' },
    { text: 'Sklik nápověda, Přečerpání rozpočtu', url: 'https://napoveda.sklik.cz/precerpani/', quote: '' },
  ],

  socialTitle: 'Jak se platí za reklamu na sociálních sítích (Meta, TikTok)?',
  socialAnswer: 'Meta podle své nápovědy používá aukci, ve které reklamy soutěží o zobrazení podle nabídky a výkonu, a platí se obvykle podle počtu zobrazení, pokud při tvorbě reklamy nezvolíte jinak. TikTok řadí reklamy v aukci podle nabídnuté ceny a relevance reklamy pro lidi a nabízí čtyři způsoby nabídky: CPM, oCPM, CPV a CPC. Zdroje a data jsou pod textem.',
  socialSourcesLabel: `Zdroje (stránky otevřeny a přečteny ${VERIFIED}; stránky Meta datum poslední aktualizace neuvádějí):`,
  socialSources: [
    { text: 'Meta Business Help Center, How Meta charges for ads', url: 'https://www.facebook.com/business/help/716180208457684', quote: '„Meta ads use an auction system where ads compete for impressions based on bids and performance. Usually, you\'re charged based on the number of impressions your ad receives unless specified otherwise during ad creation.“' },
    { text: 'Meta Business Help Center, About ad auctions', url: 'https://www.facebook.com/business/help/430291176997542', quote: '„We use an ad auction to determine the best ad to show to a person at a given point in time.“' },
    { text: 'TikTok Ads Manager, Available bidding methods (Last updated: August 2025)', url: 'https://ads.tiktok.com/help/article/bidding-methods', quote: '„TikTok\'s auction ranks ads based on bid price and the relevance an ad might have to people.“' },
  ],

  effectTitle: 'Kdy se projeví efekt SEO a co se stane, když přestanete platit za reklamu?',
  effectAnswer: 'Google v příručce SEO Starter Guide píše, že některé změny se projeví za několik hodin, jiné až za několik měsíců, a doporučuje počkat několik týdnů, než posoudíte účinek. Konkrétní počet měsíců neuvádíme. Podle nápovědy Google Ads se po pozastavení kampaně přestanou zobrazovat všechny reklamy v ní.',
  effectOpinion: 'Podle Arsenia: SEO a reklamu proto nelze porovnávat podle jednoho měsíce, ale podle čísel, která zadáte do kalkulačky.',
  effectSourcesLabel: `Zdroje (stránky otevřeny a přečteny ${VERIFIED}):`,
  effectSources: [
    { text: 'Google Search Central, SEO Starter Guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', quote: '„Some changes might take effect in a few hours, others could take several months.“ a „In general, you likely want to wait a few weeks to assess whether your work had beneficial effects in Google Search results.“' },
    { text: 'Google Ads Help, Campaign status: Definition', url: 'https://support.google.com/google-ads/answer/2549115', quote: '„When you pause a campaign, all ads within the campaign stop showing.“' },
  ],

  kindTitle: 'Reklama ve vyhledávání, nebo na sociálních sítích: v čem je rozdíl?',
  kindAnswer: 'Reklama ve vyhledávání se zobrazuje lidem, kteří dotaz právě zadali. Reklama na sociálních sítích se zobrazuje podle zvoleného publika a zájmů, často lidem, kteří službu aktivně nehledají. Oba způsoby mají jinou logiku i jiné náklady, proto je v kalkulačce zadáváte jako samostatná čísla. Číselné průměry záměrně neuvádíme.',
  kindOpinion: `Podle Ilyi: ve vyhledávání oslovujete lidi podle toho, co hledají, na sociálních sítích podle toho, koho zajímají.`,

  needTitle: 'Kolik klientů potřebujete, aby se kanál vyplatil?',
  needAnswer: 'Vydělte měsíční náklady na kanál ziskem z jednoho klienta. Náklady jsou rozpočet na reklamu plus cena specialisty. Výsledek je počet klientů, od kterého se kanál začíná vyplácet. Když ho vydělíte podílem poptávek, ze kterých se stane klient, dostanete i potřebný počet poptávek. Kalkulačka níže to spočítá z vašich čísel.',
  romi: {
    title: 'ROMI vs ROI',
    text: 'ROMI zde znamená výsledek za měsíc ÷ náklady na marketing × 100. Není to ROI podle Google Ads, kde se ve vzorci pracuje i s cenou prodaného zboží:',
    quote: '„návratnost investic = (tržby – náklady na prodané zboží) / náklady na prodané zboží“',
    source: { text: 'Nápověda Google Ads, Návratnost investic', url: 'https://support.google.com/google-ads/answer/14090?hl=cs' },
    checked: `(stránka otevřena a přečtena ${VERIFIED})`,
  },

  profitTitle: 'Jak spočítat zisk z jednoho klienta?',
  profitAnswer: 'Zisk z jednoho klienta je tržba od něj minus přímé náklady na jeho obsluhu, bez nákladů na marketing. Patří sem například materiál, práce navíc nebo provize, které vznikly právě kvůli tomuto klientovi. Fixní náklady firmy, třeba nájem, do něj nepočítejte. Je to naše pracovní definice pro kalkulačku, ne účetní výklad.',
  profitExample: 'Příklad slovy: klient zaplatí za službu a obsluha vás stojí práci a materiál. Zisk z klienta je rozdíl těchto dvou částek. Reklama, kterou jste za něj zaplatili, se do něj nepočítá, protože ji kalkulačka bere samostatně jako náklady kanálu.',

  onlyTitle: 'Kdy dává smysl jen SEO a kdy jen reklama?',
  onlyAnswer: 'Záleží na čtyřech podmínkách: zda lidé vaši službu hledají, zda máte web, jak dlouho můžete čekat a jaký je zisk z jednoho klienta. Kdo má hledanou službu, web a čas, může zvažovat SEO. Kdo potřebuje poptávky rychle nebo testuje nabídku, může zvažovat reklamu. Rozhoduje součet vašich čísel.',
  onlySeo: 'Jen SEO může dávat smysl, když lidé službu ve vyhledávání hledají, firma má nebo může mít web, který na dotazy odpovídá, a může počkat, než se práce projeví. Zisk z klienta musí stačit na pokrytí ceny specialisty i při menším počtu klientů.',
  onlyAds: 'Jen reklama může dávat smysl, když firma potřebuje poptávky rychle, testuje novou nabídku nebo web zatím není dost připravený na dlouhodobou práci. Zisk z klienta musí pokrýt rozpočet na reklamu a cenu specialisty, dokud reklama běží.',

  bothTitle: 'Kdy kombinovat oba kanály?',
  bothAnswer: 'Kombinace dává smysl, když vám vycházejí obě varianty a rozpočet stačí na oba kanály. V kalkulačce je to scénář C: zadáváte vlastní čísla pro kombinaci, nejde o součet scénářů A a B. Žádné procento navíc za spojení kanálů neuvádíme, protože ho nelze z žádných dat odvodit.',

  oneTitle: 'Co dělat, když rozpočet stačí jen na jeden kanál?',
  oneAnswer: 'Rozhodují tři věci: zisk z jednoho klienta, poptávka po vaší službě a čas, který můžete čekat. Spočítejte v kalkulačce scénář A i scénář B se svými čísly a porovnejte, kolik klientů potřebujete. Pak se rozhodněte sami; žádné pořadí nedoporučujeme a nic neslibujeme.',

  calcTitle: 'Kalkulačka: kolik klientů musí kanál přinést?',
  calc: {
    scenarios: [
      { id: 'A', title: 'A: Jen placená reklama', seo: false },
      { id: 'B', title: 'B: Jen SEO a GEO/AEO', seo: true },
      { id: 'C', title: 'C: Kombinace obou', seo: true },
    ],
    fields: {
      budget: { label: 'Rozpočet na reklamu za měsíc (Kč)' },
      spec: { label: 'Cena specialisty za měsíc (Kč)' },
      leads: { label: 'Poptávky za měsíc (počet)' },
      conv: { label: 'Z kolika procent poptávek se stane klient (%)' },
      profit: { label: 'Zisk z jednoho klienta (Kč)' },
    },
    specHint: { before: 'Ceny autora najdete na stránce', link: 'Full SEO', after: '(od 15 000 Kč měsíčně, podle oboru).' },
    profitHint: 'Tržba minus přímé náklady na klienta, bez nákladů na marketing.',
    errNumber: 'Zadejte číslo, například 15 000 nebo 2,5.',
    errRange: 'Zadejte hodnotu od 0 do 1 000 000 000.',
    errConv: 'Zadejte procento větší než 0 a nejvýše 100.',
    zeroProfit: 'Při nulovém zisku z klienta se kanál nevyplatí při žádném počtu klientů.',
    outputs: {
      cost: 'Náklady za měsíc', clients: 'Klienti za měsíc', cac: 'Cena získání klienta', gain: 'Zisk z klientů', result: 'Výsledek za měsíc', romi: 'ROMI', needClients: 'Potřebných klientů k vyplacení', needLeads: 'Potřebných poptávek',
    },
    compareTitle: 'Srovnání scénářů',
    compareHead: ['', 'A', 'B', 'C'],
    note: 'Kalkulačka počítá jen z čísel, která zadáte. Nic neslibuje a nepředpovídá výsledky. Nic se neukládá ani neodesílá.',
    romiNote: 'ROMI zde = výsledek za měsíc ÷ náklady na marketing × 100. Není to ROI podle Google Ads, kde se do nákladů počítá i cena zboží.',
    example: 'Příklad (vymyšlená čísla, ne průměr trhu): rozpočet 15 000 Kč, specialista 5 000 Kč, 40 poptávek, 10 % konverze, zisk z klienta 8 000 Kč → náklady 20 000 Kč, 4 klienti, výsledek +12 000 Kč, ROMI 60 %; k vyplacení stačí 2,5 klienta, tedy 25 poptávek.',
    noscript: 'Kalkulačka potřebuje JavaScript. Postup: náklady = rozpočet + cena specialisty; klienti = poptávky × konverze ÷ 100; cena získání = náklady ÷ klienti; zisk z klientů = klienti × zisk z klienta; výsledek = zisk z klientů − náklady; ROMI = výsledek ÷ náklady × 100; potřebných klientů = náklady ÷ zisk z klienta; potřebných poptávek = potřebných klientů ÷ (konverze ÷ 100).',
  },

  faqTitle: 'Časté otázky',
  faq: [
    { q: 'Je lepší SEO, nebo placená reklama?', a: 'Neexistuje jedna odpověď pro všechny firmy. Záleží na zisku z jednoho klienta, na tom, kolik lidí službu hledá, na rozpočtu a na čase, který můžete čekat. Proto v kalkulačce zadáte vlastní čísla a vidíte, kolik klientů musí který kanál přinést, aby se vyplatil.' },
    { q: 'Kolik klientů potřebuji, aby se kanál vyplatil?', a: 'Vydělte měsíční náklady na kanál ziskem z jednoho klienta. Náklady jsou rozpočet na reklamu plus cena specialisty. Zisk z klienta je tržba po odečtení nákladů přímo spojených s jeho obsluhou. Výsledek ukazuje hranici, od které se kanál začíná vyplácet; nic neslibuje.' },
    { q: 'Dá se dělat SEO a reklamu současně?', a: 'Ano, jde o dva samostatné kanály s vlastními náklady. Kalkulačka je proto počítá jako tři oddělené scénáře: jen reklama, jen SEO a jejich kombinace. Počet poptávek z kombinace zadáváte sami; kalkulačka žádný bonus za spojení kanálů nepřidává a nevychází z cizích průměrů.' },
    { q: 'Za jak dlouho se SEO projeví?', a: `Konkrétní počet měsíců neuvádíme. Google v příručce SEO Starter Guide píše, že některé změny se projeví za několik hodin, jiné až za několik měsíců (ověřeno ${VERIFIED}). Proto kalkulačka zatím počítá jeden měsíc z poptávek, které zadáte, a nesimuluje růst v čase.` },
  ] as { q: string; a: string }[],

  contact: { before: 'Reklamu v Meta, Google a TikToku řeší Ilya Naumuk ve Fresh Media:', linkText: 'freshmedia.site', after: '(web v ruštině).' },
  endTitle: 'Chcete vědět, jaké technické chyby má váš web?',
  endText: 'Bezplatný audit se týká jen technických chyb. Prezentaci dostanete do 24 hodin, bez hovoru a bez závazku.',
  endCta: 'Chci bezplatný audit',
  mistake: { before: 'Našli jste chybu?', link: 'Napište mi.' },
  moreTitle: 'Další články',
  moreMore: 'Číst článek',

  schema: {
    about: ['SEO nebo placená reklama', 'kolik klientů musí kanál přinést', 'ROMI', 'kombinace SEO a reklamy'],
    ilya: { name: 'Ilya Naumuk', jobTitle: 'specialista na placenou reklamu (Meta, Google, TikTok)', url: 'https://freshmedia.site/' },
  },
};

export const POST_SEO_NEBO_REKLAMA_CS = walk(raw);

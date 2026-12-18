// Czech content of /start-3-mesice/ (brief of 19.10.2026): an adaptation for the Czech market, not a
// translation of the Russian page. Prices come from start-shared.ts / fullseo-shared.ts / maps-shared.ts.
import { fmtKc, PRICES_CONSULTING } from './consulting-shared';
import { START_PAYMENTS, START_PRICE } from './start-shared';
import { FULLSEO_MONTHLY } from './fullseo-shared';
import { MAPS_MIN_MONTHS } from './maps-shared';
import { CONSULTING_CS } from './consulting-cs';
import { CASE_LINE, TYPO_LINE_CS, EDU_LINE_CS, SEASON_LINE_CS, HALF_LINE_CS } from './case-summary';

const [PAY1, PAY2] = START_PAYMENTS;
const price = fmtKc(START_PRICE);
const payment = `platba ${fmtKc(PAY1)} na začátku a ${fmtKc(PAY2)} po dohodě`;

interface Include { text: string; link?: { part: string; page: 'geo' }; catalog?: string; inCatalog?: false }

export const START_CS = {
  lang: 'cs' as const,
  // The author's quote (after the block named in the brief of 20.10.2026); text word for word in the page and in the Quotation node.
  quote: 'Start není jen začátek. Za tři měsíce pokládám pevný základ: audit, plán na 12 měsíců, technické opravy, strukturu webu, obsah a práci s mapami. Na něm může web dál růst.',
  h1: 'SEO start na 3 měsíce',
  lead: 'Intenzivní první etapa SEO: po dobu 3 měsíců se naplno věnuji vašemu webu i mapám Google, Mapy.com a Firmy.cz. Technický audit a opravy, struktura podle poptávky, optimalizace hlavních stránek, měření a týdenní reporty. Jsem SEO specialista v Praze.',
  updatedLabel: 'Aktualizováno',
  badge: `${price} · 3 měsíce · týdenní reporty`,
  heroPrimary: 'Mám zájem o službu',
  heroAudit: 'Audit zdarma',

  priceTitle: 'Kolik stojí SEO start na 3 měsíce?',
  priceAnswer: `SEO start na 3 měsíce stojí ${price}. Platba: ${fmtKc(PAY1)} na začátku a ${fmtKc(PAY2)} po dohodě. V ceně je práce na webu i na mapách Google, Mapy.com a Firmy.cz, týdenní reporty a call podle zájmu.`,
  priceNote: 'Uvedené ceny jsou orientační. Přesnou cenu stanovím individuálně podle rozsahu projektu.',
  // JSON-LD Offer.description: the first FAQ answer without its final period.
  offerTerms: `${price}, ${payment}`,

  // Mini-diagnostic between "Pro koho" and "Co je v ceně" (brief of 18.12.2026). Prices come from the shared constants.
  diagnostic: {
    title: 'Je pro vás SEO start?',
    lead: 'Odpovězte na 2–3 otázky a zjistíte, která služba se hodí pro váš web.',
    steps: {
      q1: { question: 'Máte web nebo e-shop?', options: [
        { text: 'Ano, mám web', next: 'q2', crumb: 'Mám web' },
        { text: 'Ne, teprve plánuji', next: 'consulting', crumb: 'Teprve plánuji' },
      ] },
      q2: { question: 'Jaký je aktuální stav SEO vašeho webu?', options: [
        { text: 'SEO jsem nikdy systematicky neřešil/a', next: 'start', crumb: 'SEO bez systému' },
        { text: 'Po redesignu nebo migraci klesla návštěvnost', next: 'start', crumb: 'Pokles po redesignu' },
        { text: 'SEO už běží a chci růst dál', next: 'q3', crumb: 'SEO už běží' },
        { text: 'Nevím, potřebuji se zorientovat', next: 'consulting', crumb: 'Potřebuji se zorientovat' },
      ] },
      q3: { question: 'Jak dlouho SEO děláte?', options: [
        { text: 'Méně než 6 měsíců', next: 'start', crumb: 'Méně než 6 měsíců' },
        { text: 'Déle než 6 měsíců', next: 'fullSeo', crumb: 'Déle než 6 měsíců' },
      ] },
    },
    results: {
      start: { verdict: 'Pro vaši situaci se hodí SEO start na 3 měsíce.', title: 'SEO start na 3 měsíce', text: `Tříměsíční intenzivní program: audit, struktura, hlavní stránky, mapy a měření. Cena ${price}.`, cta: 'Mám zájem o SEO start' },
      fullSeo: { verdict: 'Pro váš web se hodí Full SEO na 12 měsíců.', title: 'Full SEO na 12 měsíců', text: `Roční spolupráce s měsíční strategií, obsahem, linkbuildingem a pravidelnými reporty. Od ${fmtKc(FULLSEO_MONTHLY)} měsíčně.`, cta: 'Zjistit více o Full SEO' },
      consulting: { verdict: 'Nejdřív se poraďte — projdeme váš web a navrhneme další kroky.', title: 'SEO konzultace', text: `Projdeme váš web, zodpovíme otázky a navrhneme další kroky. Od ${fmtKc(PRICES_CONSULTING.questions)}.`, cta: 'Objednat konzultaci' },
    },
    pathLabel: 'Vaše odpovědi:',
    disclaimer: 'Orientační doporučení — konkrétní formát zvolíme po seznámení s vaším webem.',
    restart: 'Začít znovu',
    noscript: { before: 'Pro výběr služby zapněte JavaScript nebo přejděte na stránku ', link: 'konzultace', after: '.' },
  },

  forWhomTitle: 'Pro koho je SEO start vhodný?',
  forWhom: [
    'Pro nové weby a e-shopy: SEO pro nový web a pro e-shop od základů.',
    'Pro firmy, které SEO zatím systematicky nedělaly.',
    'Pro weby, které po redesignu ztratily návštěvnost: SEO po redesignu webu.',
  ],

  includesTitle: 'Co je v ceně SEO startu?',
  groups: [
    {
      title: 'Práce na webu',
      items: <Include[]>[
        { text: 'Kompletní technický SEO audit a opravy.' },
        { text: 'Analýza klíčových slov a konkurentů.' },
        { text: 'Návrh struktury webu podle poptávky.' },
        { text: 'Optimalizace hlavních stránek.' },
        { text: 'Nastavení GA4 a Google Search Console.' },
      ],
    },
    {
      title: 'Mapy Google, Mapy.com a Firmy.cz',
      items: <Include[]>[
        {
          text: 'Profily na Google, Mapy.com a Firmy.cz bez omezení počtu.',
          // Wording of this OfferCatalog item as given in the brief (it merges the three map bullets).
          catalog: 'Profily na Google, Mapy.com a Firmy.cz bez omezení počtu: hovory, trasy, přechody na web, recenze',
        },
        { text: 'Sledování hovorů, tras a přechodů na web.', inCatalog: false },
        { text: 'Práce s recenzemi.', inCatalog: false },
      ],
    },
    {
      title: 'GEO/AEO a reporting',
      items: <Include[]>[
        { text: 'Optimalizace pro AI vyhledávání (GEO/AEO).', link: { part: 'GEO/AEO', page: 'geo' as const } },
        { text: 'Týdenní report: co je hotovo, proč a jaké jsou výsledky. Call podle zájmu.', catalog: 'Týdenní report' },
      ],
    },
  ],

  mapsTitle: 'Mapy Google, Mapy.com a Firmy.cz jsou součástí balíčku',
  maps: {
    first: 'Profily na Google, Mapy.com a Firmy.cz vedu bez omezení počtu, včetně hovorů, tras, přechodů na web a recenzí. Ve Startu jsou mapy součástí širšího balíčku na 3 měsíce. ',
    link: 'Samostatná služba Mapy',
    after: ` je dlouhodobá, od ${MAPS_MIN_MONTHS} měsíců, s platbou za výsledek.`,
  },

  // Block "Jak si objednat ..." (brief of 01.12.2026): shown before "Jak probíhá ..."; HowTo markup 1:1 with the visible steps (lib/schema-order.ts), id jak-objednat.
  orderTitle: 'Jak si objednat SEO start na 3 měsíce?',
  orderIntro: 'Začíná se bezplatným auditem technických chyb, ne platbou. Vyplníte formulář s adresou webu, do 24 hodin dostanete krátkou prezentaci a podle jejích výsledků se domluvíme na pořadí prací a na smlouvě. Hovor ani závazek v prvním kroku nejsou potřeba. Čas ani výsledek nelze zaručit.',
  orderDescription: 'Začíná se bezplatným auditem technických chyb, ne platbou.',
  orderLink: 'formulář', // the word in step 1 that links to the form of the page
  orderSteps: [
    { name: 'Formulář', text: 'Vyplníte formulář: jméno, e-mail nebo telefon, adresu webu, vyberete SEO start a můžete napsat zprávu.' },
    { name: 'Audit', text: 'Do 24 hodin dostanete krátkou prezentaci s hlavními technickými chybami.' },
    { name: 'Smlouva', text: 'Podle výsledků auditu se domluvíme na pořadí prací a uzavřeme smlouvu.' },
    { name: 'Start', text: 'Po zaplacení 25 000 Kč začíná první měsíc. Dalších 25 000 Kč po dohodě, celkem 50 000 Kč.' },
  ],

  stagesTitle: 'Jak probíhá SEO start?',
  // The same strings are shown in the numbered list and emitted as HowToStep name/text (word for word).
  stages: [
    { name: 'Měsíc 1', text: 'Audit, analýza klíčových slov a konkurence, plán na 12 měsíců, technické opravy, struktura webu a spuštění práce s mapami.' },
    { name: 'Měsíc 2', text: 'Obsah a optimalizace stránek podle dotazů vašich klientů.' },
    { name: 'Měsíc 3', text: 'Škálování: rozšiřujeme pokrytí dotazů vašich klientů, aby web našlo víc lidí než jen ti, kdo hledají přímo stránky služeb. Víc lidí, víc šancí na poptávky. Odkazy, vyhodnocení a plán dalších kroků.' },
  ],
  weekly: 'Každý týden dostanete report.',

  resultsTitle: 'Kdy přijdou první výsledky SEO?',
  resultsAnswer: 'Čas ani výsledek nelze zaručit, protože záleží na stavu webu, na konkurenci a na rozsahu úprav. Nejdřív proběhne bezplatný technický audit, který ukáže chyby indexace a duplicitní stránky. Podle něj se dohodne postup. Žádný termín slíbit nemohu, proto ho neuvádím.',


  compareTitle: 'Start na 3 měsíce, nebo Full SEO na rok?',
  table: {
    corner: 'Parametr',
    head: ['Start na 3 měsíce', 'Full SEO na rok'],
    rows: [
      ['Délka', '3 měsíce', '12 měsíců'],
      ['Cena', `${price} (${fmtKc(PAY1)} na začátku, ${fmtKc(PAY2)} po dohodě)`, `od ${fmtKc(FULLSEO_MONTHLY)} měsíčně`],
      ['Zaměření', 'Technický základ, struktura webu, optimalizace hlavních stránek, měření', 'Roční strategie, obsah každý měsíc, linkbuilding, čtvrtletní plány, výsledky roku'],
      ['Mapy Google, Mapy.com a Firmy.cz', 'Ano, bez omezení počtu profilů', 'Ano, bez omezení počtu profilů'],
      ['Reporty', 'Týdenní, call podle zájmu', 'Týdenní, call podle zájmu'],
    ],
  },
  fullLink: 'Full SEO na rok',
  consultingNote: { before: 'Pokud potřebujete jen odpovědi a plán, práci vám neprovedu, ale poradím: ', link: 'konzultace', after: '.' },
  mapsNote: { before: 'Pokud potřebujete jen mapy: ', link: 'samostatná služba Mapy', after: '.' },

  caseTitle: 'Co to přineslo klientům?',
  caseText: CASE_LINE.cs,
  caseLink: 'Celý příběh',
  caseText2: TYPO_LINE_CS,
  caseLink2: 'Případová studie SEO pro tiskárnu',
  caseText3: EDU_LINE_CS,
  caseLink3: 'Příklad: SEO pro novou vzdělávací platformu (start nového webu)',
  caseText4: SEASON_LINE_CS,
  caseLink4: 'SEO v nízké sezóně (část 2)',
  caseText5: HALF_LINE_CS,
  caseLink5: 'Půl roku práce na webu překladatelské agentury',

  reviewsTitle: 'Co říkají klienti?',
  reviewsLink: 'Všechny reference',

  // "Související články": posts that help to decide on and prepare the Start (the advertising article is the one of this funnel).
  articlesTitle: 'Související články',
  articlesLead: 'Praktické články o tom, jak vybrat první krok v SEO a na čem stojí základ webu.',
  articlesMore: 'Číst článek',
  articles: ['postAds', 'postChoose', 'postSeoAudit', 'postNotShown'] as const,

  faqTitle: 'Časté otázky o SEO startu',
  faq: [
    { q: 'Kolik stojí SEO start na 3 měsíce?', a: `${price}, ${payment}.` },
    { q: 'Jak často dostanu report?', a: 'Týdenní report, call podle zájmu.' },
    { q: 'Kdy přijdou první výsledky?', a: 'Čas ani výsledek nelze zaručit, protože záleží na stavu webu, na konkurenci a na rozsahu úprav. Nejdřív proběhne bezplatný technický audit, který ukáže chyby indexace a duplicitní stránky. Podle něj se dohodne postup. Žádný termín slíbit nemohu, proto ho neuvádím.' },
    { q: 'Jsou mapy součástí balíčku?', a: 'Ano, profily na Google, Mapy.com a Firmy.cz bez omezení počtu, včetně hovorů, tras a recenzí.' },
    { q: 'Čím se liší Start od Full SEO na rok?', a: `Start je intenzivní první etapa na 3 měsíce za ${price}: technický základ, struktura webu a mapy. Full SEO je práce na 12 měsíců podle roční strategie, od ${fmtKc(FULLSEO_MONTHLY)} měsíčně, s obsahem každý měsíc, linkbuildingem a čtvrtletními plány.` },
  ],
  faqAll: 'Všechny časté dotazy',

  formTitle: 'Nezávazná poptávka',

  otherTitle: 'Další služby',
  more: 'Více',
  audit: CONSULTING_CS.audit,
  geo: CONSULTING_CS.geo,

  schema: {
    serviceName: 'SEO start na 3 měsíce',
    serviceType: 'SEO optimalizace webu',
    audience: 'Nové weby a e-shopy, firmy bez systematického SEO, weby po redesignu',
    catalogName: 'Co je v ceně SEO startu?',
    howToName: 'Jak probíhá SEO start na 3 měsíce',
    availableLanguage: ['cs', 'en', 'ru'],
    areaServed: [
      { '@type': 'Country', name: 'Česko' },
      { '@type': 'Country', name: 'Spojené státy' },
      { '@type': 'AdministrativeArea', name: 'Evropská unie' },
    ],
  },
};

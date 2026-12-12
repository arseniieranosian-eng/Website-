// Czech content of /audit-zdarma/ (brief of 20.10.2026): the free audit is technical errors only (indexation, duplicates,
// other technical problems found when checking the site). Result: a short presentation within 24 hours,
// free, no call, no obligations. Prices of the consultation come from consulting-shared.ts (one source).
// Out of scope and never promised here: keywords and rankings as a deliverable, competitors, maps, AI visibility, speed,
// Core Web Vitals (named only in the "not included" table), mobile version, call, "5–10 steps".
import { fmtKc, PRICES } from './consulting-shared';
import { CASE_LINE } from './case-summary';

// Czech sample presentation (public/media/audit-example-cs.mp4, prepared by scripts/prepare-audit-video-cs.sh from the raw
// recording of 20.10.2026: the crawler name and real product names are covered). Set to null to hide the block and drop the
// VideoObject together.
export const AUDIT_VIDEO: {
  src: string; poster: string; width: number; height: number; duration: string; uploadDate: string;
} | null = {
  src: '/media/audit-example-cs.mp4',
  poster: '/media/audit-example-cs-poster.jpg',
  width: 1280,
  height: 688,
  duration: 'PT36S',
  uploadDate: '2026-10-20',
};

// Audit examples by niche (YouTube Shorts, anonymised: no client names). Shown under the sample video; no VideoObject
// until the upload date and the exact content of each Short are confirmed. The poster is a neutral card, not a frame.
export const AUDIT_EXAMPLES: {
  id: string; niche: string; youtube: string; poster: string; presentationLang: string; text: string;
  name: string; description: string; uploadDate: string; duration: string; landing?: 'nicheMachinery';
  // `wide`: a 16:9 video (a normal YouTube video, link youtu.be/<id>) instead of a vertical Short; `inLanguage` of the presentation (default en).
  wide?: { width: number; height: number; note: string }; inLanguage?: string;
  // `file`: a video hosted on this site (public/media), played by the browser player instead of the YouTube facade; no VideoObject.
  file?: { src: string; poster: string; width: number; height: number; note: string };
}[] = [
  {
    id: 'machinery-software',
    niche: 'Vývoj specializovaného softwaru pro automatizaci strojírenských a kovoobráběcích podniků',
    youtube: 'J6w0iMTKJJk',
    poster: '/images/audit-example-machinery-software.webp',
    presentationLang: 'angličtina',
    text: 'Audit webu v angličtině pro majitelku anglicky mluvícího webu. Prezentace byla v angličtině. Video je krátký záznam: ukazuje poptávku na bezplatný audit z formuláře na tomto webu (jméno a kontakty jsou zakryté) a hotovou prezentaci, kterou jsem poslal. V záběru je i snímek o signálech canonical (1 canonical na neindexovatelnou stránku, 8 stránek s canonical na jinou adresu). Nahoře ve videu je popis: audit jsem udělal a poslal ještě týž den, jak jsem slíbil. Klienta nejmenuji.',
    name: 'Včera přišla první poptávka z webu | SEO',
    description: 'Krátké video (YouTube Shorts) s ukázkou bezplatného SEO auditu pro web v angličtině: poptávka z formuláře (kontakty zakryté) a prezentace s technickými chybami, oba záběry anonymizované.',
    uploadDate: '2026-10-24',
    duration: 'PT36S',
    landing: 'nicheMachinery',
  },
  {
    id: 'pilates-studio',
    niche: 'Studio pilates',
    youtube: 'K1kHjO7At0M',
    poster: '/media/audit-example-pilates-cs-poster.jpg',
    presentationLang: 'ruština',
    text: 'Hlavní závěr auditu: web tvoří jediná stránka a první doporučení zní rozdělit jednostránkový web na samostatné stránky, aby každá sekce měla vlastní URL, title, meta description a H1. Kritické chyby crawler nenašel. Název studia ve videu není vidět.',
    name: 'Ukázka prezentace SEO auditu pro web studia pilates',
    description: 'Ukázka prezentace bezplatného SEO auditu pro web studia pilates: výsledek crawlingu, hlavní závěr o struktuře webu, technická upozornění a plán kroků. Prezentace je v ruštině.',
    uploadDate: '2026-11-04',
    duration: 'PT26S',
    wide: { width: 1280, height: 591, note: 'Ukázka prezentace bezplatného SEO auditu pro web studia pilates (26 sekund, bez zvuku)' },
    inLanguage: 'ru',
  },
  {
    id: 'eshop-natural',
    niche: 'E-shop s přírodními produkty',
    youtube: '',
    poster: '/media/audit-example-eshop-cs-poster.jpg',
    presentationLang: 'čeština (se zvukem)',
    text: 'Ukázka technického auditu e-shopu před přechodem na českou doménu. Prezentace shrnuje výsledek crawlu přibližně 490 adres: kritických chyb je málo (chyby 404 u produktů a obrázky bez alt textu), dále varování a příležitosti, například title a description nebo nadpisy H1 a H2 vytvořené šablonou. Na konci je plán prací seřazený podle priority. Název obchodu ve videu není vidět.',
    name: 'Ukázka prezentace technického auditu e-shopu',
    description: 'Ukázka prezentace technického auditu e-shopu: přehled chyb, chyby 404, indexace, title a description, nadpisy, obrázky, bezpečnostní hlavičky a plán prací podle priority.',
    uploadDate: '2026-12-12',
    duration: 'PT43S',
    file: { src: '/media/audit-example-eshop-cs.mp4', poster: '/media/audit-example-eshop-cs-poster.jpg', width: 1280, height: 686, note: 'Ukázka prezentace technického auditu e-shopu (43 sekund, se zvukem)' },
  },
];

export const AUDIT_CS = {
  lang: 'cs' as const,
  h1: 'Bezplatný SEO audit technických chyb vašeho webu',
  authorLabel: 'Autor',
  authorName: 'Arsenii Eranosian',
  updatedLabel: 'Aktualizováno',
  lead: 'Pošlete adresu webu a do 24 hodin dostanete krátkou prezentaci s hlavními technickými chybami: chybami indexace, duplicitami a dalšími technickými problémy. Audit je zdarma, bez callu a bez závazků.',
  trust: 'Pracuji z Prahy, audit dělám pro weby českých i zahraničních firem. Audit vyhodnocuji sám jako specialista, nejde o automatický report z nástroje.',
  badge: 'Zdarma · do 24 hodin · bez callu',
  heroPrimary: 'Chci bezplatný audit',

  checksTitle: 'Co v bezplatném auditu zkontroluji?',
  checksAnswer: 'Kontroluji technické chyby webu: chyby indexace, duplicitní stránky a další technické problémy, které vidím při kontrole webu.',
  checks: [
    'chyby indexace (stránky, které Google nemůže nebo nechce indexovat);',
    'duplicitní stránky a obsah;',
    'další technické chyby webu.',
  ],
  // JSON-LD Service.description: shown word for word as the summary line under the list.
  summary: 'Bezplatná kontrola technických chyb webu: chyby indexace, duplicity a další technické problémy. Výstupem je krátká prezentace do 24 hodin, bez callu a bez závazků.',

  notTitle: 'Co v auditu nenajdete?',
  notAnswer: 'V bezplatném auditu neřeším klíčová slova, konkurenci, mapy a lokální SEO ani viditelnost v AI. Řeší se v placených službách, kam vás odkážu.',
  notTable: {
    head: ['Téma', 'Kde se řeší'],
    rows: [
      { topic: 'Klíčová slova', where: [{ text: 'SEO konzultace', page: 'consulting' as const }] },
      { topic: 'Konkurence', where: [{ text: 'SEO konzultace', page: 'consulting' as const }, { text: 'SEO start na 3 měsíce', page: 'start' as const }] },
      { topic: 'Mapy a lokální SEO', where: [{ text: 'Mapy (Google Maps + Mapy.com)', page: 'maps' as const }] },
      { topic: 'Viditelnost v AI', where: [{ text: 'SEO a GEO/AEO', page: 'geo' as const }] },
      { topic: 'Rychlost, Core Web Vitals, mobilní verze', where: [] },
    ],
    noneText: 'v bezplatném auditu je nekontroluji',
  },

  quote: { text: 'Raději hned řeknu, co bezplatný audit nenajde, než slíbím víc, než dokáže.', author: 'Arsenii Eranosian', role: 'SEO a GEO/AEO specialista' },

  stagesTitle: 'Jak audit probíhá?',
  stagesAnswer: 'Vyplníte formulář s adresou webu, já web zkontroluji a do 24 hodin vám pošlu krátkou prezentaci. Call není potřeba. Pak se sami rozhodnete, zda pokračovat.',
  // The same strings are shown in the numbered list and emitted as HowToStep text (word for word).
  stages: [
    { name: 'Vyplníte formulář', text: 'Vyplníte formulář s adresou webu.' },
    { name: 'Zkontroluji web', text: 'Zkontroluji web.' },
    { name: 'Dostanete prezentaci', text: 'Do 24 hodin dostanete krátkou prezentaci s hlavními technickými chybami.' },
    { name: 'Rozhodnete se', text: 'Sami se rozhodnete, zda budete pokračovat.' },
  ],

  getTitle: 'Jak vypadá výstup auditu?',
  getAnswer: 'Výstupem je krátká prezentace s hlavními nalezenými technickými chybami webu. Ukázku jsem anonymizoval.',
  videoTitle: 'Ukázka výstupu (anonymizováno)',
  videoCaption: 'Ukázka výstupu bezplatného SEO auditu (anonymizováno, 36 sekund, bez zvuku).',
  videoName: 'Ukázka výstupu bezplatného SEO auditu (anonymizováno)',
  videoDescription: 'Ukázka krátké prezentace s hlavními technickými chybami webu, anonymizováno.',
  examplesTitle: 'Příklady auditů podle oboru',
  examplesLead: 'U každého příkladu uvádím obor webu. Klienty nejmenuji. Další příklady přidám, jakmile budou hotové.',
  examplesNiche: 'Obor',
  examplesLandingLead: 'Pro strojírenské a výrobní firmy mám samostatnou stránku:',
  examplesLandingLink: 'SEO a GEO/AEO pro strojírenské firmy',
  sampleNiche: 'Obor ukázky: e-shop s kosmetikou a parfémy.',
  examplesLang: 'Jazyk prezentace',
  examplesPlay: 'Přehrát video',
  examplesOpen: 'Otevřít na YouTube',
  videoText: 'Snímky ukázky: souhrn webu (kolik stránek prošlo crawlem, kolik je chyb a varování, co je v pořádku a co brzdí růst); část produktových stránek není vidět v Google; příliš dlouhé titulky; šablonovité nadpisy H1, H2 a meta popisky; signály pro Google podle priorit (adresy zablokované v robots.txt, stránky bez canonical, adresy s parametry); drobnosti, které se kupí; co dostanete v rozboru: chyby s příklady stránek, řešení a plán na 12 měsíců.',

  compareTitle: 'Čím se bezplatný audit liší od placené konzultace?',
  compareAnswer: 'Bezplatný audit hledá jen technické chyby webu a je zdarma. Konzultace jde dál: počítá s klíčovými slovy a plánem na 12 měsíců.',
  compareTable: {
    head: ['Parametr', 'Bezplatný audit', 'SEO konzultace'],
    rows: [
      ['Cena', 'zdarma', `${fmtKc(PRICES.questions)} za 1 hodinu nebo ${fmtKc(PRICES.audit)} za audit bez časového limitu`],
      ['Co řeší', 'technické chyby, indexace, duplicity', 'audit, plán na 12 měsíců'],
      ['Výstup', 'krátká prezentace do 24 hodin', 'u varianty s auditem prezentace do 2 pracovních dnů, u hodinové konzultace krátké písemné shrnutí'],
    ],
  },
  compareLink: 'SEO konzultace',

  afterTitle: 'Co po auditu?',
  afterAnswer: 'Rozhodnete se sami. Můžete pokračovat konzultací, SEO startem na 3 měsíce, nebo Full SEO na rok.',
  after: ['consulting', 'start', 'fullSeo'] as const,
  more: 'Více',

  proofTitle: 'Co říkají výsledky a klienti?',
  proofText: CASE_LINE.cs,
  proofLink: 'Celý příběh',
  nicheLead: 'Pro překladatelské agentury mám samostatnou stránku:',
  nicheLink: 'SEO pro překladatelské agentury v Praze',
  nicheLead2: 'Pro účetní kanceláře, se zaměřením na indexaci stránek služeb a duplicity mezi nimi:',
  nicheLink2: 'SEO pro účetní kanceláře v Praze',
  nicheLead3: 'Pro realitní kanceláře: indexace nabídek a duplicity z filtrů rozebírám v článku',
  nicheLink3: 'Nabídky nemovitostí a SEO',
  reviewsLink: 'Všechny recenze',

  // "Související články": the posts of the audit funnel (not the Start-funnel article about advertising), in reading order.
  articlesTitle: 'Související články',
  articlesLead: 'Praktické články o technických chybách webu: co znamenají, jak je poznat a co s nimi dělat.',
  articlesMore: 'Číst článek',
  articles: ['postNotShown', 'postIndexing', 'postNewSite', 'postDuplicates', 'postRedirects', 'postRedesign', 'postSeoAudit', 'postChoose'] as const,

  faqTitle: 'Časté otázky k bezplatnému auditu',
  faq: [
    { q: 'Kolik stojí bezplatný SEO audit?', a: 'Zdarma. Audit je bez závazků a nemusíte nic platit.' },
    { q: 'Co přesně v auditu dostanu?', a: 'Krátkou prezentaci s hlavními technickými chybami webu: chybami indexace, duplicitami a dalšími technickými problémy.' },
    { q: 'Je potřeba call?', a: 'Ne. Výsledek dostanete jako prezentaci, bez callu.' },
    { q: 'Jak dlouho audit trvá?', a: 'Do 24 hodin od odeslání formuláře.' },
    { q: 'Co potřebuji dodat?', a: 'Adresu webu. Ostatní údaje stačí vyplnit ve formuláři (jméno a kontakt).' },
    { q: 'Co dělat po auditu?', a: 'Rozhodnete se sami, zda pokračovat: konzultací, SEO startem na 3 měsíce, nebo Full SEO na rok.' },
  ],

  formTitle: 'Požádejte o bezplatný audit',

  schema: {
    serviceName: 'Bezplatný SEO audit technických chyb webu',
    serviceType: 'Audit technických chyb webu',
    howToName: 'Jak probíhá bezplatný SEO audit',
    areaServed: ['Česko', 'Spojené státy', 'Evropská unie'],
    availableLanguage: ['cs', 'en', 'ru'],
  },
};

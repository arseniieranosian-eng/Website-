// Czech content of the niche landing page /seo-pro-realitni-kancelare-praha/ (brief of 22.10.2026), the first page of the second niche of the series.
// NOT published (routes.ts: NICHE_READY.nicheRealty = false): the brief makes publication conditional on the author's own materials, because without
// them the page would be generic: (a) the author's dated observations of real-estate sites, (c) a verified analysis of the Praha results; its own FAQ
// (b) is written below. There is NO case study in this niche and the translation case results must not be carried over: the page has no case block.
// The experience block (2.7) and the video (2.6) are optional and stay off until the author confirms them. The control-areas table is worded as
// "areas of the check", never as a fact about specific sites; the author's observations (with a date) are added to it when they exist.
// The build stops if the flag is on and the market observations are missing. Shared wording (capacity rule, audit "not" list, formats, reviews,
// closing text) comes from niche-shared.ts. No guarantees, no prices, no blog links, "já", the word "agentura" is never used about the author.
// The quote is a draft for the author's approval.
import { NICHE_PRICE, priceAnswerCs, priceFaqCs, REALTY_PRICE_WHY } from './niche-prices';
import SUMMARIES from './niche-summaries.json';
import { NICHE_SHARED_CS, WEAK_COMP_CS } from './niche-shared';
import { NICHE_READY } from '../i18n/routes';
import { CASE_RAZBOR_CS } from './case-razbor-cs';
import { walk } from '../lib/cs-typo';

export const NICHE_REALTY_PUBLISHED = '2026-10-22';
// Status of the niche ("volno") confirmed by the author for 03.12.2026 (brief of 03.12.2026); the Brno page keeps its own date (niche-realty-brno-cs.ts).
export const NICHE_REALTY_STATUS_DATE = '3. 12. 2026';
const STATUS_DATE = NICHE_REALTY_STATUS_DATE;

// Verified observations of the Google.cz / Seznam results for Praha (portals, maps, firms, formats) with the date of the check. Missing.
export const NICHE_REALTY_MARKET: null | { checked: string; observations: string[] } = {
  checked: '22. 10. 2026',
  observations: [
    'Pro dotaz „realitní kancelář Praha“ ukazuje Google nad organickými výsledky blok s mapou.',
    'V organických výsledcích jsou vedle sebe weby samotných kanceláří (sítě i jednotlivé firmy) a katalogy či žebříčky firem: seznam „nejlepších firem“ a adresář kanceláří a makléřů.',
    'Google AI Overview vypisuje několik kanceláří s krátkým popisem a adresou pobočky a vedle nich ukazuje karty dvou firem.',
  ],
};

// The author's own dated observations of real-estate sites (shown under the control-areas table). Missing.
export const NICHE_REALTY_OBSERVATIONS: null | { checked: string; observations: string[] } = {
  checked: 'říjen 2026',
  observations: [
    'Při auditu webu z oboru nemovitostí jsem našel technicky rozbité stránky: na některých se zdvojila značka <body> a title. Takové stránky opravuji jako první.',
    'Na části stránek chyběl nadpis H1, hlavní signál pro vyhledávač o tom, o čem stránka je.',
    'Obrázky bez alternativního textu a stránky se stejným title, které si ve výsledcích vyhledávání konkurují.',
  ],
};

// Optional review video of public real-estate sites (same shape as NICHE_VIDEO). Decision of the author pending.
export const NICHE_REALTY_VIDEO: null | {
  youtube: string; poster: string; width: number; height: number; duration: string; title: string; recorded?: string;
  intro: string; chapters?: { title: string; start: number; end: number }[]; observations?: string[]; transcript?: string; contact: string; contactLink: string;
} = null;

// "Jaké mám zkušenosti s weby nemovitostí?": only what the author confirms (projects, analyses, observations). Missing: the block is not rendered.
// Since 26.10.2026 the block ends with a pointer to the review of one Prague agency's website (it replaces the dormant "Moje pozorování" list, which is not rendered: showAreas is false).
export const NICHE_REALTY_EXPERIENCE: null | { title: string; answer: string; points?: string[]; pointer?: { text: string; link: string } } = {
  title: 'Jaké mám zkušenosti s weby nemovitostí?',
  answer: 'V říjnu 2026 jsem zpracoval SEO audit a také strategii propagace na 12 měsíců pro web z oboru nemovitostí. Jde o čerstvý audit, ne o dokončenou práci. Název klienta nezveřejňuji.',
  points: [
    'Audit zahrnoval současný technický stav webu, srovnání s konkurencí a plán na 12 měsíců.',
  ],
  pointer: { text: 'Podrobný rozbor webu jedné pražské kanceláře:', link: 'Co jsem navrhl pro web malé realitní kanceláře v Praze?' },
};

if (NICHE_READY.nicheRealty && !NICHE_REALTY_MARKET) {
  throw new Error('The real-estate landing page is switched on (NICHE_READY.nicheRealty) but the analysis of the Praha results is missing: the page would be generic.');
}

const raw = {
  lang: 'cs' as const,
  published: NICHE_REALTY_PUBLISHED,
  // Reviewer of the content (the author's statement of 05.11.2026): a real-estate broker consulted the page and checked its factual correctness.
  reviewer: { before: 'Obsah konzultovala a věcně zkontrolovala', name: 'Katariina Kofanova', after: ', realitní makléřka.', jobTitle: 'Realitní makléřka', href: 'https://katariinaestates.cz/' },
  authorLabel: 'Autor',
  authorName: 'Arsenii Eranosian',
  updatedLabel: 'Aktualizováno',

  showWhy: false,
  showAreas: false,
  lead: SUMMARIES['/seo-pro-realitni-kancelare-praha/'], // summary block (brief of 31.10.2026): data/niche-summaries.json
  heroAudit: 'Chci bezplatný audit',
  heroConsulting: 'Domluvit konzultaci', // secondary CTA of the first screen (brief of 03.12.2026); the other one is in the final block
  heroVideoLink: 'Podívat se na rozbor webů',

  whyTitle: 'Proč realitní kanceláře potřebují SEO?',
  whyAnswer: 'Realitní kancelář potřebuje SEO, protože zájemci o nemovitost hledají ve vyhledávání podle čtvrti, typu a velikosti bytu nebo domu. Vlastní web s dobře strukturovanými stránkami může přivádět přímé poptávky bez závislosti na jednom portálu. Stránky nabídek a lokalit tak odpovídají na otázky, které zájemci skutečně zadávají.',
  why: [
    'Čtvrť: zájemci hledají nemovitost podle lokality, ne podle názvu firmy.',
    'Typ a velikost: byt, dům, dispozice, každý dotaz potřebuje stránku, která na něj odpoví.',
    'Přímé poptávky: poptávky pro realitní kancelář přicházejí i mimo portály, pokud má web co ukázat.',
  ],
  whyText: 'Pořadí na portálech neurčuje váš web. Vlastní web si budujete sami a výsledky zůstávají vám.',
  market: NICHE_REALTY_MARKET ? { title: 'Co ukazují výsledky vyhledávání pro Prahu?', paragraphs: NICHE_REALTY_MARKET.observations, checkedLabel: 'Zkontrolováno', checked: NICHE_REALTY_MARKET.checked } : null,

  // Observation of 07.11.2026 (the numbers are those of the article /blog/slabe-seo-konkurence-realitni-kancelare/; no site names, no link to the article in the body, no device or search conditions: the article does not give them for Praha)
  observation: {
    title: 'Co jsem zjistil na webech realitních kanceláří v Praze?',
    text: 'K 7. 11. 2026 jsem si na dotaz „realitní kancelář v Praze“ prohlédl 12 webů realitních kanceláří; katalogy jsem do vzorku nezahrnul. FAQ chybělo u všech dvanácti, blog u šesti. U všech dvanácti jsem na stránkách služeb nenašel jasnou krátkou odpověď na otázku klienta. Je to můj pozorovací vzorek, ne průzkum trhu.',
  },
  weakComp: WEAK_COMP_CS,
  doTitle: 'Co pro realitní kancelář v Praze konkrétně dělám?',
  doAnswer: 'Pro realitní kancelář v Praze upravuji stránky nabídek a čtvrtí, hlídám indexaci, duplicity z filtrů a zastaralé nabídky, připravuji obsah i pro AI odpovědi a pracuji s profily na Google Maps a Mapy.com. Začínám kontrolou technických chyb a postupuji podle toho, co ukáže.',
  doIntro: 'Optimalizace webu realitní kanceláře není jedna úprava, ale několik oblastí, které na sebe navazují:',
  do: [
    { art: 'listing', h: 'Stránky nabídek', text: 'Nabídka má mít vlastní stránku, kterou Google dokáže najít a pochopit. Hlídám, aby se z ní po prodeji nestala chyba a aby si nabídky nekonkurovaly mezi sebou.' },
    { art: 'districts', h: 'Stránky čtvrtí a lokalit', text: 'Stránka čtvrti dává smysl, jen když má vlastní obsah. Šablonové texty se stejnou větou pro každou čtvrť nepomáhají, proto každá stránka popisuje to, co k dané lokalitě opravdu patří.' },
    { art: 'dupes', h: 'Indexace a duplicity', text: 'Filtry, řazení a stránkování umí vytvořit mnoho adres se stejným obsahem. Hlídám, které z nich má Google vidět a které ne.' },
    { art: 'local', h: 'Lokální přítomnost', text: 'Pro kancelář s adresou v Praze je důležitý profil na Google Maps a na Mapy.com. Údaje v nich mají odpovídat webu.' },
    { art: 'geo', h: 'GEO/AEO: součást každé služby', text: 'GEO/AEO připravuje obsah tak, aby mu AI nástroje rozuměly a mohly ho citovat.' },
  ],
  quote: 'U realitní kanceláře rozhoduje nejen cena nabídky, ale i to, jestli ji zájemce na webu najde dřív než na portálu.',

  areas: {
    title: 'Jaké oblasti u webů realitních kanceláří kontroluji jako první?',
    answer: 'Tabulka ukazuje oblasti, které u webů realitních kanceláří kontroluji jako první. Nejde o seznam chyb, které má každý web, ale o pořadí kontroly. U každé oblasti uvádím, jak ji poznáte a co zkontrolovat nejdřív. Konkrétní nález závisí na vašem webu a systému.',
    head: ['Oblast', 'Jak ji poznám', 'Co zkontrolovat první'],
    rows: [
      ['Prodané a neaktuální nabídky', 'Stránka nabídky zůstává na webu nebo vede na chybu, i když už nabídka neplatí.', 'Co web zobrazí na adrese prodané nabídky a zda je tato adresa v mapě webu.'],
      ['Filtry a řazení', 'Stejný seznam nabídek je dostupný na mnoha adresách s různými parametry.', 'Zda se adresy z filtrů a řazení indexují a zda mají správnou kanonickou adresu.'],
      ['Obsah z portálů', 'Popisy nabídek se shodují s popisy na jiných webech.', 'Zda je text nabídky na webu vlastní, nebo přebraný.'],
      ['Stránky čtvrtí', 'Stránky čtvrtí se liší jen názvem čtvrti.', 'Zda má každá stránka vlastní obsah a zda se na ni dá z webu dostat.'],
      ['Indexace a mapa webu', 'Stránky, které mají přivádět poptávky, nejsou ve vyhledávání vidět.', 'Zda jsou důležité stránky v mapě webu a zda nejsou zablokované.'],
      ['Profily na mapách', 'Údaje na Google Maps nebo Mapy.com se liší od údajů na webu.', 'Zda se shoduje název, adresa, telefon a odkaz na web.'],
    ],
    observationsTitle: 'Moje pozorování',
    checkedLabel: 'K datu',
    observations: NICHE_REALTY_OBSERVATIONS ? NICHE_REALTY_OBSERVATIONS.observations : null,
    checked: NICHE_REALTY_OBSERVATIONS ? NICHE_REALTY_OBSERVATIONS.checked : '',
    note: 'Tabulka popisuje oblasti kontroly, ne zjištění o konkrétních webech.',
  },

  // The explanatory "how local presence works" block was removed on 25.10.2026 (niche landing pages are commercial: as little informational intent as possible).
  videoTitle: 'Co jsem viděl na webech realitních kanceláří?',
  videoRecordedLabel: 'Natočeno',
  videoChaptersTitle: 'Kapitoly',
  videoObsTitle: 'Co bylo na webech vidět',
  videoTranscriptTitle: 'Přepis videa',
  videoPlay: 'Přehrát video',
  videoOpen: 'Otevřít video na YouTube',

  // Example of the author's review (the case /pripadove-studie/rozbor-webu-realitni-kancelare-praha/): the same slides as on the case page, client data hidden (brief of 06.11.2026).
  auditExample: {
    title: 'Jak vypadá můj rozbor webu realitní kanceláře?',
    answer: 'Takto vypadá rozbor s plánem na 12 měsíců: současný stav, upřímné zhodnocení konkurence a realistické směry růstu. Ukázky jsou z prezentace pro malou realitní kancelář v Praze z října 2026, údaje klienta jsou skryté. Je to příklad postupu, ne výsledek: co se po rozboru udělalo, zde neuvádím.',
    // 03.12.2026: the block "Jaké mám zkušenosti s weby nemovitostí?" is merged in here (one sentence, caveats kept) and the block closes with the audit / consultation line
    paragraphs: ['Co jsem viděl na webu a které tři směry jsem navrhl, popisuje samostatný rozbor.', 'V říjnu 2026 jsem pro konkrétní web z oboru nemovitostí zpracoval SEO audit a také strategii propagace na 12 měsíců. Audit zahrnoval současný technický stav webu, srovnání s konkurencí a plán na 12 měsíců. Je to čerstvá práce, která není dokončená, a název klienta nezveřejňuji.'],
    link: { page: 'caseRazbor' as const, text: 'Co jsem navrhl pro web malé realitní kanceláře v Praze?' },
    slides: CASE_RAZBOR_CS.slides,
    caption: CASE_RAZBOR_CS.slidesCaption,
    closing: 'Bezplatný audit se týká technických chyb. Rozbor s plánem na 12 měsíců dostanete na konzultaci za 3 000 Kč.',
  },

  experience: null as null | typeof NICHE_REALTY_EXPERIENCE, // merged into the audit example block (03.12.2026); NICHE_REALTY_EXPERIENCE stays above as the source of the sentence

  coopTitle: 'Jak spolupracuji s realitními kancelářemi?',
  // capacity: the shared sentence, but the closing sentence is the status of the niche with its date (brief of 10.11.2026), as on the Brno page
  coopAnswer: NICHE_SHARED_CS.capacityAnswer.replace(/Údaj platí k \d+\. \d+\. \d+ a při změně ho aktualizuji\./, `Stav pro obor realitní služby uvádím vždy s datem, k ${STATUS_DATE}: volno.`),
  coopHowToName: 'Jak spolupráce probíhá',
  coopStepNames: ['Bezplatný audit', 'Rozhodnutí o formátu', 'Práce podle formátu'],
  coopSteps: [
    'Začneme bezplatným auditem technických chyb webu.',
    'Rozhodneme se pro formát spolupráce.',
    'Pracuji podle zvoleného formátu.',
  ],

  auditTitle: NICHE_SHARED_CS.audit.title,
  auditAnswer: 'Bezplatný audit zkontroluje technické chyby webu: indexaci, duplicitní obsah a další technické problémy. U realitních kanceláří se dívám zvlášť na indexaci nabídek a duplicity z filtrů. Neřeší klíčová slova ani konkurenci. Výsledek dostanete jako krátkou prezentaci do 24 hodin, bez hovoru a bez závazků.',
  auditNotLead: NICHE_SHARED_CS.audit.notLead,
  auditNot: NICHE_SHARED_CS.audit.not,
  auditCta: NICHE_SHARED_CS.audit.cta,

  priceTitle: 'Kolik to stojí?',
  priceAnswer: priceAnswerCs('realty'),
  fullSeoMonthly: NICHE_PRICE.realty.monthly,
  priceWhy: REALTY_PRICE_WHY, // 03.12.2026: explanation of the price + link to the price article (the author's brief)
  formatsTitle: NICHE_SHARED_CS.formats.title,
  formatsAnswer: NICHE_SHARED_CS.formats.answer,
  formats: NICHE_SHARED_CS.formats.table,
  formatsNote: NICHE_SHARED_CS.formats.note,

  hideReviews: true, // the reviews block is removed from this page (brief of 03.12.2026); /recenze/ and the footer links stay
  faqFirst: true, // order at the end of the page: price → FAQ → other articles → final block
  reviewsTitle: NICHE_SHARED_CS.reviews.title,
  reviewsAnswer: NICHE_SHARED_CS.reviews.answer,
  reviewsLink: NICHE_SHARED_CS.reviews.link,

  articles: { title: 'Další články', lead: 'Praktické články pro majitele realitních kanceláří.', more: 'Číst článek', keys: ['postRealtySmall', 'postKolikStojiRealty', 'postRealtyNoLeads', 'postRealtyPortals'] as const, all: { text: 'Všechny články pro realitní kanceláře', href: '/blog/#realty' } },

  faqTitle: 'Často kladené otázky',
  faq: [
    priceFaqCs('realty', 'realitní kancelář'),
    { q: 'Proč realitní kancelář potřebuje SEO, když má inzerci na portálech?', a: 'I když máte nabídky na portálech, vlastní web může přivádět poptávky, které nejdou přes portál. Portály jsou jedním z kanálů, SEO budujete na vlastním webu a výsledky zůstávají. Podíl poptávek z portálů a z webu si ověřte u sebe, obecné číslo neuvádím.' },
    { q: 'Jak dlouho trvá SEO pro realitní kancelář?', a: 'Čas ani výsledek nelze zaručit, protože záleží na stavu webu, na konkurenci a na rozsahu úprav. Nejdřív proběhne bezplatný technický audit, který ukáže chyby indexace a duplicitní stránky. Podle něj se dohodne postup. Žádný termín slíbit nemohu, proto ho neuvádím.' },
    { q: 'Mám dávat nabídky na vlastní web, když je mám na portálech?', a: 'Záleží na stavu webu a na tom, jak nabídky zobrazujete. Nabídky na vlastním webu mohou přivádět poptávky, ale je nutné hlídat technickou stránku: indexaci, zastaralé nabídky a duplicity. Zda obsah z portálů opakovat, rozhodněte podle vlastní situace. Konkrétní doporučení vyžaduje prohlídku webu.' },
    { q: 'Jak se SEO liší od reklamy pro realitní kancelář?', a: 'Reklama a SEO jsou různé kanály: reklama se platí po dobu kampaně, SEO vyžaduje průběžnou práci na webu. Čas ani výsledek nelze zaručit u žádného z nich. Co se hodí, závisí na rozpočtu a na cílech. Nejdřív se vyplatí zjistit, odkud přicházejí zájemci dnes.' },
    { q: 'S kolika firmami z oboru pracujete současně?', a: `Nejvýše se třemi firmami z jednoho oboru. Je to omezení kapacity, ne příslib výlučnosti. Stav pro obor realitní služby uvádím vždy s datem, k ${STATUS_DATE}: volno. Počítám podle oboru, proto se číslo pro realitní kanceláře počítá zvlášť od ostatních oborů. Hranice platí pro každý obor zvlášť.` },
  ],

  endTitle: NICHE_SHARED_CS.end.title,
  endText: 'Bezplatný audit ukáže technické chyby webu realitní kanceláře: indexaci, duplicity z filtrů a další technické problémy. Krátkou prezentaci pošlu do 24 hodin, bez hovoru a bez závazků.',
  endCta: NICHE_SHARED_CS.end.cta,
  endContact: NICHE_SHARED_CS.end.contact,
  endConsulting: 'Domluvit konzultaci',
  otherCitiesLead: 'Další města:',
  otherCities: [...(NICHE_READY.nicheRealtyBrno ? [{ page: 'nicheRealtyBrno' as const, label: 'Brno' }] : [])],
  otherNiches: { lead: 'Další obory:', items: [{ page: 'nicheTranslation' as const, label: 'Překladatelské agentury v Praze' }] },
  // the other cities / industries are shown under the final block, in small print (brief of 03.12.2026)
  linksBelow: { lead: 'Jiné obory a města:', items: [...(NICHE_READY.nicheRealtyBrno ? [{ page: 'nicheRealtyBrno' as const, label: 'Brno' }] : []), { page: 'nicheTranslation' as const, label: 'Překladatelské agentury v Praze' }] },

  schema: {
    serviceName: 'SEO a GEO/AEO pro realitní kanceláře',
    areaServed: 'Praha',
    audience: 'realitní kanceláře',
  },
};

export const NICHE_REALTY_CS = walk(raw);

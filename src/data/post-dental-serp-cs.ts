// Czech content of the linkable-asset page /blog/stomatologie-v-praze-serp-audit/ (brief of 20.12.2026): the data audit of the first 30 organic results of Google.cz and Seznam.cz for "stomatologie v Praze"
// (collected 15.11.2026; the same sample as the observation /blog/slabe-seo-konkurence-zubni-ordinace/). A page an editor or a blogger can quote without further explanation: abstract, 7 quotable findings, method,
// 4 embedded charts (HTML/CSS bars + one SVG diagram, each with an alt text), disclosure, the call for editors at the end (mail from SITE.email).
// Numbers: 30 + 30 results, 56 URL on 46 domains, 8 common domains, catalogues 2 / 12, clinic sites 25 / 17, short answer 0 of 10 (3 partly): from the author's sample (same as the weak-SEO article, which must stay consistent);
// technical shares (H1 13 %, JSON-LD 64 %, FAQPage 5 %, canonical 17 %, description 14 %): given in the author's brief of 20.12.2026, NOT re-checked here. No site, clinic, catalogue or portal is named; nothing is evaluated.
import { walk } from '../lib/cs-typo';

export const POST_DENTAL_SERP_PUBLISHED = '2026-12-20';
export const POST_DENTAL_SERP_MODIFIED = '2026-12-20';

const raw = {
  lang: 'cs' as const,
  authorLabel: 'Autor',
  authorName: 'Arsenii Eranosian',
  updatedLabel: 'Aktualizováno',
  readLabel: 'Čtení',
  readUnit: 'min',
  cover: { src: '/images/blog/stomatologie-v-praze-serp-audit.webp', width: 1200, height: 630, alt: 'Ilustrace: překryv domén ve výsledcích Google.cz a Seznam.cz pro „stomatologie v Praze“, 8 společných ze 46' },

  // abstract (3-4 sentences, what the editor reads first)
  abstract: 'K 15. 11. 2026 jsem prošel po 30 výsledcích Google.cz a Seznam.cz pro dotaz „stomatologie v Praze“, dohromady 56 URL na 46 doménách. V obou vyhledávačích se objevilo jen 8 domén z 46 (17 %). Katalogy tvořily 40 % výsledků na Seznamu a 7 % na Googlu. Z webů ordinací, klinik a institucí mělo 64 % značení JSON-LD, ale jen 5 % značku FAQPage.',

  findingsTitle: 'Klíčová zjištění',
  findingsLead: 'Každý bod je samostatné tvrzení z jednoho vzorku, které lze citovat samo.',
  findings: [
    'V obou vyhledávačích se objevilo jen 8 domén ze 46 různých (17 %).',
    'Katalogy tvořily 12 z 30 výsledků na Seznamu (40 %) a 2 z 30 na Googlu (7 %).',
    'Weby ordinací a klinik byly 25 z 30 výsledků na Googlu (83 %) a 17 z 30 na Seznamu (57 %).',
    '13 % webů ordinací a klinik nemá na stránce značku H1.',
    '64 % webů ordinací, klinik a institucí má strukturovaná data JSON-LD, značku FAQPage jen 5 %.',
    '17 % webů nemá kanonickou adresu (canonical) a 14 % nemá meta description.',
    'Jasnou krátkou odpověď na stránce služby neměl žádný z 10 sledovaných výsledků, částečně ji mělo 3.',
  ],

  methodTitle: 'Metodika: jak data vznikla?',
  methodAnswer: 'Dotaz „stomatologie v Praze“ jsem zadal 15. 11. 2026 na notebooku s polohou Praha, bez přihlášení. Na Google.cz (rozhraní v ruštině) i na Seznam.cz jsem prošel prvních 30 organických výsledků, reklamy, mapy a přehledy AI jsem do počtu nezahrnul. Po odstranění opakujících se adres vzniklo 56 URL na 46 doménách.',
  methodItems: [
    { label: 'Datum a podmínky', text: '15. 11. 2026, jeden dotaz, jeden den, jedno zařízení (notebook, poloha Praha). Výsledky se mění podle osoby, polohy a času, takže někdo jiný může vidět jiné pořadí.' },
    { label: 'Vzorek', text: '56 URL na 46 doménách: prvních 30 organických výsledků Google.cz a prvních 30 výsledků Seznam.cz. Společných domén je 8.' },
    { label: 'Měřeno skriptem', text: 'Z kódu stránky: značka H1, strukturovaná data (JSON-LD), kanonická adresa, meta description. Značení přidané až skriptem v prohlížeči mohlo zůstat nepovšimnuto.' },
    { label: 'Posouzeno ručně', text: 'Původ výsledku (web ordinace, katalog, instituce), stránka s FAQ, blog a krátká odpověď na stránce služby. „Částečně“ se nepočítá jako „ano“.' },
    { label: 'Bez katalogů', text: 'Katalogy mají jinou stavbu stránek než weby ordinací, proto se ukazatele o stavbě webu (H1, JSON-LD, canonical, meta description) počítají z webů ordinací, klinik a institucí, bez katalogů. Podíl katalogů ve výsledcích uvádím zvlášť.' },
  ],
  methodMore: 'Podrobnější postup (rozbalit)',
  methodSteps: [
    'Zadání dotazu na Google.cz a Seznam.cz, uložení prvních 30 organických výsledků z každého vyhledávače.',
    'Zařazení každého výsledku: web ordinace nebo kliniky, katalog, instituce (například nemocnice nebo pojišťovna).',
    'Sloučení opakujících se adres a sečtení domén; porovnání domén mezi Googlem a Seznamem.',
    'Kontrola zdrojového kódu každé stránky: H1, JSON-LD, kanonická adresa, meta description, délka title a description.',
    'Ruční kontrola stránek ordinací: FAQ, blog a krátká odpověď na stránce služby.',
  ],

  chartsTitle: 'Grafy',
  chartsLead: 'Čtyři grafy ze stejného vzorku. Každý má textový popis a lze ho citovat s odkazem na tuto stránku.',
  charts: {
    catalogs: {
      title: 'Podíl katalogů ve 30 výsledcích',
      alt: 'Sloupcový graf: katalogy tvořily 7 % výsledků na Googlu (2 z 30) a 40 % na Seznamu (12 z 30).',
      rows: [{ label: 'Google.cz', value: 7, note: '2 z 30' }, { label: 'Seznam.cz', value: 40, note: '12 z 30' }],
      caption: 'Podíl katalogů mezi 30 výsledky pro „stomatologie v Praze“, 15. 11. 2026.',
    },
    schema: {
      title: 'Strukturovaná data na webech',
      alt: 'Sloupcový graf: JSON-LD má 64 % webů ordinací, klinik a institucí, značku FAQPage 5 %, JSON-LD nemá 36 %.',
      rows: [{ label: 'Má JSON-LD', value: 64 }, { label: 'Má značku FAQPage', value: 5 }, { label: 'Nemá JSON-LD', value: 36 }],
      caption: 'Podíl webů ordinací, klinik a institucí (bez katalogů) podle strukturovaných dat. Značka FAQPage je jedním z typů strukturovaných dat.',
    },
    missing: {
      title: 'Co na stránkách chybělo',
      alt: 'Sloupcový graf: bez H1 je 13 % webů, bez kanonické adresy 17 %, bez meta description 14 %.',
      rows: [{ label: 'Bez značky H1', value: 13 }, { label: 'Bez canonical', value: 17 }, { label: 'Bez meta description', value: 14 }],
      caption: 'Podíl webů, na kterých daný prvek chybí (weby ordinací, klinik a institucí, bez katalogů).',
    },
    overlap: {
      title: 'Překryv domén Google.cz a Seznam.cz',
      alt: 'Diagram dvou překrývajících se kruhů: Google.cz a Seznam.cz, 8 domén je v obou, dohromady 46 různých domén, 38 domén je jen v jednom z nich.',
      left: 'jen Google.cz',
      right: 'jen Seznam.cz',
      both: '8 v obou',
      caption: '46 různých domén dohromady; 8 (17 %) se objevilo v obou vyhledávačích, zbylých 38 jen v jednom z nich.',
    },
    unit: '%',
  },

  limitsTitle: 'Co studie neříká',
  limitsAnswer: 'Studie je popisná. Nevysvětluje, proč jsou weby v těchto výsledcích vpředu, a nehodnotí kvalitu jednotlivých webů. Je to vzorek z jednoho dotazu a jednoho dne, ne průzkum trhu, a podíly platí jen pro něj. Výsledek ani pozici z něj nevyvozuji ani nezaručuji.',
  disclosure: 'Autor studie nabízí SEO služby pro zubní ordinace. Studie je popisná a nehodnotí kvalitu jednotlivých webů.',

  citeTitle: 'Jak data citovat?',
  citeAnswer: 'Data z této studie můžete citovat s odkazem na tuto stránku. Pro komentář nebo doplňující data kontaktujte autora na',
  citeEnd: '.',
  citeFormatLabel: 'Návrh citace:',
  citeFormat: 'Eranosian, A. Stomatologie v Praze: datový audit výsledků vyhledávání, listopad 2026. seo-eranosian.com, 2026.',
  sameSampleLead: 'Stejný vzorek rozebírám jako pozorování v článku',
  sameSampleEnd: '.',

  moreTitle: 'Další články',
  moreMore: 'Číst článek',
  mistake: { before: 'Našli jste chybu?', link: 'Napište mi.' },
};

export const POST_DENTAL_SERP_CS = walk(raw);

// Czech content of the niche landing page /seo-pro-realitni-kancelare-brno/ (brief of 31.10.2026). Built ONLY when NICHE_READY.nicheRealtyBrno is true (routes.ts).
// Change of 31.10.2026: the block about the city districts (H2-3) is NOT on the landing page; it moves to a separate article about the Brno city districts, which goes into "Další články" once published
// (add its key to the list in views/NicheRealtyBrnoCsPage.astro and to check-niche-realty-brno-cs.mjs). The data of the 29 districts below is kept for that article; the landing page does not render it. Own structure from the brief; the text of the Prague page is not reused. Decisions applied from the author's standing rules: no "no results in the niche"
// statements (29.10.2026), no guarantees, no portal / competitor / client names, no address in Brno, "agentura" never about the author, GEO/AEO always together. hreflang: self only (cs).
import { walk } from '../lib/cs-typo';
import { CASE_RAZBOR_CS } from './case-razbor-cs';
import SUMMARIES from './niche-summaries.json';
import { priceAnswerCs, priceFaqCs } from './niche-prices';
import { WEAK_COMP_CS } from './niche-shared';

export const NICHE_REALTY_BRNO_PUBLISHED = '2026-10-31';
// Capacity status of the niche (the same status as on the Prague page; update on both pages together, the date on the day of publication [?]6).
export const NICHE_REALTY_BRNO_STATUS_DATE = '3. 12. 2026'; // status of the niche confirmed by the author for 03.12.2026: volno (the same date and wording as on the Praha page)

// The list of the Brno city districts (29), for the future article. Source given by the author on 31.10.2026: the Czech Wikipedia list (names 1–15) completed with the other 14 names read from the map of the city districts the author sent (names match the map); replace the source by brno.cz / Statut města Brna when it is reachable. Shape: { count, source: { label, url }, names: [...] }.
export const NICHE_REALTY_BRNO_DISTRICTS: null | { count: number; lead: string; source: { label: string; url: string }; names: { name: string; url: string }[] } = {
  count: 29,
  lead: 'Městské části Brna, celkem 29, podle seznamu:',
  source: { label: 'Seznam městských částí Brna (Wikipedie)', url: 'https://cs.wikipedia.org/wiki/Seznam_m%C4%9Bstsk%C3%BDch_%C4%8D%C3%A1st%C3%AD_Brna' },
  names: [
    { name: 'Brno-Bohunice', url: 'https://cs.wikipedia.org/wiki/Brno-Bohunice' },
    { name: 'Brno-Bosonohy', url: 'https://cs.wikipedia.org/wiki/Brno-Bosonohy' },
    { name: 'Brno-Bystrc', url: 'https://cs.wikipedia.org/wiki/Brno-Bystrc' },
    { name: 'Brno-Černovice', url: 'https://cs.wikipedia.org/wiki/Brno-%C4%8Cernovice' },
    { name: 'Brno-Chrlice', url: 'https://cs.wikipedia.org/wiki/Brno-Chrlice' },
    { name: 'Brno-Ivanovice', url: 'https://cs.wikipedia.org/wiki/Brno-Ivanovice' },
    { name: 'Brno-Jehnice', url: 'https://cs.wikipedia.org/wiki/Brno-Jehnice' },
    { name: 'Brno-jih', url: 'https://cs.wikipedia.org/wiki/Brno-jih' },
    { name: 'Brno-Jundrov', url: 'https://cs.wikipedia.org/wiki/Brno-Jundrov' },
    { name: 'Brno-Kníničky', url: 'https://cs.wikipedia.org/wiki/Brno-Kn%C3%ADni%C4%8Dky' },
    { name: 'Brno-Kohoutovice', url: 'https://cs.wikipedia.org/wiki/Brno-Kohoutovice' },
    { name: 'Brno-Komín', url: 'https://cs.wikipedia.org/wiki/Brno-Kom%C3%ADn' },
    { name: 'Brno-Královo Pole', url: 'https://cs.wikipedia.org/wiki/Brno-Kr%C3%A1lovo_Pole' },
    { name: 'Brno-Líšeň', url: 'https://cs.wikipedia.org/wiki/Brno-L%C3%AD%C5%A1e%C5%88' },
    { name: 'Brno-Maloměřice a Obřany', url: 'https://cs.wikipedia.org/wiki/Brno-Malom%C4%9B%C5%99ice_a_Ob%C5%99any' },
    { name: 'Brno-Medlánky', url: 'https://cs.wikipedia.org/wiki/Brno-Medl%C3%A1nky' },
    { name: 'Brno-Nový Lískovec', url: 'https://cs.wikipedia.org/wiki/Brno-Nov%C3%BD_L%C3%ADskovec' },
    { name: 'Brno-Ořešín', url: 'https://cs.wikipedia.org/wiki/Brno-O%C5%99e%C5%A1%C3%ADn' },
    { name: 'Brno-Řečkovice a Mokrá Hora', url: 'https://cs.wikipedia.org/wiki/Brno-%C5%98e%C4%8Dkovice_a_Mokr%C3%A1_Hora' },
    { name: 'Brno-sever', url: 'https://cs.wikipedia.org/wiki/Brno-sever' },
    { name: 'Brno-Slatina', url: 'https://cs.wikipedia.org/wiki/Brno-Slatina' },
    { name: 'Brno-Starý Lískovec', url: 'https://cs.wikipedia.org/wiki/Brno-Star%C3%BD_L%C3%ADskovec' },
    { name: 'Brno-střed', url: 'https://cs.wikipedia.org/wiki/Brno-st%C5%99ed' },
    { name: 'Brno-Tuřany', url: 'https://cs.wikipedia.org/wiki/Brno-Tu%C5%99any' },
    { name: 'Brno-Útěchov', url: 'https://cs.wikipedia.org/wiki/Brno-%C3%9At%C4%9Bchov' },
    { name: 'Brno-Vinohrady', url: 'https://cs.wikipedia.org/wiki/Brno-Vinohrady' },
    { name: 'Brno-Žabovřesky', url: 'https://cs.wikipedia.org/wiki/Brno-%C5%BDabov%C5%99esky' },
    { name: 'Brno-Žebětín', url: 'https://cs.wikipedia.org/wiki/Brno-%C5%BDeb%C4%9Bt%C3%ADn' },
    { name: 'Brno-Židenice', url: 'https://cs.wikipedia.org/wiki/Brno-%C5%BDidenice' },
  ],
};

const raw = {
  lang: 'cs' as const,
  published: NICHE_REALTY_BRNO_PUBLISHED,
  // Reviewer of the content (the author's statement of 05.11.2026): a real-estate broker consulted the page and checked its factual correctness.
  reviewer: { before: 'Obsah konzultovala a věcně zkontrolovala', name: 'Katariina Kofanova', after: ', realitní makléřka.', jobTitle: 'Realitní makléřka', href: 'https://katariinaestates.cz/' },
  authorLabel: 'Autor',
  authorName: 'Arsenii Eranosian',
  updatedLabel: 'Aktualizováno',

  proof: 'U překladatelské agentury: poptávky z formulářů +65–70 % měsíc po měsíci tři měsíce po sobě (březen–září 2026).',
  proofLink: 'případová studie',
  lead: SUMMARIES['/seo-pro-realitni-kancelare-brno/'],
  heroAudit: 'Chci bezplatný audit',
  heroConsulting: 'Domluvit konzultaci',

  seenTitle: 'Co jsem viděl v Brně?',
  // Replaced on 07.11.2026 (brief of 07.11.2026, part 2): the new dated observation; the statement about the map block was not measured again, so it stays as a separate paragraph with its old date and query.
  seenAnswer: 'K 7. 11. 2026 jsem na dotaz „realitní kancelář v Brně“ prohlédl 11 webů realitních kanceláří. Žádný z nich neměl FAQ, čtyři neměly blog a na stránkách služeb jsem u žádného nenašel jasnou krátkou odpověď na otázku klienta. Je to můj pozorovací vzorek, ne průzkum trhu.',
  weakComp: WEAK_COMP_CS, // brief of 10.11.2026: the same sentence and Google source as on the Praha page
  seenMap: 'K 29. 10. 2026 jsem na dotaz „realitní kancelář Brno“ viděl, že Google ukazoval blok s mapou.',

  doTitle: 'Co pro realitní kancelář v Brně konkrétně dělám?',
  doAnswer: 'Řeším, aby byl web realitní kanceláře srozumitelný pro vyhledávače i AI: samostatné stránky nabídek a lokalit, správnou indexaci a odstranění duplicit, například u filtrů a prodaných nabídek, jasně popsané služby a odpovědi na časté otázky. Mapy a místní profily řeším samostatnou službou.',
  doMaps: 'Mapy a místní profily:',
  doMapsLink: 'SEO pro Mapy',

  // 03.12.2026 (commercial edit): "Jaké mám zkušenosti s weby nemovitostí?" is merged into this block; the caveats (example from Prague, not a result for Brno; client data hidden) stay
  exTitle: 'Jak vypadá můj rozbor webu realitní kanceláře?',
  exAnswer: 'V říjnu 2026 jsem zpracoval SEO audit a strategii na 12 měsíců pro web z oboru nemovitostí. Rozbor s plánem na 12 měsíců vypadá takto: současný stav, upřímné zhodnocení konkurence a realistické směry růstu.',
  exMore: 'Z Prahy mohu ukázat rozbor webu malé realitní kanceláře jako příklad postupu, ne jako výsledek pro Brno. Ukázky jsou z prezentace pro malou realitní kancelář z Prahy z října 2026, údaje klienta jsou skryté. Případová studie z Prahy je uvedena s touto poznámkou.',
  expLink: 'Rozbor webu malé realitní kanceláře (příklad z Prahy)',
  exSlides: CASE_RAZBOR_CS.slides,
  exCaption: CASE_RAZBOR_CS.slidesCaption,
  exClosing: 'Bezplatný audit se týká technických chyb. Rozbor s plánem na 12 měsíců dostanete na konzultaci za 3 000 Kč.',

  coopTitle: 'Jak spolupracuji s realitními kancelářemi a kolik to stojí?',
  coopAnswer: priceAnswerCs('realty'),

  auditTitle: 'Co zahrnuje bezplatný audit?',
  auditAnswer: 'Audit se týká pouze technických chyb webu: indexace, duplicit a dalších technických věcí. Prezentaci vám pošlu do 24 hodin, bez hovoru a bez závazku. V auditu nejsou klíčová slova, konkurence, mapy, viditelnost v AI, rychlost ani mobilní verze. Ty patří do placené spolupráce, o které rozhodujete až po auditu.',

  fitTitle: 'Pro koho SEO dává smysl a pro koho ne?',
  fitAnswer: 'SEO dává smysl realitní kanceláři, která má jasně popsané služby, chce poptávky z vlastního webu a je ochotná web průběžně doplňovat. Hodí se i kanceláři, která už má nabídky na portálech a chce k nim přidat poptávky z vlastního webu a z odpovědí AI.',

  faqTitle: 'Časté otázky',
  faq: [
    priceFaqCs('realty', 'realitní kancelář'),
    { q: 'Musíte mít kancelář v Brně?', a: 'Ne. V Brně adresu nemám, pracuji z Prahy. Spolupráce probíhá na dálku a konzultaci lze vést videohovorem, nebo osobně v Praze. Nic o místní přítomnosti v Brně na svém webu netvrdím. Pro SEO webu realitní kanceláře v Brně to není překážka, protože web se upravuje na dálku.' },
    { q: 'Co zahrnuje bezplatný audit?', a: 'Bezplatný audit se týká jen technických chyb webu: indexace, duplicit a dalších technických věcí. Prezentaci pošlu do 24 hodin, bez hovoru a bez závazku. Klíčová slova, konkurenci, mapy, viditelnost v AI, rychlost ani mobilní verzi audit neobsahuje. Ty jsou součástí placené spolupráce, na kterou po auditu nemusíte přistoupit.' },
    { q: 'S kolika firmami pracujete současně?', a: `Pracuji současně nejvýše se třemi firmami z jednoho oboru, aby na každou zbýval čas. Stav pro obor realitní služby uvádím vždy s datem, k ${NICHE_REALTY_BRNO_STATUS_DATE}: volno. Až se stav změní, upravím ho na stránce pro Prahu i pro Brno zároveň, aby oba údaje odpovídaly.` },
  ],

  articlesTitle: 'Další články',
  articlesMore: 'Číst článek',
  articlesAll: { text: 'Všechny články pro realitní kanceláře', href: '/blog/#realty' },

  endTitle: 'Chcete vědět, jaké technické chyby má váš web?',
  endText: 'Bezplatný audit se týká jen technických chyb. Prezentaci pošlu do 24 hodin, bez hovoru a bez závazku.',
  endCta: 'Chci bezplatný audit',
  endConsulting: 'Domluvit konzultaci',

  schema: {
    serviceName: 'SEO a GEO/AEO pro realitní kanceláře v Brně',
    serviceType: 'SEO a GEO/AEO pro realitní kanceláře',
    areaServed: 'Brno',
    audience: 'realitní kanceláře',
  },
};

export const NICHE_REALTY_BRNO_CS = walk(raw);

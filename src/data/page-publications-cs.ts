// Page "Odborné publikace" (cs only, brief of 22.12.2026): four cards with links to the author's articles on external sites. Newest first.
// Dates are taken from the page meta data of the articles ([?1] of the brief); the author corrects them if the real ones differ.
export const PUBLICATIONS_PUBLISHED = '2026-12-22';
export const PUBLICATIONS_MODIFIED = '2026-12-26';

export interface Publication {
  site: string; // the publisher's domain, shown as the small line above the title
  dateIso: string;
  dateText: string; // as shown (cs)
  title: string;
  desc: string;
  url: string;
  image: string;
  imageAlt: string;
  lang?: 'ru'; // a badge "v ruštině" is shown when the article is not in Czech
}

export const PAGE_PUBLICATIONS_CS = {
  lang: 'cs' as const,
  lead: 'Publikuji odborné články a výzkumy na externích webech. Níže najdete přehled mých dosavadních publikací o SEO, GEO/AEO a lokalizaci.',
  listTitle: 'Články a výzkumy',
  badgeRu: 'v ruštině',
  items: [
    {
      site: 'ceskyexpert.cz', dateIso: '2026-12-26', dateText: '26. 12. 2026',
      title: 'GEO optimalizace: jak být vidět v AI vyhledávačích',
      desc: 'Jak dostat web do odpovědí ChatGPT, Gemini, Perplexity a Seznam AI: sedm kroků a nastavení robots.txt.',
      url: 'https://ceskyexpert.cz/marketing-a-seo/geo-optimalizace/',
      image: '/images/pub-ceskyexpert.webp', imageAlt: 'Karta článku „GEO optimalizace: jak být vidět v AI vyhledávačích“ na webu ceskyexpert.cz, rubrika Marketing a SEO'
    },
    {
      site: 'media24.cz', dateIso: '2026-12-22', dateText: '22. 12. 2026',
      title: 'Stomatologie v Praze: Google a Seznam ukazují z velké části jiné weby',
      desc: 'Výzkum prvních 30 organických výsledků pro dotaz „stomatologie v Praze“. Google a Seznam sdílejí jen 8 z 46 domén – klinikám nestačí sledovat jen jeden vyhledávač.',
      url: 'https://media24.cz/article/stomatologie-v-praze-google-a-seznam-ukazuji-z-velke-casti-jine-weby',
      image: '/images/pub-media24.webp', imageAlt: 'Graf: katalogy tvoří 40 % výsledků na Seznamu a 7 % na Googlu'
    },
    {
      site: 'freshmedia.site', dateIso: '2026-12-05', dateText: '5. 12. 2026',
      title: 'SEO и GEO/AEO: что остаётся прежним, а что меняется',
      desc: 'Článek vysvětluje, čím se GEO/AEO liší od SEO a proč je to pro firmy v zásadě stejná práce. Publikace v ruštině.',
      url: 'https://freshmedia.site/blog/seo-vs-geo',
      image: '/images/pub-freshmedia.webp', imageAlt: 'Nadpis článku „SEO и GEO/AEO: что остаётся прежним, а что меняется“ na webu freshmedia.site', lang: 'ru'
    },
    {
      site: 'kbpreklady.com', dateIso: '2026-07-30', dateText: '30. 7. 2026',
      title: 'Lokalizace webu pro zahraniční trh: víc než jen překlad',
      desc: 'Lokalizace webu znamená víc než překlad: adaptace obsahu, SEO prvků, hreflang, formátů dat a měny.',
      url: 'https://kbpreklady.com/informacni-clanky/lokalizace-webu-ne-jen-preklad',
      image: '/images/pub-kbpreklady.webp', imageAlt: 'Schéma: překlad je jen text, lokalizace zahrnuje obsah, SEO a techniku'
    }
  ] as Publication[]
};

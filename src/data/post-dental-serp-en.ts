// English ADAPTATION (not a word-for-word translation) of the Czech article /blog/slabe-seo-konkurence-zubni-ordinace/ (brief of 21.12.2026, based on report-en-slabe-seo.md): the author's data audit of the first 30 organic
// results of Google.cz and Seznam.cz for the Czech query "stomatologie v Praze" (15.11.2026). EN-only, no hreflang pair (like the four earlier English adaptations). Facts and numbers are the Czech article's and are not changed here.
// Rules: no site, clinic or catalogue names, no market share of Seznam, no quality judgements, no prices, no medical statements (text about treatment is approved by the clinic's doctor), no guarantee / "best" / "recommend" wording
// in the author's text. NOT used on purpose: "56 URLs" ([?2] of the brief: not confirmed by the author). Percentages 13 / 64 / 5 / 17 / 14 % are the author's figures from the brief of 20.12.2026 with an UNCONFIRMED base ([?1]); they are kept as in Czech.
// Published / Updated are PLACEHOLDERS (21.12.2026): the author sets the dates by hand. The Google sources were checked on 21 December 2026 (the pages show no update date in the text that was read).
export const POST_DENTAL_SERP_EN_PUBLISHED = '2026-12-21';
export const POST_DENTAL_SERP_EN_MODIFIED = '2026-12-21';
export const POST_DENTAL_SERP_EN_CHECKED = '21 December 2026';

export const POST_DENTAL_SERP_EN = {
  lang: 'en' as const,
  authorLabel: 'Author',
  authorName: 'Arsenii Eranosian',
  updatedLabel: 'Updated',
  readLabel: 'Reading time',
  readUnit: 'min',
  // the Czech cover is reused as it is (its caption line is in Czech: reported to the author)
  cover: { src: '/images/blog/slabe-seo-konkurence-zubni-ordinace.webp', width: 1200, height: 630, alt: 'Search results audit for dental clinics in Prague' },
  ogImage: '/images/blog/og-slabe-seo-konkurence-zubni-ordinace.png',

  collected: 'Data collected on 15 November 2026.',
  lead: 'On 15 November 2026 I went through the first 30 organic results for the Czech query “stomatologie v Praze” on Google.cz and Seznam.cz and counted what dental clinic websites contain. Only 8 of 46 distinct domains appeared in both engines. This is a descriptive sample, not market research.',
  queryNote: 'The query is Czech: “stomatologie v Praze” means “dentistry in Prague”. Results for an English query would differ.',

  findingsTitle: 'What are the main findings?',
  findingsAnswer: 'Seven findings stand out. The two engines show largely different sites, catalogs fill far more of Seznam than of Google, and many clinic websites lack basic page elements. These are counts from one query on one day, not an explanation of rankings.',
  findings: [
    'Only 8 of 46 distinct domains (17%) appeared in both engines.',
    'Catalogs made up 12 of 30 Seznam results (40%) and 2 of 30 Google results (7%).',
    'Clinic and clinic-group websites made up 25 of 30 Google results (83%) and 17 of 30 Seznam results (57%).',
    '13% of clinic and institution websites had no H1.',
    '64% of clinic, clinic-group and institution websites had JSON-LD structured data; only 5% had FAQPage markup.',
    '17% had no canonical URL and 14% had no meta description.',
    'None of the 10 measurable service pages had a clear short answer at the top; 3 had a partial one.',
  ],

  methodTitle: 'How did I research the query?',
  methodAnswer: 'I ran one Czech query on Google.cz and Seznam.cz on 15 November 2026 and took the first 30 organic results from each. I checked clinic, clinic-group and institution websites in page source and by hand. Catalogs were counted but left out of site-structure checks.',
  methodItems: [
    { label: 'Query', text: 'stomatologie v Praze (Czech for “dentistry in Prague”)' },
    { label: 'Date and device', text: '15 November 2026, laptop, Prague location, Google.cz with a Russian-language interface (interface language may affect results), plus Seznam.cz' },
    { label: 'Sample', text: 'Top 30 organic results per engine; 46 distinct domains, 8 in both' },
    { label: 'Checks', text: 'H1, JSON-LD, canonical and meta description were read from page source (catalogs excluded). FAQ page, blog and short answer were checked by hand.' },
  ],
  methodMore: 'Detailed steps (expand)',
  methodSteps: [
    'Enter the query on Google.cz and Seznam.cz and save the first 30 organic results from each engine.',
    'Classify each result: clinic or clinic-group website, catalog, or institution (for example a hospital or an insurer).',
    'Merge repeated addresses, count the domains and compare the domains between Google and Seznam.',
    'Read the source code of each page: H1, JSON-LD, canonical URL, meta description.',
    'Check the clinic pages by hand: FAQ, blog and a short answer on the service page.',
  ],

  aroundTitle: 'What appeared around the organic results?',
  aroundAnswer: 'On Google.cz, an AI overview and ads appeared above the organic results, and a map block after the first organic result. On Seznam.cz, a Czech search engine and web portal, ads and Mapy.com (Seznam’s map service) appeared above the results, and a Seznam AI overview between results 2 and 3. Results can differ by person, place and time.',

  originTitle: 'Where did the 30 results on Google and Seznam come from?',
  originAnswer: 'Of the 30 Google results, 25 were clinic or clinic-group websites (24 distinct sites, one appeared twice), 2 were catalogs and 3 were institutions such as hospitals or insurers. Of the 30 Seznam results, 17 were clinic websites, 12 were catalogs and 1 was an institution.',
  originNote: 'I do not name the websites.',

  findTitle: 'What did I find on dental clinic websites?',
  findAnswer: 'Of the clinic websites, 7 of 24 on Google and 3 of 17 on Seznam had an FAQ page, 12 of 24 and 8 of 17 had a blog, and 17 of 24 and 11 of 17 had structured data. None of the 10 measurable service pages had a clear short answer at the top; 3 had a partial one.',
  tableHead: ['Indicator', 'Google (24 sites)', 'Seznam (17 sites)'],
  tableRows: [
    ['FAQ page: yes / partial', '7 / 1', '3 / 0'],
    ['Blog: yes / partial', '12 / 3', '8 / 1'],
    ['Structured data: yes', '17', '11'],
    ['FAQPage markup', '2', '1'],
    ['Short answer on a service page (measurable: 4 / 6): yes / partial / no', '0 / 2 / 2', '0 / 1 / 5'],
  ],
  tableNote: 'A blog is a section reached from the menu or footer. An FAQ page is a general questions-and-answers page. A short answer is 2–3 sentences at the top of a service page; “partial” is not counted as “yes”. Markup is counted from page source, so markup added by script may be missed.',
  methodLine: 'Method and limits: one query, one day, one device (laptop, Prague); results differ between people, places and times.',
  stack: {
    title: 'Composition of the 30 results',
    caption: 'Composition of the 30 results for “stomatologie v Praze”, 15 November 2026: clinic websites, catalogs, institutions (Google.cz and Seznam.cz).',
    legend: ['Clinic websites', 'Catalogs', 'Institutions'],
    rows: [{ label: 'Google.cz', values: [25, 2, 3] }, { label: 'Seznam.cz', values: [17, 12, 1] }],
    text: 'Google.cz: 25 clinic websites, 2 catalogs, 3 institutions. Seznam.cz: 17 clinic websites, 12 catalogs, 1 institution.',
  },
  quote: 'None of the 10 measurable service pages had a clear short answer at the top. This is an observation from one query, not an explanation of rankings.',

  chartsTitle: 'What do the charts show?',
  chartsAnswer: 'Four charts from the same sample, each with a text description. Besides the composition chart above, they show the catalog share, structured data, missing page elements and the overlap of domains between the two engines. Every chart has a text description for readers who cannot see it.',
  charts: {
    catalogs: {
      title: 'Catalog share of the 30 results',
      alt: 'Bar chart: catalogs made up 7% of the Google.cz results (2 of 30) and 40% of the Seznam.cz results (12 of 30).',
      rows: [{ label: 'Google.cz', value: 7, note: '2 of 30' }, { label: 'Seznam.cz', value: 40, note: '12 of 30' }],
      caption: 'Catalog share among the 30 results for “stomatologie v Praze”, 15 November 2026.',
    },
    schema: {
      title: 'Structured data on websites',
      alt: 'Bar chart: 64% of clinic, clinic-group and institution websites have JSON-LD, 5% have FAQPage markup, 36% have no JSON-LD.',
      rows: [{ label: 'Has JSON-LD', value: 64 }, { label: 'Has FAQPage markup', value: 5 }, { label: 'No JSON-LD', value: 36 }],
      caption: 'Share of clinic, clinic-group and institution websites (catalogs excluded) by structured data. FAQPage is one type of structured data.',
    },
    missing: {
      title: 'What was missing on the pages',
      alt: 'Bar chart: 13% of websites had no H1, 17% had no canonical URL, 14% had no meta description.',
      rows: [{ label: 'No H1', value: 13 }, { label: 'No canonical', value: 17 }, { label: 'No meta description', value: 14 }],
      caption: 'Share of websites on which the element was missing (clinic, clinic-group and institution websites, catalogs excluded).',
    },
    overlap: {
      title: 'Domain overlap between Google.cz and Seznam.cz',
      alt: 'Diagram of two overlapping circles, Google.cz and Seznam.cz: 8 domains appeared in both, 46 distinct domains in total, 38 in only one engine.',
      leftEngine: 'Google.cz',
      rightEngine: 'Seznam.cz',
      left: 'only Google.cz',
      right: 'only Seznam.cz',
      both: 'both',
      bothNumber: '8',
      caption: '46 distinct domains in total; 8 (17%) appeared in both engines, the other 38 in only one of them.',
    },
    unit: '%',
  },

  notTitle: 'What does this observation not show?',
  notAnswer: 'This is one query, one day, one device and one location, so results differ between people, places and times. It describes what pages contain; it does not explain why a site ranks where it does and makes no ranking claim.',
  notList: [
    '“Partial” is not counted as “yes”.',
    'Markup counted from page source; markup added by script may have been missed.',
    'Catalogs are excluded from site-structure counts because their layouts differ.',
  ],
  notSource: { label: 'Source:', text: 'Google Search Central, “A guide to Google Search ranking systems”, checked 21 December 2026.', href: 'https://developers.google.com/search/docs/appearance/ranking-systems-guide' },

  checkTitle: 'How can you check your own website?',
  checkAnswer: 'These four steps come from what the sample lacked most often. They are suggestions, not a promise of results. Any text about treatment should be approved by the clinic’s doctor before it is published, so the first step is agreeing who reviews it.',
  checkSteps: [
    'Add a page with patients’ questions and short answers for each service.',
    'Open each service page with 2–3 sentences saying what the service is and who it is for.',
    'Use readable words in URLs instead of long numbers.',
    'Make sure structured data matches the text visible on the page.',
  ],
  checkSource: { label: 'Source:', text: 'Google Search Central, “URL structure best practices for Google Search”, checked 21 December 2026,', href: 'https://developers.google.com/search/docs/crawling-indexing/url-structure' },

  selfcheck: {
    title: 'Quick self-check for your clinic’s website',
    intro: 'Tick what is already true for your website. Nothing is stored or sent anywhere.',
    items: [
      { text: 'Every main page has one clear H1 heading.', hint: 'Give each main page one clear H1 heading. In my sample, 13% of clinic and institution websites had no H1.' },
      { text: 'Every page has a canonical URL.', hint: 'Add a canonical URL to each page. In my sample, 17% had none.' },
      { text: 'Every page has its own meta description.', hint: 'Write a separate meta description for each page. In my sample, 14% had none.' },
      { text: 'The site has JSON-LD structured data that matches the visible text.', hint: 'Use JSON-LD only where it matches the visible text. In my sample, 17 of 24 Google clinic sites and 11 of 17 Seznam clinic sites had it.' },
      { text: 'The site has a page with patients’ questions and answers.', hint: 'Add a page with patients’ questions and short answers. In my sample, 7 of 24 Google clinic sites and 3 of 17 Seznam clinic sites had one.' },
      { text: 'Each service page starts with 2–3 sentences on what the service is and who it is for.', hint: 'Open each service page with 2–3 sentences on what the service is and for whom; the clinic’s doctor approves treatment text. None of the 10 measurable service pages in my sample had a clear short answer at the top.' },
      { text: 'Service page URLs use readable words, not long numbers.', hint: 'Use readable words in service page URLs instead of long numbers.' },
    ],
    show: 'Show result',
    restart: 'Start again',
    all: 'All seven points are ticked. Re-check them after each major site update.',
    most: 'Most points are ticked. These are still open:',
    few: 'Several points are open:',
    disclaimer: 'A quick orientation, not an audit of your website.',
    noscript: 'Enable JavaScript to use the self-check, or go through the four steps above.',
  },

  faqTitle: 'Frequently asked questions',
  faq: [
    { q: 'Why are these sites ranked first?', a: 'I cannot tell from this observation. I do not know why individual sites rank first: Google says its systems use many signals. I only record what I found and did not find on the pages. I do not infer or promise a result or position from it.' },
    { q: 'Is a blog required for a dental clinic website?', a: 'Not required. In my sample, 12 of 24 Google clinic sites and 8 of 17 Seznam clinic sites had a blog, but that does not show whether a blog helps rankings, because I do not know why individual sites rank where they do. A blog is a content decision, not a requirement this sample could show.' },
    { q: 'Do Google and Seznam results differ?', a: 'In my sample, yes. Of 46 distinct domains, only 8 appeared in both results, and the others in only one of them. Catalogs made up 12 of 30 results on Seznam and 2 of 30 on Google. One query on one day cannot be generalized.' },
    { q: 'Does a clinic need special data for AI overviews?', a: 'Google states that its AI features in Search need no special optimization and no special structured data; standard SEO practice still applies. If a clinic adds structured data, it should match the text visible on the page, and it should not be added only for AI.' },
  ],
  faqSource: { label: 'Source:', text: 'Google Search Central, “Optimizing your website for generative AI features on Google Search”, checked 21 December 2026,', href: 'https://developers.google.com/search/docs/appearance/ai-features' },

  citeTitle: 'How can this data be cited?',
  citeText: 'You may cite this observation with a link to this page. Suggested citation: Eranosian, A., “Dentistry in Prague: search results on Google.cz and Seznam.cz, a data audit”, November 2026, seo-eranosian.com.',
  citeContact: 'For comments or additional data, contact the author at',

  disclosure: 'The author offers SEO services to dental practices. The study is descriptive and does not assess the quality of individual websites.',
  mistake: { before: 'Found a mistake?', link: 'Write to me.' },
  endTitle: 'Do you want your dental clinic’s website to be clear to both Google and AI?',
  endCta: 'Free audit',
  moreTitle: 'Further articles',
  moreLead: 'A related article on writing service pages (for accounting firms).',
  moreMore: 'Read the article',
};

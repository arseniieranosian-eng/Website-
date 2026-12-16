// English home page selector "Not sure where to start?": the same tree as picker-cs.ts. No prices on the English pages (brief of 21.10.2026), so the price line shows the format / duration only.
export const PICKER_EN = {
  title: 'Not sure where to start?',
  intro: 'Answer 2–3 questions and I will show the service that matches your situation.',
  noscript: 'To use the selector, enable scripts, or open the Services menu at the top of the page.',
  pathLabel: 'You need:',
  restart: 'Start again',
  disclaimer: 'The choice is only a guide. A free audit shows what your site really needs.',
  steps: {
    q1: { question: 'What do you need most right now?', options: [
      { v: 'a', text: 'To find out whether my website is in good shape', crumb: 'check the site', next: 'audit' },
      { v: 'b', text: 'Advice on how to approach SEO', crumb: 'advice', next: 'q2' },
      { v: 'c', text: 'To start SEO in a systematic way', crumb: 'start systematically', next: 'q3' },
      { v: 'd', text: 'To make my business visible on maps', crumb: 'maps', next: 'maps' },
    ] },
    q2: { question: 'What kind of help are you looking for?', options: [
      { v: 'a', text: 'A one-off consultation with a plan', crumb: 'one-off consultation', next: 'consulting' },
      { v: 'b', text: 'I want a specialist to take care of SEO', crumb: 'a specialist takes over', next: 'q3' },
    ] },
    q3: { question: 'How long do you want to work together?', options: [
      { v: 'a', text: 'I have 3 months to get started', crumb: '3 months to get started', next: 'start' },
      { v: 'b', text: 'Long term: I want steady growth', crumb: 'long term', next: 'fullSeo' },
    ] },
  },
  results: {
    audit: { title: 'Free audit', text: 'I check the technical state of your website and within 24 hours send a presentation of the errors I found.', price: 'Free', cta: 'Get my free audit' },
    consulting: { title: 'SEO consultation', text: 'Online or in person in Prague. We go through the state of the site, the priorities and a plan for 12 months.', price: 'One-off', cta: 'Book a consultation' },
    start: { title: '3-month start', text: 'Audit, fixes, keywords, optimisation of the key pages and map profiles, all within 3 months.', price: '3 months', cta: 'More about the 3-month start' },
    fullSeo: { title: 'Full SEO for a year', text: 'Complete SEO, GEO/AEO, content, link building and maps. Weekly reports and a written contract for 12 months.', price: '12 months', cta: 'More about Full SEO' },
    maps: { title: 'Local SEO: Maps', text: 'Google Business Profile, Mapy.com and Firmy.cz: setup, optimisation and work with reviews.', price: 'From 4 months', cta: 'More about Maps' },
  },
};

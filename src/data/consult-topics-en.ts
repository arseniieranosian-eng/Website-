// Topic selector of the en consultation page. The prices are those shown in this page's own price table (PRICES_CONSULTING), so the block always matches it.
import { fmtCzk, PRICES_CONSULTING as PRICES } from './consulting-shared';

const hour = fmtCzk(PRICES.questions);
const audit = fmtCzk(PRICES.audit);

export const TOPICS_EN = {
  title: 'Not sure what to discuss at the consultation?',
  intro: 'Choose the topics and I will show what to prepare and which consultation format fits.',
  noscript: 'To use the topic selector, enable scripts, or see the overview of services below.',
  groupLabel: 'Consultation topics',
  prepareTitle: 'What to prepare',
  restart: 'Start again',
  cta: 'I am interested in a consultation',
  disclaimer: 'A guide only: we will choose the exact format after I have seen your website.',
  topics: [
    { id: 'technical', label: 'Technical errors on the website', prepare: 'Have access to Google Search Console and GA4 ready.' },
    { id: 'content', label: 'Content and keywords', prepare: 'List 3–5 keywords you want to be found for.' },
    { id: 'redesign', label: 'Website redesign or migration', prepare: 'Describe the current state of the website and the planned changes.', redesign: true },
    { id: 'competition', label: 'Competitor analysis', prepare: 'List 3–5 direct competitors (URLs).' },
    { id: 'maps', label: 'Maps and local SEO', prepare: 'Check whether you have a Google Business Profile and a Firmy.cz profile.' },
    { id: 'international', label: 'International SEO and hreflang', prepare: 'Prepare a list of the language versions of your website and the target countries.' },
    { id: 'geo', label: 'GEO/AEO: visibility in AI answers', prepare: 'Say in which AI tools you want to be visible (ChatGPT, Gemini, Perplexity, etc.).' },
  ],
  formats: {
    hour: {
      lead: `For your topics a consultation for ${hour} is enough.`,
      title: `Consultation for ${hour}`,
      text: 'A one-hour consultation online or in Prague. At the end you receive a short written summary.',
      prefill: `Interested in: Answers to your questions (${hour}, 1 hour).`,
    },
    audit: {
      lead: `A consultation with an audit and a plan for ${audit} is recommended.`,
      title: `Consultation with an audit and a plan for ${audit}`,
      text: 'No time limit. A website audit and a 12-month action plan within 2 working days, then a joint call.',
      prefill: `Interested in: Consultation + website audit (${audit}, 12-month plan).`,
    },
  },
};

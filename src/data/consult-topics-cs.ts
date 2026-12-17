// Topic selector of /konzultace/ (cs), brief of 17.12.2026: the visitor ticks the topics, gets "what to prepare" and a suggested format.
// The prices are those of this page (PRICES_CONSULTING). Nothing is stored or sent. No prices of other services in the block.
import { fmtKc, PRICES_CONSULTING } from './consulting-shared';

const hour = fmtKc(PRICES_CONSULTING.questions);
const audit = fmtKc(PRICES_CONSULTING.audit);

export const TOPICS_CS = {
  title: 'Nevíte, co na konzultaci řešit?',
  intro: 'Vyberte témata a ukážeme, co si připravit a který formát konzultace se hodí.',
  noscript: 'Pro výběr témat vypněte blokování skriptů nebo se podívejte na přehled služeb níže.',
  groupLabel: 'Témata konzultace',
  prepareTitle: 'Co si připravit',
  restart: 'Začít znovu',
  cta: 'Mám zájem o konzultaci',
  disclaimer: 'Orientační doporučení — konkrétní formát zvolíme po seznámení s vaším webem.',
  // `redesign` marks the topic that always calls for the audit and plan
  topics: [
    { id: 'technical', label: 'Technické chyby webu', prepare: 'Připravte si přístupy do Google Search Console a GA4.' },
    { id: 'content', label: 'Obsah a klíčová slova', prepare: 'Vypište 3–5 klíčových slov, na která chcete být vidět.' },
    { id: 'redesign', label: 'Redesign nebo migrace webu', prepare: 'Popište aktuální stav webu a plánované změny.', redesign: true },
    { id: 'competition', label: 'Analýza konkurence', prepare: 'Vypište 3–5 přímých konkurentů (URL).' },
    { id: 'maps', label: 'Mapy a místní SEO', prepare: 'Zkontrolujte, zda máte Google Business Profil a profil na Firmy.cz.' },
    { id: 'international', label: 'Mezinárodní SEO a hreflang', prepare: 'Připravte si seznam jazykových verzí webu a cílových zemí.' },
    { id: 'geo', label: 'GEO/AEO — viditelnost v AI odpovědích', prepare: 'Popište, ve kterých AI nástrojích chcete být vidět (ChatGPT, Gemini, Perplexity aj.).' },
  ],
  formats: {
    hour: {
      lead: `Pro vaše témata stačí konzultace za ${hour}.`,
      title: `Konzultace za ${hour}`,
      text: 'Hodinová konzultace online nebo v Praze. Na konci dostanete krátké písemné shrnutí.',
      prefill: `Mám zájem o: Odpovím na vaše otázky (${hour}, 1 hodina).`,
    },
    audit: {
      lead: `Doporučuje se konzultace s auditem a plánem za ${audit}.`,
      title: `Konzultace s auditem a plánem za ${audit}`,
      text: 'Bez časového limitu. Audit webu a akční plán na 12 měsíců do 2 pracovních dnů, poté společný hovor.',
      prefill: `Mám zájem o: Konzultace + audit webu (${audit}, plán na 12 měsíců).`,
    },
  },
};

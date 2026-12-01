// HowTo node of the block "Jak si objednat ..." (brief of 01.12.2026): only on /start-3-mesice/, /full-seo/ and /lokalni-seo-mapy/ (cs).
// name = the visible H2, description = the first sentence of the intro, steps 1:1 with the visible numbered list.
// No totalTime, estimatedCost, supply, tool, image, video, offers, rating. Base.astro lets exactly these nodes (id ends with #jak-objednat) through; every other HowTo is still dropped there.
export const ORDER_ANCHOR = 'jak-objednat';
export type OrderBlock = {
  orderTitle: string;
  orderIntro: string;
  orderDescription: string;
  orderSteps: { name: string; text: string }[];
};

export function orderHowTo(url: string, C: OrderBlock) {
  const anchor = `${url}#${ORDER_ANCHOR}`;
  return {
    '@type': 'HowTo',
    '@id': anchor,
    name: C.orderTitle,
    description: C.orderDescription,
    isPartOf: { '@id': `${url}#webpage` },
    step: C.orderSteps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, url: anchor, text: s.text })),
  };
}

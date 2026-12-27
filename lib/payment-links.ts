/**
 * Payoneer payment link per dataset, keyed by product slug. Each link must be
 * made for that product's own price. A product without a link keeps the
 * "ask for the payment link" buttons.
 */
const CARD_PAYMENT_LINKS: Record<string, string> = {
  "owner-database": "",
  "buyer-leads": "",
  "miami-buyer-leads": "",
  "california-buyer-leads": "",
  "uk-buyer-leads": "",
};

const PAYONEER_URL = /^https:\/\/([a-z0-9-]+\.)*payoneer\.com\//i;

/** The product's card payment link, or null when it is missing or not an https Payoneer address. */
export function cardPaymentLink(slug: string): string | null {
  const link = CARD_PAYMENT_LINKS[slug];
  return link && PAYONEER_URL.test(link) ? link : null;
}

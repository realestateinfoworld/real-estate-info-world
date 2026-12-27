/**
 * Payoneer payment link per dataset, keyed by product slug. Each link must be
 * made for that product's own price. Links expire, and a single-use link stops
 * working after one payment, so replace it here when that happens. A product without a link keeps the
 * "ask for the payment link" buttons.
 */
const CARD_PAYMENT_LINKS: Record<string, string> = {
  "owner-database": "https://link.payoneer.com/Token?t=BD0A189AF4BF49F5A7FE3177D91CDBAD&src=pl",
  "buyer-leads": "https://link.payoneer.com/Token?t=5782A4C55FF248858331994A59BD900F&src=pl",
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

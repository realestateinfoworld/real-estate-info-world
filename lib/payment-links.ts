/**
 * Payoneer payment link per dataset, keyed by product slug. Kept empty on
 * purpose: Payoneer's terms (6.8.4, November 2026) forbid posting payment links
 * on public websites, so we send each buyer their own link instead. Fill one in
 * only with Payoneer's written approval, for that product's own price. A product
 * without a link shows the "ask for the payment link" buttons.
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

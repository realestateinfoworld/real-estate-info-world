/**
 * Whop checkout link per dataset, keyed by product slug (looks like
 * https://whop.com/checkout/plan_XXXX). One link serves every buyer. Fill one in
 * only for that product's own price. A product without a link shows the "ask for
 * the payment link" buttons. Don't put Payoneer links here: Payoneer's terms
 * (6.8.4, November 2026) forbid posting them on public websites.
 */
const CARD_PAYMENT_LINKS: Record<string, string> = {
  "owner-database": "https://whop.com/checkout/plan_j7pVuAHHh3e1g",
  "buyer-leads": "https://whop.com/checkout/plan_4t4FQR2stNJzu",
  "miami-buyer-leads": "https://whop.com/checkout/plan_qJH13IiIMqjKO",
  "california-buyer-leads": "https://whop.com/checkout/plan_uhb2kflkTFCo8",
  "uk-buyer-leads": "",
};

const WHOP_URL = /^https:\/\/(www\.)?whop\.com\//i;

/** The product's card payment link, or null when it is missing or not an https Whop address. */
export function cardPaymentLink(slug: string): string | null {
  const link = CARD_PAYMENT_LINKS[slug];
  return link && WHOP_URL.test(link) ? link : null;
}

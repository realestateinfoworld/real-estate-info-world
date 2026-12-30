import { z } from "zod";
import { CONTACT, MARKETS, getProduct, type Product } from "@/lib/constants";

/** The small first order: buyers for one area, cut from the full buyer file. */
export const STARTER_PACK = {
  path: "/starter-pack",
  name: "Buyer Leads Starter Pack",
  price: 199,
  leads: 150,
} as const;

/** Files a starter pack can be cut from, US markets first. */
export const STARTER_PRODUCTS: readonly Product[] = [
  "miami-buyer-leads",
  "california-buyer-leads",
  "buyer-leads",
  "uk-buyer-leads",
].map((slug) => getProduct(slug)!);

/**
 * The pack's price comes off the full file for the same market. The card links
 * charge the full price, so the team sends a separate link for the difference.
 */
export const STARTER_CREDIT = `If you buy the full file for the same market later, we take the $${STARTER_PACK.price} off its price.`;

/** For a buyer whose area is not in the list: the team asks which one by email. */
export const OTHER_AREA = "Another area (we'll ask you)";

export function starterAreas(product: Product): readonly string[] {
  return [...MARKETS[product.market].areas, OTHER_AREA];
}

// Starter pack request. The area must come from our own list, so no free text
// from a visitor reaches the notification or confirmation emails.
export const starterPackSchema = z
  .object({
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address")
      .max(160, "Email is too long"),
    product: z
      .string()
      .refine((slug) => STARTER_PRODUCTS.some((p) => p.slug === slug), "Unknown market"),
    area: z.string(),
  })
  .refine(
    ({ product, area }) => {
      const chosen = STARTER_PRODUCTS.find((p) => p.slug === product);
      return chosen !== undefined && starterAreas(chosen).includes(area);
    },
    { message: "Please choose an area", path: ["area"] }
  );

/** "Brickell (Miami, FL)", or just the market when the area is still open. */
export function starterAreaLabel(product: Product, area: string): string {
  const market = MARKETS[product.market].label;
  return area === OTHER_AREA ? market : `${area} (${market})`;
}

/** wa.me link that asks for a starter pack, for buyers who prefer WhatsApp. */
export function starterWhatsappUrl(product: Product, area: string): string {
  return `https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent(
    `Hello, I would like the $${STARTER_PACK.price} starter pack: ${STARTER_PACK.leads} buyer leads for ${starterAreaLabel(product, area)}. How many do you have for this area?`
  )}`;
}

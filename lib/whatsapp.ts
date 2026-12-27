import { CONTACT, type Product } from "@/lib/constants";

/** mailto: link asking for the payment link, for buyers who don't use WhatsApp. */
export function purchaseEmailUrl(product: Product): string {
  const subject = `Payment link: ${product.name}`;
  const body = `Hello, I would like to purchase the ${product.name} ($${product.price.toLocaleString("en-US")}). Please send me the payment link.`;
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** wa.me link that opens a chat asking for the payment link for a product. */
export function purchaseWhatsappUrl(product: Product, name?: string): string {
  const intro = name ? `Hello, this is ${name}.` : "Hello,";
  return `https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent(
    `${intro} I would like to purchase the ${product.name} ($${product.price.toLocaleString()}). Please send me the payment link.`
  )}`;
}

/**
 * wa.me link from the team to a visitor's own number, with the sample message
 * ready to send. "+971 50-123 4567" and "00971501234567" both become
 * 971501234567; wa.me needs the number in international form, digits only.
 */
export function chatWithVisitorUrl(number: string, product: Product): string {
  const digits = number.replace(/\D/g, "").replace(/^00/, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(
    `Hello, this is Real Estate Info World. Thanks for requesting a free sample of the ${product.name}. Here it is:`
  )}`;
}

/** wa.me link that opens a chat asking for the free sample of a product. */
export function sampleWhatsappUrl(product: Product): string {
  return `https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent(
    `Hello, I requested a free sample of the ${product.name}. Please send it here.`
  )}`;
}

/** wa.me link that opens a chat with a question about a product before buying. */
export function questionWhatsappUrl(product: Product): string {
  return `https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent(
    `Hello, I have a question about the ${product.name} before I buy.`
  )}`;
}

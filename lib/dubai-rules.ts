/**
 * Dubai's rule on brokers contacting owners, in one place so every guide says
 * the same thing. Source: DLD Circular 02-2026 (26 February 2026). If the DLD
 * amends or withdraws it, update this file and the cold calling rules guide.
 */
export const DUBAI_COLD_CALLING_GUIDE = "/guides/dubai-real-estate-cold-calling-rules";

export const DLD_CIRCULAR_URL =
  "https://dubailand.gov.ae/media/15lfelxh/regulations_governing_communication_with_property_owners_and_the_prohibition_of_cold_callings.pdf";

/** For guide paragraphs, which render [text](/path) links. */
export const DUBAI_OWNER_CONTACT_RULE = `Since February 2026, Dubai Land Department Circular 02-2026 bars brokerage offices from contacting owners or investors by phone or other channels to offer, market or buy property, unless that person has a documented previous transaction with the office. Having an owner's number does not give you permission to use it. Read [the Dubai cold calling rules](${DUBAI_COLD_CALLING_GUIDE}) before you contact anyone.`;

/** The same rule for FAQs and other plain-text places. */
export const DUBAI_OWNER_CONTACT_RULE_PLAIN =
  "Since February 2026, Dubai Land Department Circular 02-2026 bars brokerage offices from contacting owners or investors by phone or other channels to offer, market or buy property, unless that person has a documented previous transaction with the office.";

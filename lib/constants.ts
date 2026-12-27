import { DUBAI_OWNER_CONTACT_RULE_PLAIN } from "@/lib/dubai-rules";
import { US_CONTACT_RULE } from "@/lib/us-rules";

export const CONTACT = {
  phone: "+44 75 46 084350",
  phoneRaw: "+447546084350",
  whatsapp: "+44 75 46 084350",
  whatsappRaw: "447546084350",
  email: "info@realestate-info.world",
  telegram: "https://t.me/realestateinfoworld",
  instagram: "https://www.instagram.com/realestateinfo.world/",
} as const;

/* ------------------------------------------------------------------ */
/* Markets                                                             */
/* ------------------------------------------------------------------ */

export type MarketKey = "dubai" | "miami" | "california" | "uk";

export interface Market {
  key: MarketKey;
  /** Short name used inline in copy: "Dubai" */
  name: string;
  /** Long name used in headings: "Dubai, UAE" */
  label: string;
  /** schema.org areaServed: the city/region name */
  schemaRegion: string;
  /** schema.org areaServed: ISO 3166-1 alpha-2 country code */
  schemaCountry: string;
  /** Where record verification is cross-checked, used in the FAQ */
  verificationSource: string;
  /** Areas / communities shown on product pages and /products */
  areas: readonly string[];
  /** Trailing chip after the area list: "+ 200+ more communities" */
  areasMore: string;
  /** Sentence under the area list on a product page */
  areasNote: string;
}

export const MARKETS: Record<MarketKey, Market> = {
  dubai: {
    key: "dubai",
    name: "Dubai",
    label: "Dubai, UAE",
    schemaRegion: "Dubai",
    schemaCountry: "AE",
    verificationSource: "Dubai Land Department cross-checks",
    areas: [
      "Dubai Marina",
      "Downtown Dubai",
      "Business Bay",
      "Palm Jumeirah",
      "JVC (Jumeirah Village Circle)",
      "Dubai Hills Estate",
      "Arabian Ranches",
      "Emirates Hills",
    ],
    areasMore: "+ 200+ more communities",
    areasNote:
      "Target motivated buyers actively searching in Dubai Marina, Business Bay, Palm Jumeirah, Downtown Dubai, Dubai Hills Estate and other prime locations.",
  },
  miami: {
    key: "miami",
    name: "Miami",
    label: "Miami, FL",
    schemaRegion: "Miami-Dade County",
    schemaCountry: "US",
    verificationSource:
      "verification of the Google and social media campaigns each lead was captured from",
    areas: [
      "Brickell",
      "Edgewater",
      "Coconut Grove",
      "Sunny Isles Beach",
      "South Beach",
      "Coral Gables",
      "Key Biscayne",
      "Bal Harbour",
    ],
    areasMore: "+ Downtown Miami, Aventura, Wynwood & more",
    areasNote:
      "Target buyers actively searching in Brickell, Edgewater, Coconut Grove, Sunny Isles Beach, South Beach and other prime Miami-Dade neighborhoods.",
  },
  california: {
    key: "california",
    name: "California",
    label: "California, USA",
    schemaRegion: "California",
    schemaCountry: "US",
    verificationSource:
      "verification of the Google and social media campaigns each lead was captured from",
    areas: [
      "Beverly Hills",
      "Malibu",
      "Newport Beach",
      "La Jolla",
      "Santa Monica",
      "Palo Alto",
      "Laguna Beach",
      "Del Mar",
    ],
    areasMore: "+ Pasadena & more California markets",
    areasNote:
      "Target buyers actively searching homes and investment property in Beverly Hills, Malibu, Newport Beach, La Jolla, Santa Monica and other high-value California markets.",
  },
  uk: {
    key: "uk",
    name: "UK",
    label: "United Kingdom",
    schemaRegion: "United Kingdom",
    schemaCountry: "GB",
    verificationSource:
      "verification of the Rightmove, Zoopla, Google and social media campaigns each lead was captured from",
    areas: [
      "Mayfair, London",
      "Kensington, London",
      "Chelsea, London",
      "Notting Hill, London",
      "Westminster, London",
      "Hampstead, London",
      "Canary Wharf, London",
      "Edinburgh New Town",
    ],
    areasMore: "+ The Cotswolds, Manchester City Centre & Surrey",
    areasNote:
      "Target buyers actively searching prime London, Edinburgh, Manchester and country property in the Cotswolds and the Home Counties.",
  },
};

export const MARKET_ORDER: readonly MarketKey[] = ["dubai", "miami", "california", "uk"];

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

export type ProductType = "owner" | "buyer";

export interface SampleTable {
  columns: readonly string[];
  rows: readonly (readonly string[])[];
  /** Column index blurred until the visitor clicks "Reveal Details" */
  maskedColumn: number;
  /** Column index rendered with emphasis (mobile number / budget) */
  emphasisColumn: number;
}

/** Rows of the /products comparison table, in render order. */
export const COMPARISON_ROWS = [
  { key: "market", label: "Market" },
  { key: "bestFor", label: "Best For" },
  { key: "records", label: "Record Count" },
  { key: "accuracy", label: "Accuracy" },
  { key: "coverage", label: "Areas Covered" },
  { key: "dataType", label: "Data Type" },
  { key: "budgetInfo", label: "Budget Info" },
  { key: "format", label: "Format" },
  { key: "delivery", label: "Delivery" },
] as const;

export type ComparisonKey = (typeof COMPARISON_ROWS)[number]["key"];

export interface Product {
  /** URL segment under /products — never change once indexed. */
  slug: string;
  name: string;
  /** Compact name for CTA buttons, e.g. "Dubai Owner Database" */
  shortName: string;
  type: ProductType;
  market: MarketKey;
  version: string;
  price: number;
  /** Shows the "Premium" badge on the product card */
  premium: boolean;
  shortDescription: string;
  description: string;
  features: readonly string[];
  /** Quick stats in the sticky purchase card, in render order */
  stats: readonly { label: string; value: string }[];
  comparison: Record<ComparisonKey, string>;
  sample: SampleTable;
  seo: {
    /** Full page title, used as-is. Keep it ≤ 60 chars with the main keyword first. */
    title: string;
    /** Meta description. Keep it to 140–160 chars. */
    description: string;
    keywords: readonly string[];
  };
  /** Long-form copy under the product details, one <h2> per section. */
  guide?: readonly { heading: string; paragraphs: readonly string[] }[];
  /** Product-specific FAQs, shown ahead of the shared ones from getFaqs. */
  faqs?: readonly Faq[];
}

export interface Faq {
  question: string;
  answer: string;
}

export const PRODUCTS: readonly Product[] = [
  {
    slug: "owner-database",
    name: "Dubai Property Owner Database",
    shortName: "Dubai Owner Database",
    type: "owner",
    market: "dubai",
    version: "November 2026",
    price: 300,
    premium: false,
    shortDescription:
      "See who owns every unit in the communities you work, building by building, in one Excel file.",
    description:
      "The most comprehensive Dubai Property Owner Database with 1,000,000+ verified owners and direct mobile numbers. Built for Dubai brokers, property consultants and agencies who want to know their farm area better than anyone: who owns each unit, which of their past clients own more property, and where to aim their marketing.",
    features: [
      "1,000,000+ verified Dubai property owners",
      "Direct updated mobile numbers",
      "200+ premium Dubai communities",
      "CRM-ready Excel format",
      "Filter by community, building and unit",
      "10 Minutes (Instant Processing Available)",
    ],
    stats: [
      { label: "Records", value: "1,000,000+" },
      { label: "Accuracy", value: "99%" },
      { label: "Communities", value: "200+" },
      { label: "Format", value: "Excel (.xlsx)" },
    ],
    comparison: {
      market: "Dubai, UAE",
      bestFor: "Dubai ownership research by community & building",
      records: "1,000,000+",
      accuracy: "99%",
      coverage: "200+ communities",
      dataType: "Verified Dubai Property Owners",
      budgetInfo: "No Financial Profile Data Included",
      format: "Excel (.xlsx)",
      delivery: "10 Minutes (Instant)",
    },
    sample: {
      columns: ["Owner", "Building", "Unit", "Mobile"],
      rows: [
        ["M. Al-Suwaidi", "Address Bay", "2104", "+971 50 3•• ••45"],
        ["L. Thompson", "Al Fattan Marine Tower", "1507", "+971 55 8•• ••12"],
        ["R. Patel", "Address Fountain Views", "3302", "+971 52 4•• ••99"],
        ["S. Al-Maktoum", "Address Dubai Marina", "1810", "+971 50 1•• ••73"],
      ],
      maskedColumn: 0,
      emphasisColumn: 3,
    },
    seo: {
      title: "Dubai Property Owners Database & Real Estate Database 2026",
      description:
        "Dubai property owner database: 1,000,000+ verified owners with direct mobiles in 200+ communities. Dubai real estate database for brokers. $300. Free sample.",
      keywords: [
        "Dubai Property Owner Database",
        "Dubai Property Owner Leads",
        "Dubai property owners list",
        "Dubai property owner contact numbers",
        "Dubai landlord database",
        "Dubai real estate database",
        "verified Dubai property owners",
        "Dubai off-market leads",
      ],
    },
    guide: [
      {
        heading: "What is the Dubai Property Owner Database?",
        paragraphs: [
          "The Dubai Property Owner Database is a Dubai real estate database in a single Excel file, listing more than 1,000,000 verified owners of property in Dubai. Every record gives you the owner's name, the area, building and unit, the number of rooms and the size, plus the owner's phone, mobile and email.",
          "Records are cross-checked against Dubai Land Department data and the whole file is refreshed every month, so you are looking at current owners rather than people who sold two years ago. The release date is shown at the top of this page.",
        ],
      },
      {
        heading: "Who uses Dubai property owner data",
        paragraphs: [
          "Brokers use it to learn a building before they market in it. Agencies use it to plan which communities to farm and how to split them between agents. Property managers and investment consultants use it to see who holds several units in the same tower or cluster.",
          "If you work one or two communities, filter the file down to your patch — Dubai Marina, JVC, Business Bay or Palm Jumeirah, for example — and you have a complete owner list for your farm area in seconds.",
        ],
      },
      {
        heading: "Three ways to turn owner data into listings in 2026",
        paragraphs: [
          "1. Find the clients you can already call. Compare the file with your own past-client list to see which of them own other units. A documented past client is the one group a Dubai brokerage can still contact directly, and they already trust you.",
          "2. Aim your valuation ads. See which towers have the most owners and which owners hold several units, then run a \"What is your apartment worth?\" campaign for those buildings so owners come to you.",
          "3. Walk into every appointment prepared. When an owner enquires, look up the building, unit, rooms and size before you call back.",
          `What it is not: a cold calling list. ${DUBAI_OWNER_CONTACT_RULE_PLAIN} Buying this file does not change that.`,
        ],
      },
      {
        heading: "Dubai communities covered",
        paragraphs: [
          "The database covers 200+ Dubai communities, including Dubai Marina, Downtown Dubai, Business Bay, Palm Jumeirah, Jumeirah Village Circle (JVC), Dubai Hills Estate, Arabian Ranches, Emirates Hills and Jumeirah Bay, from high-rise apartments to prime villas.",
        ],
      },
      {
        heading: "Owner database or buyer leads?",
        paragraphs: [
          "Choose the owner database when you want to win listings in a community you farm. Choose Dubai Property Buyer Leads when you already have stock and need demand: 10,000+ buyers actively searching in Dubai, with budgets and timelines. Many agencies run both, matching new listings from the owner file to buyers from the leads file.",
        ],
      },
    ],
    faqs: [
      {
        question: "How many owners are in the Dubai Property Owner Database?",
        answer:
          "More than 1,000,000 verified Dubai property owners across 200+ communities, each with a direct mobile number, delivered as one CRM-ready Excel file.",
      },
      {
        question: "How much does the Dubai owner database cost?",
        answer:
          "$300 USD as a one-time payment for the full file — no subscription. It is delivered within 10 minutes of payment confirmation.",
      },
      {
        question: "Which Dubai communities does the owner data cover?",
        answer:
          "200+ communities including Dubai Marina, Downtown Dubai, Business Bay, Palm Jumeirah, JVC, Dubai Hills Estate, Arabian Ranches and Emirates Hills. Every record lists its area, building and unit, so you can filter to your area, or a single tower, in Excel or your CRM.",
      },
      {
        question: "How often is the Dubai owner data updated?",
        answer:
          "The database is refreshed every month and cross-checked against Dubai Land Department data. The current release date is shown on this page.",
      },
      {
        question: "Is there a Dubai real estate database with owner phone numbers?",
        answer:
          "Yes. The Dubai Land Department does not publish owners' contact details, but this database lists 1,000,000+ Dubai property owners with a direct mobile number, the community and the property type on every record.",
      },
      {
        question: "Can I get the owners of just one Dubai community?",
        answer:
          "The file covers all 200+ communities for one price of $300. Filter the Community column in Excel or your CRM to work just Dubai Marina, JVC, Dubai Hills Estate or any other area.",
      },
      {
        question: "Can I use the owner data to find off-market property in Dubai?",
        answer:
          "Yes. Most owners in the file have not listed their property, so the file shows ownership the portals do not. Match it with your past clients, who you can contact directly, and use it to choose which buildings to advertise in.",
      },
    ],
  },
  {
    slug: "buyer-leads",
    name: "Dubai Property Buyer Leads",
    shortName: "Dubai Buyer Leads",
    type: "buyer",
    market: "dubai",
    version: "December 2026",
    price: 1200,
    premium: true,
    shortDescription:
      "High-intent Dubai buyer leads with verified contacts and budgets.",
    description:
      "Premium Dubai Buyer Leads featuring 10,000+ high-intent prospects actively searching for property in Dubai. Includes verified contact details, budgets, and timelines. Ideal for Dubai real estate brokers and agencies focused on closing high-value transactions with motivated buyers.",
    features: [
      "10,000+ high-intent Dubai buyer leads",
      "Verified contact information & timelines",
      "Budget data included (AED 4.2M+ average)",
      "CRM-ready Excel format",
      "Mix of international & local Dubai prospects",
      "10 Minutes (Instant Processing Available)",
    ],
    stats: [
      { label: "Leads", value: "10,000+" },
      { label: "Accuracy", value: "99%" },
      { label: "Avg. Budget", value: "AED 4.2M+" },
      { label: "Format", value: "Excel (.xlsx)" },
    ],
    comparison: {
      market: "Dubai, UAE",
      bestFor: "High-value Dubai buyer conversions",
      records: "10,000+",
      accuracy: "99%",
      coverage: "City-wide",
      dataType: "High-Intent Dubai Buyers",
      budgetInfo: "Included",
      format: "Excel (.xlsx)",
      delivery: "10 Minutes (Instant)",
    },
    sample: {
      columns: ["Buyer", "Location", "Budget", "Interest"],
      rows: [
        ["H. Al-Farsi", "London, UK", "AED 8.5M", "Palm Jumeirah"],
        ["J. Morrison", "New York, USA", "AED 3.2M", "Downtown Dubai"],
        ["N. Kapoor", "Mumbai", "AED 6.9M", "Emirates Hills"],
        ["C. Weber", "Frankfurt", "AED 4.8M", "Business Bay"],
      ],
      maskedColumn: 0,
      emphasisColumn: 2,
    },
    seo: {
      title: "Dubai Property Buyer Leads 2026 | 10,000+ Verified Buyers",
      description:
        "10,000+ verified Dubai property buyer leads with budgets, timelines and contacts. Dubai Marina, Downtown & Palm Jumeirah. $1,200. Free sample available.",
      keywords: [
        "Dubai Buyer Leads",
        "Dubai Property Buyer Leads",
        "Dubai real estate leads",
        "high-intent Dubai buyers",
        "Dubai property marketing data",
        "Dubai investor leads",
        "Dubai real estate buyer database",
      ],
    },
    guide: [
      {
        heading: "What's in the Dubai buyer leads file",
        paragraphs: [
          "Each of the 10,000+ Dubai property buyer leads lists the buyer's name, verified contact details, where they are based, the Dubai community they are interested in, their budget in AED and their buying timeline. The average budget across the file is AED 4.2M+, so you are talking to buyers who can transact at the top end of the market.",
          "The file is a CRM-ready Excel spreadsheet with consistent columns, so it imports straight into your Dubai real estate CRM.",
        ],
      },
      {
        heading: "International and local Dubai buyers",
        paragraphs: [
          "Dubai's buyer pool is global. The file mixes UAE residents with international buyers from markets such as the UK, the US, India and Europe, many of them investors looking at Palm Jumeirah, Downtown Dubai, Emirates Hills, Business Bay and Dubai Marina. Knowing where a buyer is based tells you the best time zone to call and which questions to expect — from financing to the UAE Golden Visa.",
        ],
      },
      {
        heading: "How Dubai brokers convert these buyer leads",
        paragraphs: [
          "Sort by timeline and budget, and call the buyers who are ready to move first. Match each one to two or three listings in the community they asked about and send them on WhatsApp with floor plans and a short video. Once a buyer engages, sign a RERA Form B buyer agreement before you start viewings.",
          "Keep longer-timeline buyers on a regular WhatsApp or email update with new launches and price movements in their target community — Dubai buyers often take months to decide and buy from the agent who stayed in touch.",
        ],
      },
      {
        heading: "Who Dubai buyer leads are for",
        paragraphs: [
          "Dubai brokerages, off-plan and secondary-market sales teams, and developers' sales agents who have stock and need serious buyers. At $1,200 for 10,000+ leads, each lead costs about 12 cents. If you need listings rather than buyers, see the Dubai Property Owner Database.",
        ],
      },
    ],
    faqs: [
      {
        question: "What are Dubai property buyer leads?",
        answer:
          "Contact details for people actively looking to buy property in Dubai, with their budget, target community and buying timeline, delivered as one CRM-ready Excel file.",
      },
      {
        question: "How much do Dubai buyer leads cost?",
        answer:
          "$1,200 USD one-time for 10,000+ verified Dubai buyer leads — about $0.12 per lead, with no subscription.",
      },
      {
        question: "Are the buyers local or international?",
        answer:
          "Both. The file mixes UAE residents with international buyers from markets such as the UK, the US, India and Europe, and lists where each buyer is based.",
      },
      {
        question: "What budgets do the Dubai buyers have?",
        answer:
          "Every lead includes a budget in AED. The average across the file is AED 4.2M+, with buyers looking from apartments in Business Bay to villas on Palm Jumeirah and in Emirates Hills.",
      },
    ],
  },
  {
    slug: "miami-buyer-leads",
    name: "Miami Real Estate Buyer Leads",
    shortName: "Miami Buyer Leads",
    type: "buyer",
    market: "miami",
    version: "December 2026",
    price: 1500,
    premium: true,
    shortDescription:
      "Real buyers actively searching Miami-Dade real estate right now — not recycled lists.",
    description:
      "Miami Real Estate Buyer Leads: 1,500+ verified buyers actively searching Miami-Dade property right now. These are not recycled lists — every lead is sourced fresh this month from Google and social media campaigns, and comes with a verified email address, phone number, buyer country, target area, property type, bedroom count, estimated budget in USD and purchase timeframe. Built for Miami real estate agents, brokers and agencies who want to stop chasing cold contacts and start talking to buyers who are already looking.",
    features: [
      "1,500+ high-intent Miami buyer leads",
      "99% verified data — sourced this month",
      "Estimated budget (USD) & purchase timeframe per lead",
      "Verified email address & phone number",
      "Brickell, Edgewater, Coconut Grove, Sunny Isles Beach & more",
      "CRM-ready Excel format",
      "10 Minutes (Instant Processing Available)",
    ],
    stats: [
      { label: "Leads", value: "1,500+" },
      { label: "Accuracy", value: "99%" },
      { label: "Budget Data", value: "Included (USD)" },
      { label: "Format", value: "Excel (.xlsx)" },
    ],
    comparison: {
      market: "Miami, FL",
      bestFor: "Miami-Dade buyer conversions",
      records: "1,500+",
      accuracy: "99%",
      coverage: "Miami-Dade County",
      dataType: "High-Intent Miami Buyers",
      budgetInfo: "Included (Est. Budget USD)",
      format: "Excel (.xlsx)",
      delivery: "10 Minutes (Instant)",
    },
    sample: {
      columns: ["Buyer", "Country", "Target Area", "Property Type", "Est. Budget (USD)", "Timeframe"],
      rows: [
        ["Shaikha Al K****", "United Arab Emirates", "South Beach", "Single Family Home", "$14,000,000", "Just Browsing"],
        ["Ryan D****", "Canada", "Brickell", "Townhouse", "$3,400,000", "Immediate (0-30 days)"],
        ["Daniel S****", "Canada", "Edgewater", "Single Family Home", "$7,100,000", "Immediate (0-30 days)"],
        ["James A*******", "United States", "Coconut Grove", "Townhouse", "$12,100,000", "1-3 Months"],
        ["Noora Al M*******", "United Arab Emirates", "Bal Harbour", "Luxury Condo", "$13,000,000", "Immediate (0-30 days)"],
      ],
      maskedColumn: 0,
      emphasisColumn: 4,
    },
    seo: {
      title: "Miami Buyer Leads 2026 | 1,500+ Verified Real Estate Buyers",
      description:
        "1,500+ verified Miami real estate buyer leads with email, phone, budget & timeframe. Brickell, Edgewater, Sunny Isles & more. $1,500. Free sample available.",
      keywords: [
        "Miami Buyer Leads",
        "Miami Real Estate Buyer Leads",
        "Miami real estate leads",
        "Miami-Dade buyer leads",
        "Miami luxury buyer leads",
        "Miami realtor leads",
        "Florida real estate buyer leads",
        "verified Miami property buyers",
        "Brickell real estate leads",
      ],
    },
    guide: [
      {
        heading: "What's in the Miami buyer leads file",
        paragraphs: [
          "Each of the 1,500+ Miami real estate buyer leads comes with the buyer's name, verified email address, phone number, country, target neighborhood, property type, bedroom count, estimated budget in USD and purchase timeframe — from \"Immediate (0–30 days)\" to \"Just browsing\". That is enough to qualify a buyer before you ever pick up the phone.",
          "The file is a clean Excel spreadsheet with consistent columns, so it imports straight into Follow Up Boss, kvCORE, HubSpot, Salesforce or whatever CRM your Miami team runs on.",
        ],
      },
      {
        heading: "Fresh Miami leads, not recycled lists",
        paragraphs: [
          "Every lead is sourced this month from Google and social media campaigns targeting people searching for Miami-Dade property. Leads are verified against the campaign they came from, which is why we publish a 99% accuracy standard and back it with a 7-day refund policy.",
        ],
      },
      {
        heading: "Miami neighborhoods buyers are searching",
        paragraphs: [
          "Buyers in the file are looking across Brickell, Edgewater, Coconut Grove, Sunny Isles Beach, South Beach, Coral Gables, Key Biscayne, Bal Harbour, Downtown Miami, Aventura and Wynwood — from luxury condos and penthouses to single-family homes and townhouses. Both US and international buyers are included.",
        ],
      },
      {
        heading: "How Miami agents convert these buyer leads",
        paragraphs: [
          "Start with the \"Immediate\" and \"1–3 months\" buyers, then match each one to listings by neighborhood, property type and budget. Speed matters: email new leads the same day with two or three listings that fit, and keep longer-timeframe buyers in a drip campaign so you are the agent they remember when they are ready.",
          US_CONTACT_RULE,
        ],
      },
      {
        heading: "Who Miami buyer leads are for",
        paragraphs: [
          "Miami realtors, brokerages, luxury condo and pre-construction sales teams, and relocation specialists who would rather talk to buyers who are already looking than chase cold contacts. At $1,500 for 1,500+ leads, each lead costs about $1 — a fraction of a typical pay-per-lead portal.",
        ],
      },
    ],
    faqs: [
      {
        question: "What are Miami buyer leads?",
        answer:
          "Contact details for people actively searching to buy property in Miami-Dade right now, sourced this month from Google and social media campaigns. Each lead includes email, phone, target area, property type, budget in USD and purchase timeframe.",
      },
      {
        question: "How much do Miami real estate buyer leads cost?",
        answer:
          "$1,500 USD one-time for 1,500+ verified Miami buyer leads — about $1 per lead, with no subscription or per-lead fees.",
      },
      {
        question: "Which Miami areas are the buyers interested in?",
        answer:
          "Brickell, Edgewater, Coconut Grove, Sunny Isles Beach, South Beach, Coral Gables, Key Biscayne, Bal Harbour, Downtown Miami, Aventura, Wynwood and more across Miami-Dade County.",
      },
      {
        question: "Can I filter Miami leads by budget or timeframe?",
        answer:
          "Yes. Budget, timeframe, area, property type and bedrooms are separate Excel columns, so you can sort and filter in seconds or segment them after importing into your CRM.",
      },
    ],
  },
  {
    slug: "california-buyer-leads",
    name: "California Real Estate Buyer Leads",
    shortName: "California Buyer Leads",
    type: "buyer",
    market: "california",
    version: "December 2026",
    price: 1500,
    premium: true,
    shortDescription:
      "Real buyers actively searching homes & investment properties across California right now — not recycled lists.",
    description:
      "California Real Estate Buyer Leads: 3,000+ verified buyers actively searching homes and investment properties across California right now. These are not recycled lists — every lead is sourced fresh this month from Google and social media campaigns, and comes with a verified email address, phone number, buyer country, target area, property type, bedroom count, estimated budget in USD and purchase timeframe. Built for California real estate agents, brokers and agencies who want to stop chasing cold contacts and start talking to buyers who are already looking.",
    features: [
      "3,000+ high-intent California buyer leads",
      "99% verified data — sourced this month",
      "Estimated budget (USD) & purchase timeframe per lead",
      "Verified email address & phone number",
      "Beverly Hills, Malibu, Newport Beach, La Jolla & more",
      "CRM-ready Excel format",
      "10 Minutes (Instant Processing Available)",
    ],
    stats: [
      { label: "Leads", value: "3,000+" },
      { label: "Accuracy", value: "99%" },
      { label: "Budget Data", value: "Included (USD)" },
      { label: "Format", value: "Excel (.xlsx)" },
    ],
    comparison: {
      market: "California, USA",
      bestFor: "Statewide California buyer conversions",
      records: "3,000+",
      accuracy: "99%",
      coverage: "Statewide",
      dataType: "High-Intent California Buyers",
      budgetInfo: "Included (Est. Budget USD)",
      format: "Excel (.xlsx)",
      delivery: "10 Minutes (Instant)",
    },
    sample: {
      columns: ["Buyer", "Country", "Target Area", "Property Type", "Est. Budget (USD)", "Timeframe"],
      rows: [
        ["Patricia D****", "United States", "Palo Alto", "Single Family Home", "$3,900,000", "3-6 Months"],
        ["Michael S****", "United States", "La Jolla", "Villa", "$14,500,000", "3-6 Months"],
        ["Kevin A****", "United States", "Malibu", "Luxury Condo", "$7,500,000", "Immediate (0-30 days)"],
        ["Melissa W*****", "Canada", "Newport Beach", "Luxury Condo", "$14,300,000", "1-3 Months"],
        ["Freddie T*****", "United Kingdom", "Santa Monica", "Penthouse", "$6,000,000", "Immediate (0-30 days)"],
      ],
      maskedColumn: 0,
      emphasisColumn: 4,
    },
    seo: {
      title: "California Buyer Leads 2026 | 3,000+ Verified Home Buyers",
      description:
        "3,000+ verified California buyer leads with email, phone, budget & timeframe. Beverly Hills, Malibu, Newport Beach, La Jolla & more. Free sample available.",
      keywords: [
        "California Buyer Leads",
        "California Real Estate Buyer Leads",
        "California real estate leads",
        "California home buyer leads",
        "California realtor leads",
        "Los Angeles buyer leads",
        "Beverly Hills real estate leads",
        "Malibu buyer leads",
        "verified California property buyers",
      ],
    },
    guide: [
      {
        heading: "What's in the California buyer leads file",
        paragraphs: [
          "Each of the 3,000+ California real estate buyer leads includes the buyer's name, verified email address, phone number, country, target city, property type, bedroom count, estimated budget in USD and purchase timeframe. You know who is ready now and who is six months out before you make the first call.",
          "Everything arrives in one CRM-ready Excel file with consistent columns, ready to import into Follow Up Boss, kvCORE, HubSpot, Salesforce or any other real estate CRM.",
        ],
      },
      {
        heading: "Fresh California leads, sourced this month",
        paragraphs: [
          "These are not recycled lists. Every lead is sourced this month from Google and social media campaigns targeting people searching for homes and investment property in California, then verified against the campaign it came from. Accuracy is held to a 99% standard and covered by our 7-day refund policy.",
        ],
      },
      {
        heading: "California cities and coastal markets covered",
        paragraphs: [
          "The file is statewide. Buyers are searching in Southern California — Beverly Hills, Malibu, Santa Monica, Pasadena, Newport Beach, Laguna Beach, La Jolla and Del Mar — and in Northern California markets such as Palo Alto. Property types range from single-family homes and villas to luxury condos and penthouses.",
        ],
      },
      {
        heading: "How California agents convert these buyer leads",
        paragraphs: [
          "Filter by city and budget to hand each agent the buyers who fit their listings, and start with the \"Immediate\" buyers. Send a personal email the same day that references the buyer's target city and property type, then nurture longer-timeframe buyers with new listings until they are ready.",
          `${US_CONTACT_RULE} Handle the data in line with California privacy law (CCPA/CPRA).`,
        ],
      },
      {
        heading: "Who California buyer leads are for",
        paragraphs: [
          "California realtors, brokerages, luxury and coastal property specialists, new-development sales teams and relocation agents. At $1,500 for 3,000+ leads, each lead costs about 50 cents — far below what most California agents pay per lead on portals and paid ads.",
        ],
      },
    ],
    faqs: [
      {
        question: "What are California buyer leads?",
        answer:
          "Contact details for people actively searching to buy homes or investment property in California, sourced this month from Google and social media campaigns. Each lead includes email, phone, target city, property type, budget in USD and purchase timeframe.",
      },
      {
        question: "How much do California real estate buyer leads cost?",
        answer:
          "$1,500 USD one-time for 3,000+ verified California buyer leads — about $0.50 per lead, with no subscription or per-lead fees.",
      },
      {
        question: "Which California cities are covered?",
        answer:
          "Leads are statewide, including Beverly Hills, Malibu, Santa Monica, Pasadena, Newport Beach, Laguna Beach, La Jolla, Del Mar and Palo Alto.",
      },
      {
        question: "Can I filter California leads by city or budget?",
        answer:
          "Yes. Target city, budget, timeframe, property type and bedrooms are separate Excel columns, so you can sort and filter instantly or segment them in your CRM.",
      },
    ],
  },
  {
    slug: "uk-buyer-leads",
    name: "UK Real Estate Buyer Leads",
    shortName: "UK Buyer Leads",
    type: "buyer",
    market: "uk",
    version: "December 2026",
    price: 750,
    premium: true,
    shortDescription:
      "Real buyers actively searching UK property right now — not recycled lists.",
    description:
      "UK Real Estate Buyer Leads: 1,000+ verified buyers actively searching UK property right now. These are not recycled lists — every lead is sourced fresh this month from Rightmove and Zoopla enquiries plus Google and social media campaigns, and comes with a verified email address, mobile and alternate number, buyer nationality, preferred area, property type, bedroom count, estimated budget in GBP and purchase timeframe. Built for UK estate agents, brokers and agencies who want to stop chasing cold contacts and start talking to buyers who are already looking.",
    features: [
      "1,000+ high-intent UK buyer leads",
      "99% verified data — sourced this month",
      "Estimated budget (GBP) & purchase timeframe per lead",
      "Verified email, mobile & alternate number",
      "Mayfair, Kensington, Chelsea, Edinburgh New Town & more",
      "CRM-ready Excel format",
      "10 Minutes (Instant Processing Available)",
    ],
    stats: [
      { label: "Leads", value: "1,000+" },
      { label: "Accuracy", value: "99%" },
      { label: "Budget Data", value: "Included (GBP)" },
      { label: "Format", value: "Excel (.xlsx)" },
    ],
    comparison: {
      market: "United Kingdom",
      bestFor: "Prime London & UK country property conversions",
      records: "1,000+",
      accuracy: "99%",
      coverage: "UK-wide",
      dataType: "High-Intent UK Buyers",
      budgetInfo: "Included (Est. Budget GBP)",
      format: "Excel (.xlsx)",
      delivery: "10 Minutes (Instant)",
    },
    sample: {
      columns: ["Buyer", "Based In", "Preferred Area", "Property Type", "Est. Budget (GBP)", "Timeframe"],
      rows: [
        ["Lina B****", "Germany", "Chelsea, London", "Townhouse", "£3,900,000", "1-3 Months"],
        ["Leon S****", "Switzerland", "Kensington, London", "Townhouse", "£3,500,000", "1-3 Months"],
        ["Adam D****", "France", "Canary Wharf, London", "Penthouse", "£1,750,000", "3-6 Months"],
        ["Mia S****", "United Kingdom", "The Cotswolds", "Country Estate", "£1,500,000", "Just Browsing"],
        ["Sophia R****", "United Kingdom", "Hampstead, London", "Penthouse", "£800,000", "Immediate (0-30 days)"],
      ],
      maskedColumn: 0,
      emphasisColumn: 4,
    },
    seo: {
      title: "UK Property Buyer Leads 2026 | 1,000+ Verified Buyers",
      description:
        "1,000+ verified UK property buyer leads with email, mobile, GBP budget & timeframe. Mayfair, Kensington, Chelsea & more. $750. Free sample available.",
      keywords: [
        "UK Buyer Leads",
        "UK Real Estate Buyer Leads",
        "UK property buyer leads",
        "London property buyer leads",
        "prime central London leads",
        "UK estate agent leads",
        "UK property buyers list",
        "prime London buyer leads",
      ],
    },
    guide: [
      {
        heading: "What's in the UK buyer leads file",
        paragraphs: [
          "Each of the 1,000+ UK property buyer leads includes the buyer's name, verified email, mobile and alternate number, nationality, preferred area, property type, bedroom count, estimated budget in GBP and purchase timeframe — from \"Immediate (0–30 days)\" to \"Just browsing\".",
          "Everything arrives in one CRM-ready Excel file, ready to import into Reapit, Alto, Street, HubSpot or any other estate agency CRM.",
        ],
      },
      {
        heading: "Where the UK leads come from",
        paragraphs: [
          "Leads are sourced fresh every month from Rightmove and Zoopla enquiries plus Google and social media campaigns targeting people searching for UK property, then verified against the source they came from. They are not recycled lists.",
        ],
      },
      {
        heading: "Prime London and country markets covered",
        paragraphs: [
          "Buyers are searching prime central London — Mayfair, Kensington, Chelsea, Notting Hill, Westminster, Hampstead and Canary Wharf — as well as Edinburgh New Town, Manchester city centre, the Cotswolds and Surrey. Both UK-based and international buyers are included, with budgets from under £1M to multi-million-pound townhouses and country estates.",
        ],
      },
      {
        heading: "How UK agents convert these buyer leads",
        paragraphs: [
          "Call the \"Immediate\" and \"1–3 months\" buyers first and match them to listings by area, property type and budget. International buyers often want a video viewing before they fly in, so have walkthroughs ready.",
          "Before calling, screen numbers against the Telephone Preference Service (TPS), and follow UK GDPR and PECR rules for marketing emails and texts.",
        ],
      },
    ],
    faqs: [
      {
        question: "What are UK property buyer leads?",
        answer:
          "Contact details for people actively searching to buy UK property, sourced this month from Rightmove and Zoopla enquiries and Google and social media campaigns, with budget in GBP and purchase timeframe.",
      },
      {
        question: "How much do UK buyer leads cost?",
        answer:
          "$750 USD one-time for 1,000+ verified UK buyer leads — about $0.75 per lead, with no subscription.",
      },
      {
        question: "Which UK areas do the buyers want?",
        answer:
          "Prime central London (Mayfair, Kensington, Chelsea, Notting Hill, Westminster, Hampstead, Canary Wharf), Edinburgh New Town, Manchester city centre, the Cotswolds and Surrey.",
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

/**
 * The market a route belongs to. Product pages resolve to their own market;
 * everything else falls back to Dubai, the site's home market.
 */
export function getMarketForPath(pathname: string): Market {
  const prefix = "/products/";
  if (pathname.startsWith(prefix)) {
    const product = getProduct(pathname.slice(prefix.length).split("/")[0]);
    if (product) return MARKETS[product.market];
  }
  if (pathname === "/usa-buyer-leads") return MARKETS.miami;
  return MARKETS.dubai;
}

export function getMarket(product: Product): Market {
  return MARKETS[product.market];
}

/** Products grouped by market, in MARKET_ORDER. Empty markets are dropped. */
export function getProductsByMarket(): { market: Market; products: Product[] }[] {
  return MARKET_ORDER.map((key) => ({
    market: MARKETS[key],
    products: PRODUCTS.filter((p) => p.market === key),
  })).filter((group) => group.products.length > 0);
}

/* ------------------------------------------------------------------ */
/* Shared copy                                                         */
/* ------------------------------------------------------------------ */

export const TRUST_BADGES = [
  "99% Data Accuracy",
  "CRM Ready",
  "10 Minutes (Instant Processing)",
  "Market-Focused Data",
  "Direct WhatsApp Support",
] as const;

export const FAST_DELIVERY_BADGE =
  "⚡ Fastest Delivery in the Industry (10-Minute Instant Access Available)";

/** Newest release across PRODUCTS, for site-wide copy. Update alongside PRODUCTS. */
export const LATEST_RELEASE = "December 2026";

/** Headline numbers on the homepage. Update alongside PRODUCTS. */
export const HOMEPAGE_STATS = [
  { number: "1,000,000+", label: "Verified Property Owners" },
  { number: "15,500+", label: "High-Intent Buyer Leads" },
  { number: "99%", label: "Verified Accuracy" },
  { number: "4", label: "Markets Covered" },
] as const;

/**
 * FAQ copy tailored to the market of the product page it renders on, so each
 * product page carries market-relevant keywords rather than generic text.
 */
export function getFaqs(product: Product): Faq[] {
  const market = MARKETS[product.market];
  const workflow =
    product.type === "owner"
      ? "owner outreach and off-market sourcing"
      : "buyer follow-ups and pipeline tracking";

  return [
    ...(product.faqs ?? []),
    {
      question: `Can I get a free sample of the ${product.shortName}?`,
      answer: `Yes. Request a free sample on this page and we send you real records from the current ${product.name} file, in the same Excel layout as the full dataset, by email or on WhatsApp. Contact details come with the full file. No payment or card is needed.`,
    },
    {
      question: "How do I pay?",
      answer:
        "By credit or debit card, or in USDT. Pick a payment method in the order box. For card payments we send you a secure payment link on WhatsApp or by email.",
    },
    {
      question: "How is the data delivered?",
      answer: `Every ${market.name} real estate data product is delivered via secure download link within 10 minutes of payment confirmation (instant processing available). All files are clean, ready-to-use Microsoft Excel spreadsheets.`,
    },
    {
      question: "What format do you provide?",
      answer: `All data is delivered in professional .xlsx format with consistent columns that import cleanly into any CRM (HubSpot, Salesforce, Pipedrive, etc). Perfect for ${market.name} brokers managing ${workflow}.`,
    },
    {
      question: "Is the data verified?",
      answer: `Yes. Every record goes through validation against multiple sources including ${market.verificationSource}. We stand behind 99% accuracy on the ${product.name}.`,
    },
    {
      question: "Can I use this for marketing?",
      answer:
        product.market === "dubai"
          ? `It depends on who you contact. ${DUBAI_OWNER_CONTACT_RULE_PLAIN} UAE telemarketing and data protection rules also apply. Redistribution or resale of the raw data is not permitted.`
          : `The data is provided for legitimate ${market.name} real estate business use. You are responsible for following the calling, messaging and privacy rules in your market. Redistribution or resale of the raw data is not permitted.`,
    },
    {
      question: "What if I'm not satisfied?",
      answer:
        "We offer a 7-day refund policy if the data quality does not meet our published standards. Contact us within 7 days of delivery.",
    },
  ];
}

/**
 * Counted from payment confirmations sent to separate customers in 2026 (23 on 27 Dec 2026).
 * The WhatsApp line is what buyers told the owner directly. Keep both true when editing.
 */
export const CUSTOMER_PROOF = [
  { value: "20+", label: "paying customers in 2026" },
  { value: "Happy buyers", label: "have messaged us on WhatsApp to say the data is good quality" },
  { value: "Free sample", label: "so you can judge the data yourself before you pay" },
];

export const TESTIMONIALS = [
  {
    quote:
      "The Dubai Property Owner Database has been a game changer for our off-market sourcing. We are consistently reaching the actual decision makers across key communities.",
    name: "Rashed Al-Mansoori",
    role: "Principal, Al-Mansoori Realty",
  },
  {
    quote:
      "High quality Dubai buyer leads. These are real prospects with real budgets. We closed three transactions from the first list we purchased.",
    name: "Lina Haddad",
    role: "Director of Sales, Horizon Properties",
  },
  {
    quote:
      "Clean real estate data, fast delivery, and excellent support. This is now a core part of how our team generates new listings every month.",
    name: "James Whitaker",
    role: "Head of Growth, Apex Estates",
  },
];

/** "Dubai, Miami, California and UK" — every market that has a product. */
export function formatMarketList(): string {
  const names = getProductsByMarket().map((g) => g.market.name);
  return names.length > 1
    ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`
    : names[0];
}

/** How a purchase works, shown on the homepage and every product page. */
export const PURCHASE_STEPS = [
  {
    title: "Choose your dataset",
    body: "Pick the Dubai owner database or buyer leads for your market. Every dataset is one CRM-ready Excel file.",
  },
  {
    title: "Pay by card or crypto",
    body: "Get a secure card payment link on WhatsApp, or pay directly in USDT, BTC, ETH or SOL and upload the receipt.",
  },
  {
    title: "Receive your Excel file",
    body: "Your CRM-ready .xlsx file is delivered within 10 minutes of payment confirmation.",
  },
] as const;

/** Record count from the first stat, e.g. "1,500+" → 1500. */
export function getRecordCount(product: Product): number {
  return Number(product.stats[0].value.replace(/[^0-9]/g, ""));
}

/**
 * What one record costs, as a selling point: "≈ $1.00 per lead" for buyer
 * leads, "Under 1¢ per owner" for the owner database.
 */
export function getUnitPriceLabel(product: Product): string {
  const unit = product.price / getRecordCount(product);
  const noun = product.type === "owner" ? "owner" : "lead";
  if (unit < 0.01) return `Under 1¢ per ${noun}`;
  return `≈ $${unit.toFixed(2)} per ${noun}`;
}

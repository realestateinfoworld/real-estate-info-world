import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FaqList } from "@/components/FaqList";
import { ProductCard } from "@/components/ProductCard";
import { SampleRequestForm } from "@/components/SampleRequestForm";
import { SectionHeading } from "@/components/SectionHeading";
import { SheetPreview } from "@/components/SheetPreview";
import { StarterPackCallout } from "@/components/StarterPackCallout";
import { MARKETS, getProduct, getUnitPriceLabel } from "@/lib/constants";
import { SITE_URL, faqPageSchema, jsonLd, pageMetadata } from "@/lib/seo";
import { STARTER_PACK } from "@/lib/starter-pack";
import { US_CONTACT_RULE } from "@/lib/us-rules";

const PATH = "/usa-buyer-leads";
const miami = getProduct("miami-buyer-leads")!;
const california = getProduct("california-buyer-leads")!;
const US_PRODUCTS = [miami, california];

export const metadata: Metadata = pageMetadata({
  title: "Real Estate Buyer Leads USA | Miami & California Agents",
  description:
    "Real estate buyer leads for US agents: Miami and California buyers with budget, target area and timeframe. One-time $1,500, no closing fee. Free sample by email.",
  path: PATH,
  keywords: [
    "real estate buyer leads USA",
    "buyer leads for realtors",
    "buy real estate buyer leads",
    "real estate leads for agents",
    "Miami buyer leads",
    "California buyer leads",
    "Florida real estate leads",
  ],
});

const POINTS = [
  "Budget, target area, property type and timeframe for every buyer",
  "One payment for the whole file: no subscription, no fee at closing",
  "Excel file that imports into Follow Up Boss, kvCORE, HubSpot or Salesforce",
  "7-day refund policy",
];

const STEPS = [
  {
    title: "Filter to your farm area",
    body: "Sort by target area and budget, and keep only the buyers who match homes you can actually show.",
  },
  {
    title: "Email the nearest timeframes first",
    body: "Write to the \"Immediate\" and \"1–3 months\" buyers with two or three listings that fit what they asked for.",
  },
  {
    title: "Move replies to a call",
    body: "When a buyer answers and asks you to call, you are talking to someone who wants to hear from you.",
  },
  {
    title: "Nurture the rest",
    body: "Put longer timeframes on listing alerts and a monthly market update, with an unsubscribe link in every email.",
  },
];

const FAQS = [
  {
    question: "Which US markets do you cover?",
    answer:
      "Two: Miami-Dade County in Florida (1,500+ buyers) and California statewide (3,000+ buyers). We do not sell buyer leads for other US states today.",
  },
  {
    question: "How much do the US buyer leads cost?",
    answer: `Each file is $${miami.price.toLocaleString("en-US")} USD, paid once: ${getUnitPriceLabel(miami)} for Miami and ${getUnitPriceLabel(california)} for California. There is no subscription, no fee per lead and no referral fee when you close. To try one area first, the starter pack is $${STARTER_PACK.price} for up to ${STARTER_PACK.leads} buyers.`,
  },
  {
    question: "Are these leads exclusive to me?",
    answer:
      "No. This is a data file that other agents can buy too, which is why it costs a fraction of an exclusive lead. If you need leads that only you receive, our ads management service runs ads in your own account and every lead goes to you alone.",
  },
  {
    question: "Can I see the leads before I pay?",
    answer:
      "Yes. Enter your email on this page and we send you real records from the current file, in the same Excel layout. Contact details come with the full file. No payment or card is needed.",
  },
  {
    question: "Can I call or text the buyers in the file?",
    answer: US_CONTACT_RULE,
  },
  {
    question: "Do I need WhatsApp?",
    answer:
      "No. We can send the sample, the payment link and the full file by email. WhatsApp is there if you prefer it.",
  },
];

const RESOURCES = [
  { href: "/real-estate-ads-management", label: "Ads management: leads only you receive" },
  { href: "/guides/real-estate-buyer-lead-email-templates", label: "Email templates for buyer leads" },
  { href: "/guides/real-estate-cold-calling-laws", label: "Cold calling laws: TCPA and Do Not Call" },
  { href: "/guides/zillow-alternatives-for-real-estate-agents", label: "Zillow alternatives and what they cost" },
  { href: "/guides/real-estate-lead-conversion-rate", label: "Realistic lead conversion rates" },
  { href: "/guides/miami-real-estate-buyer-leads", label: "How to get buyer leads in Miami" },
  { href: "/guides/miami-luxury-condo-buyers", label: "Miami luxury condo buyers" },
  { href: "/guides/foreign-buyers-miami-real-estate", label: "Finding foreign buyers for Miami" },
  { href: "/guides/california-real-estate-buyer-leads", label: "How to get buyer leads in California" },
  { href: "/guides/los-angeles-buyer-leads", label: "Los Angeles buyer leads" },
  { href: "/guides/orange-county-real-estate-leads", label: "Orange County buyer leads" },
  { href: "/guides/san-diego-real-estate-leads", label: "San Diego buyer leads" },
  { href: "/guides/pay-at-closing-real-estate-leads", label: "Pay-at-closing leads compared" },
  { href: "/guides/how-much-do-real-estate-leads-cost", label: "What real estate leads cost" },
  { href: "/tools/real-estate-lead-roi-calculator", label: "Lead ROI calculator" },
  { href: "/tools/real-estate-commission-split-calculator", label: "Commission split calculator" },
  { href: "/tools/florida-documentary-stamp-tax-calculator", label: "Florida doc stamp tax calculator" },
  { href: "/tools/california-transfer-tax-calculator", label: "California transfer tax calculator" },
];

export default function UsaBuyerLeadsPage() {
  return (
    <>
      <section className="theme-tint relative overflow-hidden border-b border-line">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="brand-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container relative grid items-center gap-12 pt-32 pb-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:pt-40 lg:pb-20">
          <div className="min-w-0">
            <div className="eyebrow">For US agents and brokers</div>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] text-ivory md:text-5xl">
              Real estate buyer leads for Miami &amp; California.{" "}
              <em className="text-brand-gradient">See a sample first.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand">
              Files of people looking to buy in your market, with what they want, what they can spend and when.
              ${miami.price.toLocaleString("en-US")} per file, paid once.
            </p>
            <ul className="mt-8 space-y-3 text-[0.9375rem] text-sand">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand/15">
                    <Check className="h-3 w-3 text-brand" strokeWidth={3.5} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div id="sample" className="brand-frame relative min-w-0 scroll-mt-28 rounded-3xl bg-surface p-7 shadow-[0_40px_90px_-40px_rgb(10_22_40_/_0.35)] md:p-8">
            <h2 className="font-display text-2xl leading-tight text-ivory">Get a free sample by email</h2>
            <p className="mt-2 mb-6 text-sm leading-relaxed text-sand">
              Real records from the current file. No card, no call.
            </p>
            <SampleRequestForm products={US_PRODUCTS} source="usa" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Choose your market"
            title="Two files. One price each."
            description={`Miami buyers are looking in ${MARKETS.miami.areas.slice(0, 4).join(", ")} and more. California buyers are looking statewide.`}
            className="mb-12"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {US_PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <StarterPackCallout className="mt-10" />
        </div>
      </section>

      <section className="section border-t border-line bg-ink-2">
        <div className="container">
          <SectionHeading
            eyebrow="What the file looks like"
            title="Every buyer, with budget and timeframe."
            description="Names are masked in this preview. The full file adds each buyer's email, phone and bedroom count."
            align="center"
            className="mb-12"
          />
          <div className="mx-auto max-w-5xl">
            <SheetPreview products={US_PRODUCTS} />
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container">
          <SectionHeading eyebrow="How to work the file" title="From spreadsheet to showing." className="mb-12" />
          <ol className="grid gap-x-10 gap-y-8 md:grid-cols-2">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-5">
                <span className="stat-number font-display text-3xl leading-none text-brand">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-ivory">{step.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-sand">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 max-w-3xl border-t border-line pt-8">
            <h3 className="font-semibold text-ivory">Before you call or text</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-sand">{US_CONTACT_RULE}</p>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-ink-2">
        <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Questions" title="US buyer leads FAQ" />
          <FaqList faqs={FAQS} />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container">
          <SectionHeading eyebrow="Free for US agents" title="Guides and calculators." className="mb-10" />
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCES.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[0.9375rem] text-brand underline-offset-4 hover:text-brand-pale hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href="#sample" className="mt-12 inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-pale">
            Get your free sample <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ItemList",
                name: "Real estate buyer leads for US agents",
                itemListElement: US_PRODUCTS.map((product, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: product.name,
                  url: `${SITE_URL}/products/${product.slug}`,
                })),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                  { "@type": "ListItem", position: 2, name: "USA buyer leads", item: `${SITE_URL}${PATH}` },
                ],
              },
              faqPageSchema(FAQS),
            ],
          }),
        }}
      />
    </>
  );
}

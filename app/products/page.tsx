import { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductGrid";
import { StarterPackCallout } from "@/components/StarterPackCallout";
import { SectionHeading } from "@/components/SectionHeading";
import { HowItWorks } from "@/components/HowItWorks";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { PRODUCTS, COMPARISON_ROWS, formatMarketList } from "@/lib/constants";
import { SITE_URL, faqPageSchema, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Buy Real Estate Leads | Buyer Leads & Owner Databases",
  description:
    "Buy real estate leads: buyer leads for Miami, California, Dubai and the UK, and the Dubai property owner database. Verified Excel files in 10 minutes.",
  path: "/products",
  keywords: [
    "real estate leads",
    "buy real estate leads",
    "best real estate leads",
    "real estate buyer leads",
    "purchase real estate leads",
    "property owner database",
    "Dubai Property Owner Database",
    "Miami Buyer Leads",
    "California Buyer Leads",
    "real estate leads for sale",
  ],
});

const PRODUCTS_FAQS = [
  {
    question: "Where can I buy real estate buyer leads?",
    answer:
      "Here: we sell buyer lead files for Miami, California, Dubai and the UK. Each one is a one-time payment for a CRM-ready Excel file of buyers with their target area, property type, budget and timeframe, delivered within 10 minutes of payment.",
  },
  {
    question: "How much do real estate buyer leads cost?",
    answer:
      "Our buyer lead files cost from $750 (UK) to $1,500 (Miami and California), paid once for the whole file. There is no subscription and no fee per lead or at closing. To try one area first, the starter pack is $199 for up to 150 buyers.",
  },
  {
    question: "What is in a real estate leads list?",
    answer:
      "Each buyer lead has the buyer's name, verified email and phone, country, target area, property type, bedrooms, estimated budget and purchase timeframe. The Dubai Property Owner Database lists owners instead, with building, unit, rooms, size, phone, mobile and email.",
  },
  {
    question: "Can I see the data before I buy?",
    answer:
      "Yes. Every dataset page shows sample rows with names masked, and we send a free sample of real records by email or WhatsApp. Every purchase is covered by our 7-day refund policy.",
  },
] as const;

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Buy real estate leads"
        title={
          <>
            Real estate buyer leads, <em className="text-brand-gradient">yours to keep.</em>
          </>
        }
        description={`Focused datasets for real estate brokers, property consultants and agencies across ${formatMarketList()}. Every product is a clean, ready-to-use Excel file for your CRM and marketing.`}
      />

      <section className="container py-16 md:py-20">
        <ProductGrid />
        <StarterPackCallout className="mt-10" />
      </section>

      {/* Comparison */}
      <section className="section border-t border-line bg-ink-2">
        <div className="container">
          <SectionHeading eyebrow="Side by side" title="Quick comparison" className="mb-10" />
          <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
            <table className="w-full min-w-[900px] text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th className="sticky left-0 bg-surface p-5 text-left text-xs font-medium tracking-[0.15em] text-stone">
                    FEATURE
                  </th>
                  {PRODUCTS.map((product) => (
                    <th key={product.slug} className="p-5 text-left align-bottom font-medium">
                      <Link href={`/products/${product.slug}`} className="text-ivory hover:text-brand">
                        {product.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.key} className="border-b border-line/60">
                    <td className="sticky left-0 whitespace-nowrap bg-surface p-5 text-stone">{row.label}</td>
                    {PRODUCTS.map((product) => (
                      <td key={product.slug} className="p-5 text-sand">{product.comparison[row.key]}</td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="sticky left-0 bg-surface p-5 text-stone">Price</td>
                  {PRODUCTS.map((product) => (
                    <td key={product.slug} className="p-5">
                      <span className="stat-number font-display text-2xl text-brand-pale">
                        ${product.price.toLocaleString()}
                      </span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-center text-sm text-stone">
            Need a custom dataset or larger volume?{" "}
            <Link href="/contact" className="text-brand underline underline-offset-4 hover:text-brand-pale">
              Contact us
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container">
          <SectionHeading eyebrow="How it works" title="From order to outreach in three steps." align="center" className="mb-14" />
          <HowItWorks />
        </div>
      </section>

      {/* Buyer's guide: answers the searches this page ranks for */}
      <section className="section border-t border-line bg-ink-2">
        <div className="container grid gap-12 lg:grid-cols-12">
          <article className="legal min-w-0 lg:col-span-7">
            <h2>What are real estate buyer leads?</h2>
            <p>
              Real estate buyer leads are people who are actively looking to buy property, with the contact details
              and context you need to qualify them before you call: where they want to buy, the property type, their
              budget and when they plan to buy. Our files cover{" "}
              <Link href="/products/miami-buyer-leads">Miami</Link>,{" "}
              <Link href="/products/california-buyer-leads">California</Link>,{" "}
              <Link href="/products/buyer-leads">Dubai</Link> and the{" "}
              <Link href="/products/uk-buyer-leads">UK</Link>, each sourced from Google and social media campaigns.
            </p>
            <h2>Where to buy real estate leads</h2>
            <p>
              Agents usually buy leads in one of three ways: portals that charge per lead or per ZIP code, referral
              networks that take a share of the commission at closing, and lead lists that you pay for once. A lead
              list is the only one where you keep the whole commission on every deal it brings. Our guides compare
              them in detail: <Link href="/guides/where-to-buy-real-estate-leads">where to buy real estate leads</Link>
              , <Link href="/guides/how-much-do-real-estate-leads-cost">how much real estate leads cost</Link> and{" "}
              <Link href="/guides/pay-at-closing-real-estate-leads">pay-at-closing leads</Link>.
            </p>
            <h2>Buyer leads or an owner database?</h2>
            <p>
              Buyer leads help you sell: you match buyers to listings you already have. An owner database helps you
              list: it shows who owns what, community by community. In Dubai, the{" "}
              <Link href="/products/owner-database">Dubai Property Owner Database</Link> is a Dubai real estate
              database of 1,000,000+ owners across 200+ communities, cross-checked against Dubai Land Department data
              and refreshed monthly.
            </p>
            <h2>What to check before you buy any leads list</h2>
            <p>
              Look at sample rows, check which fields every record has, ask how recent the data is and whether there
              is a refund policy. Before calling or texting, follow the rules where you work: in the US, screen
              numbers against the National Do Not Call Registry and follow TCPA rules; in Dubai,
              brokerages may not <Link href="/guides/dubai-real-estate-cold-calling-rules">cold call owners or investors</Link>. For every other way to build a pipeline, read{" "}
              <Link href="/guides/how-to-get-real-estate-leads">how to get real estate leads</Link>.
            </p>
          </article>
          <div className="min-w-0 lg:col-span-5">
            <SectionHeading eyebrow="Questions" title="Buying leads: the short answers" className="mb-8" />
            <FaqList faqs={PRODUCTS_FAQS} />
          </div>
        </div>
      </section>

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@graph": [
              faqPageSchema(PRODUCTS_FAQS),
              {
            "@type": "ItemList",
            name: "Real estate datasets",
            itemListElement: PRODUCTS.map((product, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: product.name,
              url: `${SITE_URL}/products/${product.slug}`,
            })),
              },
            ],
          }),
        }}
      />
    </>
  );
}

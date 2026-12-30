import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { FaqList } from "@/components/FaqList";
import { SectionHeading } from "@/components/SectionHeading";
import { SheetPreview } from "@/components/SheetPreview";
import { StarterPackForm } from "@/components/StarterPackForm";
import { getMarket, getUnitPriceLabel } from "@/lib/constants";
import { DUBAI_COLD_CALLING_GUIDE, DUBAI_OWNER_CONTACT_RULE_PLAIN } from "@/lib/dubai-rules";
import { SITE_NAME, SITE_URL, faqPageSchema, jsonLd, pageMetadata } from "@/lib/seo";
import { STARTER_CREDIT, STARTER_PACK, STARTER_PRODUCTS } from "@/lib/starter-pack";
import { US_CONTACT_RULE } from "@/lib/us-rules";

const { path: PATH, price, leads } = STARTER_PACK;
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "Buy Real Estate Leads by Area | $199 Starter Pack";
const DESCRIPTION =
  "Buy real estate buyer leads for one area: up to 150 buyers in Miami, California, Dubai or the UK for $199, one-time. We confirm the number before you pay.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "buy real estate leads",
    "real estate leads by area",
    "cheap real estate leads",
    "Brickell buyer leads",
    "Miami buyer leads",
    "California buyer leads",
    "Dubai buyer leads",
  ],
});

const POINTS = [
  `Up to ${leads} buyers looking in the area you choose`,
  "Name, email, phone, budget and buying timeframe",
  "An Excel file you can import into your CRM",
  `$${price} one-time, with the same 7-day refund policy as the full files`,
  `$${price} off the full file for that market if you buy it later`,
];

const STEPS = [
  { title: "Choose your area", body: "Pick your market and area and leave your email address. You don't pay anything yet." },
  { title: "We count the buyers", body: "We email you how many buyers the current file has for that area, usually within a few hours." },
  { title: "Pay only if it's enough", body: `Happy with the number? Pay $${price} by card or USDT, and we email the file the same day.` },
];

const FAQS = [
  {
    question: "What do I get for $199?",
    answer: `An Excel file with up to ${leads} buyers who are looking in the area you choose. It has the same columns as the full file for that market: name, contact details, budget and buying timeframe. You pay once and there is no subscription.`,
  },
  {
    question: `What if you have fewer than ${leads} buyers for my area?`,
    answer:
      "We tell you the exact number before you pay. You can take the pack as it is, let us add buyers from the nearest area, or leave it.",
  },
  {
    question: "Is the starter pack cheaper than the full file?",
    answer: `It costs less in total but more per lead: about $${(price / leads).toFixed(2)} each with ${leads} leads. ${STARTER_PRODUCTS.map(
      (p) => `The full ${getMarket(p).name} file is $${p.price.toLocaleString("en-US")} (${getUnitPriceLabel(p)})`
    ).join(". ")}. If you work across a whole market, the full file is better value.`,
  },
  {
    question: "Can I upgrade to the full file later?",
    answer: `Yes. ${STARTER_CREDIT} For example, the full ${getMarket(STARTER_PRODUCTS[0]).name} file would cost you $${(
      STARTER_PRODUCTS[0].price - price
    ).toLocaleString("en-US")} instead of $${STARTER_PRODUCTS[0].price.toLocaleString(
      "en-US"
    )}. Email us before you order and we'll send a payment link for the lower price.`,
  },
  {
    question: "Are these leads exclusive to me?",
    answer:
      "No. Other agents can buy the same data, which is why it costs a fraction of an exclusive lead. If you want leads that go only to you, look at our ads management service.",
  },
  {
    question: "Can I call or text US buyers?",
    answer: US_CONTACT_RULE,
  },
  {
    question: "Can Dubai brokers contact the buyers?",
    answer: `Check with RERA first. ${DUBAI_OWNER_CONTACT_RULE_PLAIN}`,
  },
];

export default function StarterPackPage() {
  return (
    <>
      <section className="theme-tint relative overflow-hidden border-b border-line">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="brand-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container relative grid items-center gap-12 pt-32 pb-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:pt-40 lg:pb-20">
          <div className="min-w-0">
            <div className="eyebrow">Buyer leads starter pack</div>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] text-ivory md:text-5xl">
              Buyer leads for one area. <em className="text-brand-gradient">${price}.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand">
              Try our data in the area you know best, in Miami, California, Dubai or the UK, before you pay for a whole
              market.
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

          <div
            id="order"
            className="brand-frame relative min-w-0 scroll-mt-28 rounded-3xl bg-surface p-7 shadow-[0_40px_90px_-40px_rgb(10_22_40_/_0.35)] md:p-8"
          >
            <h2 className="font-display text-2xl leading-tight text-ivory">How many buyers in your area?</h2>
            <p className="mt-2 mb-6 text-sm leading-relaxed text-sand">Ask us. The count is free.</p>
            <StarterPackForm />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="How it works" title="You see the number before you pay." className="mb-12" />
          <ol className="grid gap-x-10 gap-y-8 md:grid-cols-3">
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
        </div>
      </section>

      <section className="section border-t border-line bg-ink-2">
        <div className="container">
          <SectionHeading
            eyebrow="What the file looks like"
            title="Every buyer, with a budget."
            description="Names are masked in this preview. Your file adds the contact details."
            align="center"
            className="mb-12"
          />
          <div className="mx-auto max-w-5xl">
            <SheetPreview products={STARTER_PRODUCTS} />
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Questions" title="Starter pack FAQ" />
            <ul className="mt-8 space-y-3 text-[0.9375rem]">
              {[
                ...STARTER_PRODUCTS.map((p) => ({ href: `/products/${p.slug}`, label: `Full ${p.shortName} file` })),
                { href: "/guides/real-estate-buyer-lead-email-templates", label: "Email templates for buyer leads" },
                { href: "/guides/real-estate-cold-calling-laws", label: "US cold calling laws" },
                { href: DUBAI_COLD_CALLING_GUIDE, label: "Dubai cold calling rules" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-brand underline-offset-4 hover:text-brand-pale hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <FaqList faqs={FAQS} />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Product",
                "@id": `${PAGE_URL}#product`,
                name: STARTER_PACK.name,
                description: DESCRIPTION,
                url: PAGE_URL,
                sku: "buyer-leads-starter-pack",
                image: `${SITE_URL}/opengraph-image`,
                category: "Real Estate Buyer Leads",
                brand: { "@type": "Brand", name: SITE_NAME },
                offers: {
                  "@type": "Offer",
                  url: PAGE_URL,
                  price,
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                  seller: { "@id": `${SITE_URL}/#organization` },
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                  { "@type": "ListItem", position: 2, name: "Starter pack", item: PAGE_URL },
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

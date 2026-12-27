import type { Metadata } from "next";
import { Check } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { FaqList } from "@/components/FaqList";
import { SectionHeading } from "@/components/SectionHeading";
import { SITE_NAME, SITE_URL, faqPageSchema, jsonLd, pageMetadata } from "@/lib/seo";

const PATH = "/real-estate-ads-management";
/** Our monthly fee. Ad spend is separate and paid by the client to the platform. */
const MONTHLY_FEE = 1000;
const FEE = `$${MONTHLY_FEE.toLocaleString("en-US")}`;

export const metadata: Metadata = pageMetadata({
  title: `Real Estate Ads Management for Agents | ${FEE} a Month`,
  description:
    `Facebook, Instagram and Google ads for real estate agents, run in your own ad account. Every lead goes to you and is never resold. ${FEE} a month, no contract.`,
  path: PATH,
  keywords: [
    "real estate ads management",
    "Facebook ads for real estate agents",
    "Google ads for real estate agents",
    "exclusive real estate leads",
    "real estate lead generation service",
    "Instagram ads for real estate agents",
  ],
});

const POINTS = [
  "Ads run in your own ad account, under your name",
  "Leads go straight to you and are never sold or shared",
  `${FEE} a month, plus the ad budget you choose`,
  "No contract: stop before any new month",
];

const INCLUDED = [
  {
    title: "Campaign setup",
    body: "One campaign for one goal, such as buyers for a price range, a new listing or home valuations, on Facebook and Instagram or on Google.",
  },
  {
    title: "Ad copy and design",
    body: "We write the ads and lay out your photos. You approve every ad before it runs.",
  },
  {
    title: "Lead form with consent wording",
    body: "The form names you and your brokerage, asks for area, budget and timeframe, and says how the person will be contacted.",
  },
  {
    title: "Weekly check and report",
    body: "Each week we review the ads, stop what is not working and send you what was spent, how many leads came in and the cost of each.",
  },
];

const STEPS = [
  {
    title: "Tell us your market",
    body: "Send the form with your area and what you want more of. We reply by email with questions, or tell you if ads are not a good fit.",
  },
  {
    title: "Give us access",
    body: "You add us to your ad account as a partner. You never share a password, and you can remove us at any time.",
  },
  {
    title: "Approve the ads",
    body: "You see the copy, images, form and targeting before anything is spent, and check them with your broker.",
  },
  {
    title: "Follow up fast",
    body: "Leads arrive in your ad account as people fill in the form. The sooner you reply, the better your chance of a conversation.",
  },
];

const COMPARE = [
  { label: "Who gets the lead", ads: "Only you", list: "Every agent who buys the list" },
  { label: "Whose ad they saw", ads: "Yours, with your name on it", list: "Someone else's" },
  { label: "What you pay", ads: `${FEE} a month plus ad budget`, list: "Per lead or per file" },
  { label: "Who owns the account and data", ads: "You", list: "The seller" },
];

const FAQS = [
  {
    question: "How much does it cost?",
    answer: `Our fee is ${FEE} USD a month for one campaign in one market. The ad budget is separate: you decide how much, and you pay it directly to Meta or Google from your own account. We take no percentage of the budget and no referral fee when you close.`,
  },
  {
    question: "How do I pay your fee?",
    answer:
      "By card, through a secure payment link we send you once we have agreed on the campaign. You pay for one month at a time, in advance. Nothing is charged automatically: we send a new link before each new month.",
  },
  {
    question: "How many leads will I get?",
    answer:
      "We do not promise a number. It depends on your market, your budget, the offer and the season. Expect the first weeks to be testing. You see the real spend and cost per lead in your own ad account the whole time.",
  },
  {
    question: "Are the leads exclusive?",
    answer:
      "Yes. They come from your ads, into your account, and they are yours. We do not sell them, share them or use them for anyone else.",
  },
  {
    question: "Can you target by age, gender or ZIP code?",
    answer:
      "No. Meta and Google restrict that kind of targeting for housing ads in the United States, to prevent discrimination. We run your campaign as a housing ad and target by city or by distance around a point instead.",
  },
  {
    question: "Can I call or text the people who fill in the form?",
    answer:
      "The form tells people that you will contact them, and we include consent wording for calls and texts. Have your broker or attorney approve that wording for your state, and stop when someone asks you to.",
  },
  {
    question: "What do I need to start?",
    answer:
      "An active real estate license, a Facebook page or website, a payment card on your own ad account, and photos you have the right to use. Your brokerage's advertising rules apply to every ad, so tell us what must appear.",
  },
  {
    question: "What happens if I stop?",
    answer:
      "Tell us before the next month starts and you will not be charged again. The ad account, the ads and all the leads stay with you.",
  },
];

export default function AdsManagementPage() {
  return (
    <>
      <section className="theme-tint relative overflow-hidden border-b border-line">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="brand-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container relative grid items-center gap-12 pt-32 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pt-40 lg:pb-20">
          <div className="min-w-0">
            <div className="eyebrow">Ads management for real estate agents</div>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] text-ivory md:text-5xl">
              Real estate ads that bring leads{" "}
              <em className="text-brand-gradient">only you receive.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand">
              We run Facebook, Instagram and Google ads for you, in your own ad account. People see your name, fill in
              your form and come to you.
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
            id="start"
            className="brand-frame relative min-w-0 scroll-mt-28 rounded-3xl bg-surface p-7 shadow-[0_40px_90px_-40px_rgb(10_22_40_/_0.35)] md:p-8"
          >
            <h2 className="font-display text-2xl leading-tight text-ivory">Ask about your market</h2>
            <p className="mt-2 mb-6 text-sm leading-relaxed text-sand">
              No payment now. We reply by email with what we would run for you.
            </p>
            <ContactForm
              topic="ads-management"
              companyLabel="Brokerage"
              messageLabel="Your area, and what you want more of"
              messagePlaceholder="Example: Brickell condos, $500k to $1M, I want more buyers"
              submitLabel="Ask about ads"
              messageRows={3}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What you get"
            title={`One campaign, looked after every week, for ${FEE} a month.`}
            className="mb-12"
          />
          <dl className="grid gap-x-12 gap-y-9 md:grid-cols-2">
            {INCLUDED.map((item) => (
              <div key={item.title} className="border-t border-line pt-5">
                <dt className="font-semibold text-ivory">{item.title}</dt>
                <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-sand">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section border-t border-line bg-ink-2">
        <div className="container">
          <SectionHeading eyebrow="Compare" title="Your own ads or a bought list?" className="mb-10" />
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <table className="w-full table-fixed text-left text-sm md:text-[0.9375rem]">
              <thead>
                <tr className="border-b border-line text-ivory">
                  <td className="p-4 md:p-5" />
                  <th scope="col" className="bg-brand/[0.07] p-4 font-semibold md:p-5">
                    Your own ads
                  </th>
                  <th scope="col" className="p-4 font-semibold md:p-5">
                    Bought list
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row) => (
                  <tr key={row.label} className="border-b border-line align-top last:border-0">
                    <th scope="row" className="p-4 font-medium text-ivory md:p-5">
                      {row.label}
                    </th>
                    <td className="bg-brand/[0.07] p-4 text-ivory md:p-5">{row.ads}</td>
                    <td className="p-4 text-sand md:p-5">{row.list}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container">
          <SectionHeading eyebrow="How it works" title="From first message to first lead." className="mb-12" />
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
        </div>
      </section>

      <section className="section border-t border-line bg-ink-2">
        <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Questions" title="Ads management FAQ" />
            <a href="#start" className="mt-8 inline-block font-semibold text-brand hover:text-brand-pale">
              Ask about your market
            </a>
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
                "@type": "Service",
                name: "Real estate ads management",
                serviceType: "Facebook, Instagram and Google ads management for real estate agents",
                url: `${SITE_URL}${PATH}`,
                provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
                areaServed: { "@type": "Country", name: "United States" },
                offers: {
                  "@type": "Offer",
                  priceCurrency: "USD",
                  price: MONTHLY_FEE,
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    price: MONTHLY_FEE,
                    priceCurrency: "USD",
                    unitText: "MONTH",
                  },
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                  { "@type": "ListItem", position: 2, name: "Ads management", item: `${SITE_URL}${PATH}` },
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

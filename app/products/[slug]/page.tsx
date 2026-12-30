import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { CryptoCheckout } from "@/components/CryptoCheckout";
import { CryptoSection, PaymentChooser, PaymentMethodProvider } from "@/components/PaymentMethod";
import { CRYPTO_WALLETS } from "@/lib/crypto";
import { SheetPreview } from "@/components/SheetPreview";
import { SampleRequestForm } from "@/components/SampleRequestForm";
import { DUBAI_COMMUNITY_LINKS, FEATURED_COMMUNITY_LINKS, communityGuideSlug } from "@/lib/community-guides";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { HowItWorks } from "@/components/HowItWorks";
import { FaqList } from "@/components/FaqList";
import { MARKETS, MARKET_ORDER, PRODUCTS, TESTIMONIALS, getProduct, getMarket, getFaqs, getUnitPriceLabel } from "@/lib/constants";
import { MobileBuyBar } from "@/components/MobileBuyBar";
import { ExitPrompt } from "@/components/ExitPrompt";
import { questionWhatsappUrl } from "@/lib/whatsapp";
import { MIAMI_LINKS } from "@/components/MiamiSpotlight";
import { GaEvent } from "@/components/GaEvent";
import { getGuideForProduct } from "@/lib/guides";
import { MetaPixelTracker } from "@/components/MetaPixelTracker";
import { STARTER_PACK } from "@/lib/starter-pack";
import { SITE_NAME, SITE_URL, faqPageSchema, jsonLd, pageMetadata } from "@/lib/seo";
import { ArrowLeft, Check, FileSpreadsheet, Lock, ShieldCheck, Zap } from "lucide-react";

/** Guides and calculators listed on each buyer lead page, by market. */
const MARKET_LINKS: Record<string, { heading: string; intro: string; links: readonly { href: string; label: string }[] }> = {
  miami: {
    heading: "Miami guides & tools",
    intro: "Where Miami agents find serious buyers, and how to work this file once you have it:",
    links: MIAMI_LINKS,
  },
  california: {
    heading: "California guides & tools",
    intro: "Where California agents find serious buyers, and how to work this file once you have it:",
    links: [
      { href: "/guides/california-real-estate-buyer-leads", label: "How to get buyer leads in California" },
      { href: "/guides/los-angeles-buyer-leads", label: "Los Angeles buyer leads" },
      { href: "/guides/orange-county-real-estate-leads", label: "Orange County buyer leads" },
      { href: "/guides/san-diego-real-estate-leads", label: "San Diego buyer leads" },
      { href: "/guides/real-estate-buyer-lead-email-templates", label: "Email templates for buyer leads" },
      { href: "/guides/real-estate-cold-calling-laws", label: "Cold calling laws: TCPA and Do Not Call" },
      { href: "/tools/california-transfer-tax-calculator", label: "California transfer tax calculator" },
      { href: "/tools/real-estate-commission-split-calculator", label: "Commission split calculator" },
    ],
  },
  uk: {
    heading: "UK guides & tools",
    intro: "How UK agents find serious buyers, and how to work this file once you have it:",
    links: [
      { href: "/guides/uk-property-buyer-leads", label: "How to get property buyer leads in the UK" },
      { href: "/guides/real-estate-cold-calling-scripts", label: "Cold calling scripts and the TPS rules" },
      { href: "/guides/real-estate-lead-conversion-rate", label: "Realistic lead conversion rates" },
      { href: "/tools/real-estate-lead-roi-calculator", label: "Lead ROI calculator" },
    ],
  },
  dubai: {
    heading: "Dubai guides & tools",
    intro: "How Dubai brokers find serious buyers, and how to work this file once you have it:",
    links: [
      { href: "/guides/how-to-find-property-buyers-in-dubai", label: "How to find property buyers in Dubai" },
      { href: "/guides/dubai-real-estate-cold-calling-rules", label: "Dubai cold calling rules: Circular 02-2026" },
      { href: "/guides/where-to-buy-real-estate-leads", label: "Where to buy real estate leads" },
      { href: "/tools/dubai-dld-fees-calculator", label: "Dubai DLD fees calculator" },
    ],
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

// Countries we sell into, for the Offer's shipping and return-policy schema.
const SCHEMA_COUNTRIES = [...new Set(MARKET_ORDER.map((key) => MARKETS[key].schemaCountry))];

// Any slug outside PRODUCTS is a 404 rather than a runtime-rendered page.
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) return {};

  return pageMetadata({
    title: product.seo.title,
    description: product.seo.description,
    path: `/products/${product.slug}`,
    keywords: product.seo.keywords,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  const market = getMarket(product);
  const faqs = getFaqs(product);
  const isBuyer = product.type === "buyer";
  const marketLinks = isBuyer ? MARKET_LINKS[product.market] : undefined;
  // A review that matches what is on the page: owners, Dubai buyers, or the general one.
  const testimonial =
    product.type === "owner" ? TESTIMONIALS[0] : product.market === "dubai" ? TESTIMONIALS[1] : TESTIMONIALS[2];

  const guide = getGuideForProduct(product.slug);
  const others = PRODUCTS.filter((p) => p.slug !== product.slug);
  // QR codes are drawn at build time; only plain data goes to the client.
  const cryptoWallets = await Promise.all(
    CRYPTO_WALLETS.map(async ({ id, coin, network, address, stablecoin }) => ({
      id,
      coin,
      network,
      address,
      stablecoin,
      qrSvg: await QRCode.toString(address, { type: "svg", margin: 1, errorCorrectionLevel: "M" }),
    }))
  );
  const url = `${SITE_URL}/products/${product.slug}`;

  return (
    <>
      {/* Meta Pixel Trackers */}
      <MetaPixelTracker
        event="ViewContent"
        parameters={{
          content_name: product.name,
          content_category: "Databases",
          value: product.price,
          currency: "USD",
        }}
      />
      <MetaPixelTracker
        event="InitiateCheckout"
        parameters={{
          value: product.price,
          currency: "USD",
          content_name: product.name,
        }}
      />

      <GaEvent
        name="view_item"
        params={{
          currency: "USD",
          value: product.price,
          items: [
            {
              item_id: product.slug,
              item_name: product.name,
              item_category: isBuyer ? "Buyer leads" : "Owner database",
              item_category2: market.name,
              price: product.price,
            },
          ],
        }}
      />

      {/* Header */}
      <section className="theme-tint relative overflow-hidden border-b border-line">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="brand-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container relative pt-32 pb-14 md:pt-40 md:pb-16">
          <Link href="/products" className="inline-flex items-center text-sm text-stone transition-colors hover:text-ivory">
            <ArrowLeft className="mr-1.5 h-4 w-4" /> All datasets
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Badge variant="primary">{market.label}</Badge>
            <Badge>{isBuyer ? "Buyer leads" : "Owner database"}</Badge>
            <Badge>
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-brand" />
              {product.version}
            </Badge>
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-4xl leading-[1.05] text-ivory md:text-6xl">
            {product.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand">{product.shortDescription}</p>

          <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {product.stats.map((stat) => (
              <div key={stat.label} className="bg-ink-2 px-5 py-4">
                <dt className="text-xs text-stone">{stat.label}</dt>
                <dd className="stat-number mt-1 font-display text-2xl text-ivory">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PaymentMethodProvider>
      <div className="container py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="min-w-0 space-y-14 lg:col-span-7 xl:col-span-8">
            <div>
              <h2 className="eyebrow">{product.shortName} overview</h2>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-sand">{product.description}</p>
            </div>

            <div>
              <h2 className="eyebrow">What&apos;s included</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-[0.9375rem] text-sand">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand/15">
                      <Check className="h-3 w-3 text-brand" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="eyebrow">{product.shortName} sample</h2>
              <div className="mt-6">
                <SheetPreview products={[product]} />
              </div>

              {/* Free sample: the low-commitment step for visitors not ready to buy */}
              <div
                id="sample"
                className="mt-6 grid scroll-mt-28 gap-8 rounded-3xl border border-brand/25 bg-brand/[0.05] p-7 md:grid-cols-2 md:p-8"
              >
                <div>
                  <div className="inline-flex rounded-full bg-brand/10 px-3 py-1 text-[0.6875rem] font-bold tracking-[0.14em] text-brand-pale">
                    FREE · NO CARD NEEDED
                  </div>
                  <h3 className="mt-4 font-display text-2xl leading-tight text-ivory">
                    Check real records before you buy
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-sand">
                    Get a free sample of the {product.name}: real records from the {product.version} file, in
                    the same Excel layout as the full dataset. Contact details come with the full file.
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm text-sand">
                    {["Sent to your WhatsApp", "Usually within a few hours", "No payment or card details"].map(
                      (point) => (
                        <li key={point} className="flex items-center gap-2.5">
                          <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-brand/15">
                            <Check className="h-2.5 w-2.5 text-brand" strokeWidth={3.5} />
                          </span>
                          {point}
                        </li>
                      )
                    )}
                  </ul>
                </div>
                <SampleRequestForm product={product} source="product" />
              </div>
            </div>

            {/* Areas Covered — market focus for SEO & targeting */}
            <div>
              <h2 className="eyebrow">Key {market.name} areas covered</h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {market.areas.map((area) => {
                  const slug = product.type === "owner" ? communityGuideSlug(area) : undefined;
                  const chip = "rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-sand";
                  return slug ? (
                    <Link
                      key={area}
                      href={`/guides/${slug}`}
                      className={`${chip} transition-colors hover:border-brand/40 hover:text-ivory`}
                    >
                      {area}
                    </Link>
                  ) : (
                    <span key={area} className={chip}>
                      {area}
                    </span>
                  );
                })}
                <span className="rounded-full px-3.5 py-1.5 text-sm text-stone">{market.areasMore}</span>
              </div>
              <p className="mt-4 text-sm text-stone">{market.areasNote}</p>
            </div>

            {product.type === "owner" && product.market === "dubai" && (
              <div>
                <h2 className="eyebrow">Dubai property owners by community</h2>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-sand">
                  Who owns in each community and how to win their listings. Start with the{" "}
                  <Link href={`/guides/${FEATURED_COMMUNITY_LINKS[0].slug}`} className="text-brand underline underline-offset-4 hover:text-brand-pale">
                    {FEATURED_COMMUNITY_LINKS[0].name} property owners
                  </Link>{" "}
                  and{" "}
                  <Link href={`/guides/${FEATURED_COMMUNITY_LINKS[1].slug}`} className="text-brand underline underline-offset-4 hover:text-brand-pale">
                    {FEATURED_COMMUNITY_LINKS[1].name} property owners
                  </Link>{" "}
                  guides, or pick your area:
                </p>
                <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {[
                    ...FEATURED_COMMUNITY_LINKS,
                    ...DUBAI_COMMUNITY_LINKS.filter((c) => !FEATURED_COMMUNITY_LINKS.includes(c)),
                  ].map((community) => (
                    <li key={community.slug}>
                      <Link
                        href={`/guides/${community.slug}`}
                        className="text-sm text-brand underline-offset-4 hover:text-brand-pale hover:underline"
                      >
                        {community.name} property owners
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {marketLinks && (
              <div>
                <h2 className="eyebrow">{marketLinks.heading}</h2>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-sand">{marketLinks.intro}</p>
                <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {marketLinks.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-brand underline-offset-4 hover:text-brand-pale hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.guide && (
              <article className="legal border-t border-line pt-4">
                {product.guide.map((section) => (
                  <section key={section.heading}>
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </section>
                ))}
                {guide && (
                  <p>
                    Read our full guide:{" "}
                    <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>.
                  </p>
                )}
              </article>
            )}
          </div>

          {/* Purchase card */}
          <aside id="buy" className="order-first min-w-0 scroll-mt-24 lg:order-none lg:col-span-5 xl:col-span-4">
            <div className="glass brand-frame sticky top-28 rounded-3xl p-7">
              <div className="text-xs tracking-[0.18em] text-stone">ONE-TIME PAYMENT</div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="stat-number font-display text-5xl text-ivory">${product.price.toLocaleString()}</span>
                <span className="text-sm text-stone">USD</span>
              </div>
              <div className="mt-3 mb-7 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                  {getUnitPriceLabel(product)}
                </span>
                <span className="text-xs text-stone">No subscription</span>
              </div>

              <PaymentChooser product={product} />

              {isBuyer && (
                <Link
                  href={`${STARTER_PACK.path}?dataset=${product.slug}`}
                  className="mt-4 block rounded-2xl border border-brand/25 bg-brand/[0.05] p-4 text-sm leading-relaxed text-sand transition-colors hover:border-brand/50"
                >
                  <span className="font-semibold text-ivory">Only work one area?</span> Get up to{" "}
                  {STARTER_PACK.leads} buyers for it for ${STARTER_PACK.price}.{" "}
                  <span className="font-semibold text-brand">See the starter pack →</span>
                </Link>
              )}

              <a
                href={questionWhatsappUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block text-center text-sm font-semibold text-brand hover:text-brand-pale"
              >
                Have a question first? Ask us on WhatsApp →
              </a>

              <div className="mt-7 space-y-3 border-t border-line pt-6 text-sm">
                {[
                  { icon: Zap, text: "Delivered within 10 minutes" },
                  { icon: FileSpreadsheet, text: "CRM-ready Excel (.xlsx)" },
                  { icon: ShieldCheck, text: "7-day quality guarantee" },
                  { icon: Lock, text: "Card via a secure link, or crypto directly" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3 text-sand">
                    <item.icon className="h-4 w-4 text-brand" /> {item.text}
                  </div>
                ))}
              </div>

              <figure className="mt-6 rounded-2xl bg-brand/[0.06] p-5">
                <blockquote className="text-sm leading-relaxed text-sand">&ldquo;{testimonial.quote}&rdquo;</blockquote>
                <figcaption className="mt-3 text-xs text-stone">
                  <span className="font-semibold text-ivory">{testimonial.name}</span> · {testimonial.role}
                </figcaption>
              </figure>
            </div>
          </aside>
        </div>
      </div>

      {/* Direct crypto payment */}
      <CryptoSection>
        <div className="container">
          <SectionHeading
            eyebrow="Pay with crypto"
            title={
              <>
                Pay now, get the file <em className="text-brand-gradient">in 10 minutes.</em>
              </>
            }
            description={`Send ${product.price.toLocaleString("en-US")} USDT (or the same value in BTC, ETH or SOL) to the address below, then attach a screenshot of the payment. We check it and email you the ${product.name}.`}
            className="mb-10"
          />
          <CryptoCheckout product={product} wallets={cryptoWallets} />
        </div>
      </CryptoSection>
      </PaymentMethodProvider>

      {/* How it works */}
      <section className="section border-t border-line bg-ink-2">
        <div className="container">
          <SectionHeading eyebrow="How it works" title="From order to Excel file in three steps." align="center" className="mb-14" />
          <HowItWorks />
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-line">
        <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Questions" title={`${product.shortName} FAQ`} />
          <FaqList faqs={faqs} />
        </div>
      </section>

      {/* Cross-sell: other datasets */}
      {others.length > 0 && (
        <section className="section border-t border-line">
          <div className="container">
            <SectionHeading eyebrow="Explore more" title="Other real estate datasets" className="mb-12" />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {others.slice(0, 3).map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <MobileBuyBar price={product.price} label={product.shortName} questionHref={questionWhatsappUrl(product)} />
      <ExitPrompt productName={product.name} whatsappHref={questionWhatsappUrl(product)} />

      {/* Structured data for rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Product",
                "@id": `${url}#product`,
                name: product.name,
                description: product.seo.description,
                url,
                sku: product.slug,
                image: `${url}/opengraph-image`,
                category: isBuyer ? "Real Estate Buyer Leads" : "Real Estate Owner Database",
                brand: { "@type": "Brand", name: SITE_NAME },
                offers: {
                  "@type": "Offer",
                  url,
                  price: product.price,
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                  seller: { "@id": `${SITE_URL}/#organization` },
                  // Digital download: free, same-day "shipping" to every market we sell in.
                  shippingDetails: {
                    "@type": "OfferShippingDetails",
                    shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "USD" },
                    shippingDestination: SCHEMA_COUNTRIES.map((country) => ({
                      "@type": "DefinedRegion",
                      addressCountry: country,
                    })),
                    deliveryTime: {
                      "@type": "ShippingDeliveryTime",
                      handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
                      transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
                    },
                  },
                  // Mirrors /refund-policy: refund requests within 7 days of delivery.
                  hasMerchantReturnPolicy: {
                    "@type": "MerchantReturnPolicy",
                    applicableCountry: SCHEMA_COUNTRIES,
                    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
                    merchantReturnDays: 7,
                    returnFees: "https://schema.org/FreeReturn",
                    merchantReturnLink: `${SITE_URL}/refund-policy`,
                  },
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                  { "@type": "ListItem", position: 2, name: "Datasets", item: `${SITE_URL}/products` },
                  { "@type": "ListItem", position: 3, name: product.name, item: url },
                ],
              },
              faqPageSchema(faqs),
            ],
          }),
        }}
      />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { PRODUCTS } from "@/lib/constants";
import { GUIDES } from "@/lib/guides";
import { SITE_URL, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Real Estate Lead Generation Guides for Brokers | 2026",
  description:
    "Practical guides for brokers: Dubai's 2026 cold calling ban, finding property owners, what real estate leads cost, and where to buy them.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guides"
        title={
          <>
            Find owners. Win buyers. <em className="text-brand-gradient">Close more.</em>
          </>
        }
        description="Practical, market-by-market playbooks for real estate brokers and agents on sourcing listings and buyers."
      />

      <section className="container py-16 md:py-20">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-brand/40 md:p-8"
            >
              <div className="text-xs text-stone">{guide.readingMinutes} min read</div>
              <h2 className="mt-4 font-display text-2xl leading-tight text-ivory">{guide.title}</h2>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-sand">{guide.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-brand group-hover:text-brand-pale">
                Read the guide <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container pb-16 md:pb-20">
        <h2 className="font-display text-3xl text-ivory">The data behind the guides</h2>
        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-sand">
          One-time purchase, no subscription. US agents can compare both files on the{" "}
          <Link href="/usa-buyer-leads" className="text-brand underline-offset-4 hover:text-brand-pale hover:underline">
            USA buyer leads
          </Link>{" "}
          page.
        </p>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {PRODUCTS.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/products/${product.slug}`}
                className="flex h-full items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 text-ivory transition-colors hover:border-brand/40"
              >
                <span>{product.name}</span>
                <span className="whitespace-nowrap text-sm font-semibold text-brand">
                  ${product.price.toLocaleString("en-US")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container pb-16 md:pb-20">
        <Link
          href="/tools"
          className="group flex flex-col justify-between gap-4 rounded-3xl border border-brand/25 bg-brand/[0.05] p-7 transition-colors hover:border-brand/50 md:flex-row md:items-center md:p-8"
        >
          <div>
            <h2 className="font-display text-2xl text-ivory">Free calculators for brokers</h2>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-sand">
              Dubai DLD fees, Florida doc stamps, California transfer tax, commission and lead ROI. No sign-up
              needed.
            </p>
          </div>
          <span className="whitespace-nowrap text-sm font-semibold text-brand group-hover:text-brand-pale">
            Open the free tools →
          </span>
        </Link>
      </section>

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Real estate lead generation guides",
            itemListElement: GUIDES.map((guide, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: guide.title,
              url: `${SITE_URL}/guides/${guide.slug}`,
            })),
          }),
        }}
      />
    </>
  );
}

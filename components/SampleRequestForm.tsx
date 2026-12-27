"use client";

import { useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Check, Loader2, Lock } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HoneypotField } from "@/components/HoneypotField";
import { PRODUCTS, type Product } from "@/lib/constants";
import { trackGaEvent } from "@/lib/gtag";
import { HONEYPOT_FIELD } from "@/lib/honeypot";
import { trackMetaEvent } from "@/lib/metaPixel";
import {
  MARKET_COUNTRY,
  countryOptions,
  dialCode,
  flag,
  formatInternational,
  isCountryCode,
  toInternational,
  type CountryCode,
} from "@/lib/phone";
import { sampleSchema } from "@/lib/sample-schema";
import { cn } from "@/lib/utils";
import { sampleWhatsappUrl } from "@/lib/whatsapp";

// The query string doesn't change while the form is mounted.
const subscribeToNothing = () => () => {};

interface SampleRequestFormProps {
  /** Fix the dataset (product pages). Omit to let the visitor choose. */
  product?: Product;
  /** Datasets to choose from when none is fixed. Defaults to all of them. */
  products?: readonly Product[];
  /** Where the form sits, for analytics: "hero", "product", "free-sample"… */
  source: string;
}

type Channel = "whatsapp" | "email";

/**
 * Free-sample request: the lowest-commitment step on the site. The visitor
 * leaves a WhatsApp number or an email address, and the team sends the sample
 * there by hand. Few US agents use WhatsApp, so email is preselected for the
 * US datasets and for visitors in the US. The country code is preselected from
 * the visitor's IP, so they only type their own number.
 */
export function SampleRequestForm({ product: fixedProduct, products = PRODUCTS, source }: SampleRequestFormProps) {
  const id = useId();
  const [chosen, setChosen] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  // The sample went out by itself, rather than being sent by the team later.
  const [delivered, setDelivered] = useState(false);
  const [whatsapp, setWhatsapp] = useState("");
  // Country picked by the visitor, and the one their IP points to.
  const [pickedCountry, setPickedCountry] = useState<CountryCode | null>(null);
  const [ipCountry, setIpCountry] = useState<CountryCode | null>(null);
  // Country names come from the runtime's Intl data, which differs between the
  // server and browsers: build the full list in the browser only, and render
  // just the selected code on the server so hydration matches.
  const hydrated = useSyncExternalStore(subscribeToNothing, () => true, () => false);
  const countries = useMemo(() => (hydrated ? countryOptions() : []), [hydrated]);
  const [loading, setLoading] = useState(false);
  const [pickedChannel, setPickedChannel] = useState<Channel | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  // Links such as /free-sample?dataset=miami-buyer-leads preselect a dataset.
  // Read on the client only, so the page itself stays static.
  const linked = useSyncExternalStore(
    subscribeToNothing,
    () => new URLSearchParams(window.location.search).get("dataset"),
    () => null
  );

  const product =
    fixedProduct ??
    products.find((p) => p.slug === (chosen ?? linked)) ??
    products[0];
  const slug = product.slug;
  // Until the IP lookup answers (and wherever it can't), assume the dataset's market.
  const country = pickedCountry ?? ipCountry ?? MARKET_COUNTRY[product.market];
  const channel: Channel =
    pickedChannel ?? (MARKET_COUNTRY[product.market] === "US" || ipCountry === "US" ? "email" : "whatsapp");
  const byEmail = channel === "email";

  useEffect(() => {
    let active = true;
    fetch("/api/geo")
      .then((response) => response.json())
      .then(({ country: detected }) => {
        if (active && isCountryCode(detected)) setIpCountry(detected);
      })
      // Without a lookup the market's country stays selected.
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Clear an error left over from an earlier attempt.
    toast.dismiss();
    const honeypot = String(new FormData(e.currentTarget).get(HONEYPOT_FIELD) ?? "");

    // Only what the chosen channel shows is sent: a number typed before
    // switching to email is left out.
    const international = byEmail ? "" : toInternational(whatsapp, country);
    if (international === null) {
      toast.error(`Please check your WhatsApp number for ${dialCode(country)}.`);
      return;
    }

    const validation = sampleSchema.safeParse({ whatsapp: international, email, product: slug });
    if (!validation.success) {
      const firstError = Object.values(validation.error.flatten().fieldErrors)[0]?.[0];
      toast.error(firstError || "Please check your details and try again.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/sample", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validation.data, [HONEYPOT_FIELD]: honeypot }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to send. Please try again.");
      }

      setDelivered(result.delivered === true);
      setSentTo(
        validation.data.whatsapp ? formatInternational(validation.data.whatsapp) : validation.data.email || ""
      );

      // Skipped for bots that filled the honeypot, so they don't inflate conversions.
      if (!honeypot) {
        trackGaEvent("generate_lead", {
          lead_source: "free_sample",
          form_location: source,
          sample_channel: channel,
          item_id: product.slug,
          item_name: product.name,
        });
        trackMetaEvent("Lead", { content_name: product.name, content_category: "Free sample" });
      }
    } catch (error) {
      console.error("Sample request error:", error);
      toast.error(
        (error instanceof Error && error.message) ||
          "Something went wrong. Please email us or message us on WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  if (sentTo) {
    return (
      <div className="text-center" role="status">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand/15">
          <Check className="h-6 w-6 text-brand" strokeWidth={3} />
        </div>
        <div className="mt-4 font-display text-xl text-ivory">
          {delivered ? "Check your inbox" : "Sample requested"}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-sand">
          {delivered
            ? `We've emailed your ${product.shortName} sample to `
            : `We'll send your ${product.shortName} sample ${byEmail ? "by email" : "on WhatsApp"} to `}
          <strong className="text-ivory">{sentTo}</strong>
          {delivered ? "." : ", usually within a few hours."}
          {byEmail && " Please check your spam folder too."}
        </p>
        <a
          href={sampleWhatsappUrl(product)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGaEvent("chat_click", { channel: "whatsapp", page_path: `sample:${source}` })}
          className={buttonVariants({ className: "mt-5 w-full" })}
        >
          {delivered ? "Questions? Message us on WhatsApp" : "Want it now? Message us on WhatsApp"} <ArrowRight className="h-4 w-4" />
        </a>
        <Link
          href={`/products/${product.slug}`}
          className="mt-4 inline-block text-sm font-semibold text-brand hover:text-brand-pale"
        >
          See the full dataset · ${product.price.toLocaleString()} →
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-3.5" noValidate>
      <HoneypotField />

      {!fixedProduct && (
        <div>
          <Label htmlFor={`${id}-dataset`} className="mb-2 block text-xs">
            Dataset
          </Label>
          <select
            id={`${id}-dataset`}
            value={slug}
            onChange={(e) => setChosen(e.target.value)}
            disabled={loading}
            className="input h-11 py-0 text-sm"
          >
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <fieldset>
        <legend className="mb-2 block text-xs font-medium text-ivory">Send it by</legend>
        <div className="grid grid-cols-2 gap-2">
          {(["email", "whatsapp"] as const).map((option) => (
            <label
              key={option}
              className={cn(
                "flex h-11 cursor-pointer items-center justify-center rounded-xl border text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand",
                channel === option
                  ? "border-brand bg-brand/10 text-ivory"
                  : "border-line-strong text-sand hover:border-brand/50"
              )}
            >
              <input
                type="radio"
                name={`${id}-channel`}
                value={option}
                checked={channel === option}
                onChange={() => setPickedChannel(option)}
                disabled={loading}
                className="sr-only"
              />
              {option === "email" ? "Email" : "WhatsApp"}
            </label>
          ))}
        </div>
      </fieldset>

      {!byEmail && (
        <>
          <div>
            <Label htmlFor={`${id}-country`} className="mb-2 block text-xs">
              Your country
            </Label>
            <select
              id={`${id}-country`}
              data-country-select
              value={country}
              onChange={(e) => isCountryCode(e.target.value) && setPickedCountry(e.target.value)}
              disabled={loading}
              className="input h-11 py-0 text-sm"
            >
              {countries.length === 0 ? (
                <option value={country}>
                  {flag(country)} {dialCode(country)}
                </option>
              ) : (
                countries.map((option) => (
                  <option key={option.code} value={option.code}>
                    {option.label}
                  </option>
                ))
              )}
            </select>
            {ipCountry && !pickedCountry && (
              <p className="mt-1.5 text-xs text-stone">Picked from your location. Change it if it&apos;s wrong.</p>
            )}
          </div>

          <div>
            <Label htmlFor={`${id}-whatsapp`} className="mb-2 block text-xs">
              WhatsApp number <span className="text-brand">*</span>
            </Label>
            <div className="relative">
              <span
                data-country-code
                className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm text-stone"
              >
                {dialCode(country)}
              </span>
              <Input
                id={`${id}-whatsapp`}
                type="tel"
                inputMode="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="Your number"
                required
                autoComplete="tel-national"
                disabled={loading}
                style={{ paddingLeft: `${1.6 + dialCode(country).length * 0.55}rem` }}
              />
            </div>
          </div>
        </>
      )}

      <div>
        <Label htmlFor={`${id}-email`} className="mb-2 block text-xs">
          Email address{" "}
          {byEmail ? (
            <span className="text-brand">*</span>
          ) : (
            <span className="font-normal text-stone">(optional)</span>
          )}
        </Label>
        <Input
          id={`${id}-email`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          autoComplete="email"
          required={byEmail}
          disabled={loading}
        />
      </div>

      <Button type="submit" disabled={loading} className="w-full" size="lg">
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            {byEmail ? "Email me the sample" : "Send the sample to my WhatsApp"} <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>

      <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-[0.6875rem] text-stone">
        <Lock className="h-3 w-3 flex-shrink-0" />
        No payment, no card. Sent {byEmail ? "by email" : "on WhatsApp"}, usually within a few hours.
      </p>
    </form>
  );
}

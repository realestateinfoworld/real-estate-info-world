"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { ArrowRight, Check, Loader2, Lock } from "lucide-react";
import { toast } from "sonner";
import { HoneypotField } from "@/components/HoneypotField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MARKETS } from "@/lib/constants";
import { trackGaEvent } from "@/lib/gtag";
import { HONEYPOT_FIELD } from "@/lib/honeypot";
import { trackMetaEvent } from "@/lib/metaPixel";
import {
  OTHER_AREA,
  STARTER_PACK,
  STARTER_PRODUCTS,
  starterAreaLabel,
  starterAreas,
  starterPackSchema,
  starterWhatsappUrl,
} from "@/lib/starter-pack";

// The query string doesn't change while the form is mounted.
const subscribeToNothing = () => () => {};

/** Starter pack request: market, area and an email address. No payment is taken here. */
export function StarterPackForm() {
  const id = useId();
  const [chosenMarket, setChosenMarket] = useState<string | null>(null);
  const [chosenArea, setChosenArea] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  // Links such as /starter-pack?dataset=buyer-leads preselect a market. Read
  // on the client only, so the page itself stays static.
  const linked = useSyncExternalStore(
    subscribeToNothing,
    () => new URLSearchParams(window.location.search).get("dataset"),
    () => null
  );

  const product = STARTER_PRODUCTS.find((p) => p.slug === (chosenMarket ?? linked)) ?? STARTER_PRODUCTS[0];
  const areas = starterAreas(product);
  const area = chosenArea && areas.includes(chosenArea) ? chosenArea : areas[0];
  const label = starterAreaLabel(product, area);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.dismiss();
    const honeypot = String(new FormData(e.currentTarget).get(HONEYPOT_FIELD) ?? "");

    const validation = starterPackSchema.safeParse({ email, product: product.slug, area });
    if (!validation.success) {
      const firstError = Object.values(validation.error.flatten().fieldErrors)[0]?.[0];
      toast.error(firstError || "Please check your details and try again.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/starter-pack", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validation.data, [HONEYPOT_FIELD]: honeypot }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to send. Please try again.");
      }

      setSentTo(validation.data.email);
      // Skipped for bots that filled the honeypot, so they don't inflate conversions.
      if (!honeypot) {
        trackGaEvent("generate_lead", {
          currency: "USD",
          value: STARTER_PACK.price,
          lead_source: "starter_pack",
          item_id: `starter-${product.slug}`,
          item_name: `${STARTER_PACK.name}: ${label}`,
        });
        trackMetaEvent("Lead", { content_name: STARTER_PACK.name, value: STARTER_PACK.price, currency: "USD" });
      }
    } catch (error) {
      console.error("Starter pack request error:", error);
      toast.error(
        (error instanceof Error && error.message) ||
          "Something went wrong. Please email us or message us on WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappLink = (
    <a
      href={starterWhatsappUrl(product, area)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackGaEvent("chat_click", { channel: "whatsapp", page_path: "starter-pack" })}
      className="block py-1 text-center text-sm font-semibold text-brand hover:text-brand-pale"
    >
      Ask on WhatsApp instead →
    </a>
  );

  if (sentTo) {
    return (
      <div className="text-center" role="status">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand/15">
          <Check className="h-6 w-6 text-brand" strokeWidth={3} />
        </div>
        <div className="mt-4 font-display text-xl text-ivory">Request received</div>
        <p className="mt-2 mb-4 text-sm leading-relaxed text-sand">
          {area === OTHER_AREA ? (
            <>
              Next, tell us your area: reply to the email we just sent to <strong className="text-ivory">{sentTo}</strong>.
            </>
          ) : (
            <>
              We&apos;ll count the buyers for <strong className="text-ivory">{label}</strong> and email the number to{" "}
              <strong className="text-ivory">{sentTo}</strong>, usually within a few hours.
            </>
          )}{" "}
          Please check your spam folder too.
        </p>
        {whatsappLink}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-4" noValidate>
      <HoneypotField />

      <div>
        <Label htmlFor={`${id}-market`} className="mb-2 block text-xs">
          Market
        </Label>
        <select
          id={`${id}-market`}
          value={product.slug}
          onChange={(e) => {
            setChosenMarket(e.target.value);
            setChosenArea(null);
          }}
          disabled={loading}
          className="input h-11 py-0 text-sm"
        >
          {STARTER_PRODUCTS.map((p) => (
            <option key={p.slug} value={p.slug}>
              {MARKETS[p.market].label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <Label htmlFor={`${id}-area`} className="mb-2 block text-xs">
          Area
        </Label>
        <select
          id={`${id}-area`}
          value={area}
          onChange={(e) => setChosenArea(e.target.value)}
          disabled={loading}
          className="input h-11 py-0 text-sm"
        >
          {areas.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <Label htmlFor={`${id}-email`} className="mb-2 block text-xs">
          Email address <span className="text-brand">*</span>
        </Label>
        <Input
          id={`${id}-email`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          autoComplete="email"
          required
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
            Check my area <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-stone">
        <Lock className="h-3 w-3 flex-shrink-0" />
        No payment now. We send the number of buyers first.
      </p>
      {whatsappLink}
    </form>
  );
}

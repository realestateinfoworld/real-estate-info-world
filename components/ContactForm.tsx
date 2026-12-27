"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { contactSchema, type ContactTopic } from "@/lib/contact-schema";
import { trackMetaEvent } from "@/lib/metaPixel";
import { trackGaEvent } from "@/lib/gtag";
import { HONEYPOT_FIELD } from "@/lib/honeypot";
import { HoneypotField } from "@/components/HoneypotField";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  /** Set on pages about one thing; it goes in the team's email and in analytics. */
  topic?: ContactTopic;
  companyLabel?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
  messageRows?: number;
}

export function ContactForm({
  topic,
  companyLabel = "Company / agency",
  messageLabel = "How can we help?",
  messagePlaceholder,
  submitLabel = "Send message",
  messageRows = 5,
}: ContactFormProps) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const honeypot = String(new FormData(form).get(HONEYPOT_FIELD) ?? "");

    const validation = contactSchema.safeParse({
      ...Object.fromEntries(new FormData(form)),
      topic,
    });

    if (!validation.success) {
      const firstError = Object.values(validation.error.flatten().fieldErrors)[0]?.[0];
      toast.error(firstError || "Please fill out all required fields correctly.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validation.data, [HONEYPOT_FIELD]: honeypot }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to send. Please try again.");
      }

      toast.success("Thank you. We'll reply within a few hours.");

      // Track Contact event
      if (!honeypot) {
        trackMetaEvent("Contact");
        trackGaEvent("generate_lead", { lead_source: topic ?? "contact_form" });
      }
      form.reset();
    } catch (error) {
      console.error("Contact submission error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please contact us on WhatsApp or by email."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative space-y-5" noValidate>
      <HoneypotField />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" autoComplete="name" required disabled={loading} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input id="email" type="email" name="email" autoComplete="email" required disabled={loading} />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="company">{companyLabel} <span className="text-stone">(optional)</span></Label>
        <Input id="company" name="company" autoComplete="organization" disabled={loading} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">{messageLabel}</Label>
        <textarea
          id="message"
          name="message"
          required
          rows={messageRows}
          placeholder={messagePlaceholder}
          disabled={loading}
          className={cn("input resize-y", messageRows >= 5 && "min-h-[140px]")}
        />
      </div>
      <Button type="submit" size="lg" disabled={loading} className="w-full">
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </form>
  );
}

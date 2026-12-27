"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { trackGaEvent } from "@/lib/gtag";

const SEEN_KEY = "exit-prompt-seen";

/**
 * One gentle "before you go" prompt per visit on a dataset page, offering a
 * WhatsApp chat for questions. On desktop it opens when the pointer leaves
 * through the top of the window; on phones, after 45 seconds on the page.
 */
export function ExitPrompt({ productName, whatsappHref }: { productName: string; whatsappHref: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    if (seen) return;

    const show = () => {
      // Not while the buyer is already paying or after they chose a method.
      if (document.getElementById("pay-crypto")) return;
      setOpen(true);
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      trackGaEvent("exit_prompt_shown", { item_name: productName });
      cleanup();
    };

    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) show();
    };
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const timer = coarse ? window.setTimeout(show, 45_000) : undefined;
    if (!coarse) document.addEventListener("mouseout", onLeave);

    function cleanup() {
      document.removeEventListener("mouseout", onLeave);
      if (timer) window.clearTimeout(timer);
    }
    return cleanup;
  }, [productName]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-end justify-center bg-ink/60 p-4 backdrop-blur-sm sm:items-center"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-prompt-title"
        className="relative w-full max-w-md rounded-3xl border border-line bg-surface p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-2 text-stone hover:text-ivory"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="text-xs font-semibold tracking-[0.16em] text-brand-pale">BEFORE YOU GO</div>
        <h2 id="exit-prompt-title" className="mt-3 font-display text-2xl leading-tight text-ivory">
          Any questions about the {productName}?
        </h2>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-sand">
          Ask us on WhatsApp about coverage, the columns in the file or payment. A real person answers, and the
          full file is emailed within 10 minutes of payment.
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            trackGaEvent("chat_click", { channel: "whatsapp", source: "exit_prompt", item_name: productName });
            setOpen(false);
          }}
          className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-white hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
        </a>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mt-3 w-full text-center text-sm text-stone hover:text-ivory"
        >
          Not now
        </button>
      </div>
    </div>
  );
}

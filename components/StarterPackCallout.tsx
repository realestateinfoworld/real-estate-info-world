import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { STARTER_PACK } from "@/lib/starter-pack";
import { cn } from "@/lib/utils";

/** Points agents who don't want a whole file yet to the one-area starter pack. */
export function StarterPackCallout({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 rounded-3xl border border-brand/25 bg-brand/[0.05] p-7 md:flex-row md:items-center md:justify-between md:p-8",
        className
      )}
    >
      <div className="max-w-2xl">
        <h3 className="font-display text-2xl leading-tight text-ivory">
          Only work one area? Start with ${STARTER_PACK.price}.
        </h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-sand">
          Up to {STARTER_PACK.leads} buyers looking in the area you choose, with the same columns as the full file. We
          tell you how many we have before you pay, and take the ${STARTER_PACK.price} off if you buy the full file for
          that market later.
        </p>
      </div>
      <Link href={STARTER_PACK.path} className={buttonVariants({ size: "lg", className: "flex-shrink-0" })}>
        Choose your area <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

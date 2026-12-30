import { NextRequest, NextResponse } from "next/server";
import { dubaiTimestamp, sendNotification, sendStarterPackConfirmation } from "@/lib/email";
import { isHoneypotFilled } from "@/lib/honeypot";
import { clientIp, isRateLimited } from "@/lib/rate-limit";
import { STARTER_PACK, STARTER_PRODUCTS, starterAreaLabel, starterPackSchema } from "@/lib/starter-pack";

/**
 * Starter pack request. Nothing is charged here: the team counts the buyers
 * for the area first, then replies with the number and a payment link.
 */
export async function POST(request: NextRequest) {
  try {
    const ip = clientIp(request);
    if (isRateLimited(`starter-pack:${ip}`, 5, 10 * 60 * 1000)) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests. Please wait a few minutes or contact us on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Bot filled the hidden field: answer like a success so it doesn't retry,
    // but send nothing.
    if (isHoneypotFilled(body)) {
      console.warn("[STARTER PACK API] Honeypot triggered, ignoring submission from", ip);
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const parsed = starterPackSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const { area } = parsed.data;
    // The schema only accepts these slugs, so this always resolves.
    const product = STARTER_PRODUCTS.find((p) => p.slug === parsed.data.product)!;
    const label = starterAreaLabel(product, area);

    const notified = await sendNotification({
      subject: `New STARTER PACK order request ($${STARTER_PACK.price}) - ${label}`,
      replyTo: email,
      text: [
        `Someone wants the $${STARTER_PACK.price} starter pack. They have NOT paid yet.`,
        "",
        `1. Filter the ${product.name} file to their area and count the buyers.`,
        `2. Reply to this email (it goes straight to them) with that number and the $${STARTER_PACK.price} payment link.`,
        `3. Fewer than ${STARTER_PACK.leads}? Say so before they pay, and offer the nearest area to make up the number.`,
        `4. After payment, send the Excel file with all the columns of the full file.`,
        `5. If they buy the full ${product.shortName} file later, charge $${(product.price - STARTER_PACK.price).toLocaleString("en-US")} (the $${STARTER_PACK.price} comes off). The normal card link charges the full price, so make a separate link.`,
        "",
        `Area: ${area}`,
        `Cut from: ${product.name}`,
        `Email: ${email}`,
        `Date: ${dubaiTimestamp()}`,
      ].join("\n"),
    });

    // Nobody can answer a request the team never hears about.
    if (!notified) {
      return NextResponse.json(
        {
          success: false,
          error: "We couldn't register your request. Please email us or message us on WhatsApp.",
        },
        { status: 502 }
      );
    }

    // The team already has the request, so a failed confirmation is only logged.
    await sendStarterPackConfirmation({ to: email, product, area });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("[STARTER PACK API] Unexpected error:", err);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}

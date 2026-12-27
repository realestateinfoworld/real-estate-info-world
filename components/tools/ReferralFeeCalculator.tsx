"use client";

import { useState } from "react";
import { CalculatorShell, NumberField, ResultRow, formatMoney, parseNumber } from "@/components/tools/fields";

const percent = (value: string) => Math.min(parseNumber(value), 100) / 100;

/** A US agent-to-agent referral: what the referring and the receiving side each keep. */
export function ReferralFeeCalculator() {
  const [price, setPrice] = useState("500,000");
  const [rate, setRate] = useState("2.5");
  const [referral, setReferral] = useState("25");
  const [referringSplit, setReferringSplit] = useState("70");
  const [receivingSplit, setReceivingSplit] = useState("70");

  const gross = parseNumber(price) * percent(rate);
  const fee = gross * percent(referral);
  const left = gross - fee;

  return (
    <CalculatorShell
      inputs={
        <>
          <NumberField label="Sale price" prefix="$" value={price} onChange={setPrice} />
          <NumberField
            label="Commission on the receiving agent's side"
            suffix="%"
            value={rate}
            onChange={setRate}
            hint="Only the side the referred client is on. Commission is negotiable; this is an example."
          />
          <NumberField
            label="Referral fee"
            suffix="%"
            value={referral}
            onChange={setReferral}
            hint="A share of that commission, not of the sale price. Use the figure in your referral agreement."
          />
          <NumberField
            label="Referring agent's split with their brokerage"
            suffix="%"
            value={referringSplit}
            onChange={setReferringSplit}
          />
          <NumberField
            label="Receiving agent's split with their brokerage"
            suffix="%"
            value={receivingSplit}
            onChange={setReceivingSplit}
          />
        </>
      }
      results={
        <>
          <ResultRow label="Commission on this side" value={formatMoney(gross, "$")} />
          <ResultRow label="Referral fee" value={formatMoney(fee, "$")} strong />
          <ResultRow label="Referring agent takes home" value={formatMoney(fee * percent(referringSplit), "$")} />
          <ResultRow label="Left for the receiving brokerage" value={formatMoney(left, "$")} />
          <ResultRow label="Receiving agent takes home" value={formatMoney(left * percent(receivingSplit), "$")} />
        </>
      }
      note="Before per-deal fees and taxes. Assumes each brokerage applies its normal split after the referral fee; some treat referrals differently, so check your own policy."
    />
  );
}

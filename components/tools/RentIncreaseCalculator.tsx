"use client";

import { useState } from "react";
import { CalculatorShell, NumberField, ResultRow, formatMoney, parseNumber } from "@/components/tools/fields";

/**
 * Dubai rent increase caps (Decree No. 43 of 2013): how far the current rent
 * sits below the average market rent decides the most a landlord may add at
 * renewal.
 */
export function maxIncreasePct(gapPct: number): number {
  if (gapPct <= 10) return 0;
  if (gapPct <= 20) return 5;
  if (gapPct <= 30) return 10;
  if (gapPct <= 40) return 15;
  return 20;
}

/** Most a Dubai landlord may raise the rent at renewal, from the RERA bands. */
export function RentIncreaseCalculator() {
  const [current, setCurrent] = useState("90,000");
  const [average, setAverage] = useState("110,000");

  const currentN = parseNumber(current);
  const averageN = parseNumber(average);
  const gap = averageN > 0 && currentN > 0 ? Math.max(0, ((averageN - currentN) / averageN) * 100) : 0;
  const pct = averageN > 0 && currentN > 0 ? maxIncreasePct(gap) : 0;
  const increase = currentN * (pct / 100);
  const newRent = currentN + increase;

  return (
    <CalculatorShell
      inputs={
        <>
          <NumberField label="Current annual rent" prefix="AED" value={current} onChange={setCurrent} />
          <NumberField
            label="Average market rent for a similar unit"
            prefix="AED"
            value={average}
            onChange={setAverage}
            hint="From the official Dubai Rental Index for the same area, property type and size."
          />
        </>
      }
      results={
        <>
          <ResultRow
            label="Current rent vs. market average"
            value={currentN >= averageN || averageN === 0 ? "At or above average" : `${gap.toFixed(1)}% below`}
          />
          <ResultRow label="Maximum increase allowed" value={`${pct}%`} />
          <ResultRow label="Maximum increase (per year)" value={formatMoney(increase, "AED")} />
          <ResultRow label="Maximum new annual rent" value={formatMoney(newRent, "AED")} strong />
          <ResultRow label="Per month" value={formatMoney(newRent / 12, "AED")} />
        </>
      }
      note="An estimate based on the rent increase bands in Decree No. 43 of 2013. The landlord must give 90 days' written notice before the contract ends. Check the official Rental Index on the Dubai Land Department website or app before agreeing a renewal."
    />
  );
}

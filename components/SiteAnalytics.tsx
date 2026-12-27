"use client";

import { Analytics } from "@vercel/analytics/next";

/** Vercel Web Analytics without automated browsers (navigator.webdriver), so visitor counts are closer to real people. */
export function SiteAnalytics() {
  return <Analytics beforeSend={(event) => (navigator.webdriver ? null : event)} />;
}

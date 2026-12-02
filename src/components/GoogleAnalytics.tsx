"use client";

import Script from "next/script";

/**
 * Google Analytics 4 — FREE, code only.
 *
 * Loads gtag ONLY when NEXT_PUBLIC_GA_MEASUREMENT_ID is set (format
 * G-XXXXXXXXXX). When the env var is empty or unset — which is the case
 * until the owner creates a GA4 property and adds the ID in Vercel — this
 * component renders nothing: no script, no tracking, no build error.
 * Nothing here invents an ID and no data is collected without one.
 */
export default function GoogleAnalytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!measurementId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}');
        `}
      </Script>
    </>
  );
}

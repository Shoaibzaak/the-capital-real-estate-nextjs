import type { Metadata } from "next";
import Link from "next/link";
import { agency, DHA_LOCATION_MAP_URL, DHA_MASTER_PLAN_URL, dhaOfficialMaps } from "@/data/projects";
import { WhatsAppCta } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "DHA Gujranwala Sectors — Official Maps for Every Sector & Zone | The Capital Real Estate",
  description:
    "Every DHA Gujranwala sector and commercial zone, with a link to its official map on dhagwa.com — Sectors A, B, C, D, E, G, J, K, L, M, Q, Executive Block, Rachna Villas and Commercial Zones 1–4. The Capital Real Estate deals across DHA Gujranwala from its office in Commercial Zone 2.",
};

export default function DhaSectorsPage() {
  const dealsHere = dhaOfficialMaps.filter((s) => s.capitalDeals);
  const reference = dhaOfficialMaps.filter((s) => !s.capitalDeals);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">DHA Gujranwala · Official maps</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">DHA sectors — every sector &amp; zone</h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Every sector and commercial zone of DHA Gujranwala, taken from{" "}
        <a
          className="font-bold text-brand-600 hover:underline"
          href={DHA_LOCATION_MAP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          DHA Gujranwala&apos;s official location map page (dhagwa.com)
        </a>
        . Each card links out to that sector&apos;s official map on dhagwa.com — the maps themselves are hosted by
        DHA, and no map image is copied onto this site.
      </p>
      <p className="mt-3 max-w-3xl text-slate-600">
        <strong className="text-slate-900">The Capital Real Estate covers all of DHA Gujranwala</strong> — the
        sectors below are the ones we currently have plots and files in. Every other sector is shown{" "}
        <strong className="text-slate-900">for reference</strong>, so you can find your way around the whole
        of DHA Gujranwala before you ask us about a plot.
      </p>

      {/* Provisional Master Plan — the full DHA map */}
      <section className="mt-8 rounded-2xl bg-brand-600 p-6 text-white shadow-xl ring-1 ring-white/20 md:p-8">
        <p className="text-sm font-bold uppercase tracking-widest text-red-200">Start here — the full map</p>
        <h2 className="mt-2 text-2xl font-extrabold">Provisional Master Plan</h2>
        <p className="mt-2 max-w-3xl text-slate-200">
          DHA&apos;s own master plan for the whole scheme: all sectors, the 200-ft Main Boulevard, the 156-ft,
          150-ft and 100-ft roads, the three GT Road entrances (Northern, Main and Southern), Chenab Gate, the DHA
          Office, ARY Laguna, Rachna Villas and the commercial zones. Opens as a PDF on dhagwa.com.
        </p>
        <a
          href={DHA_MASTER_PLAN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-full bg-white px-6 py-3 font-bold text-brand-700 hover:bg-red-50"
        >
          View the Provisional Master Plan (PDF) →
        </a>
      </section>

      {/* Sectors The Capital deals in */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">DHA sectors — The Capital deals here</h2>
        <p className="mt-2 text-sm text-slate-500">
          The sectors we currently have plots and files in. Ask us for the live rate on any of these.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {dealsHere.map((s) => (
            <div key={s.name} className="rounded-xl border border-brand-600/40 bg-white p-5 shadow-sm ring-1 ring-brand-600/20">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900">{s.name}</h3>
                <span className="shrink-0 rounded-full bg-brand-600 px-3 py-1 text-xs font-black text-white">
                  ★ The Capital deals here
                </span>
              </div>
              <p className="mt-1 text-xs font-bold uppercase tracking-wide text-brand-600">{s.kind}</p>
              <p className="mt-2 text-sm text-slate-600">{s.note}</p>
              <a
                href={s.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-bold text-brand-600 hover:underline"
              >
                {s.mapLabel} →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* All other sectors — for reference */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">All other sectors &amp; zones — for reference</h2>
        <p className="mt-2 text-sm text-slate-500">
          The rest of DHA Gujranwala, from the same official page. We cover the whole scheme — these are
          listed here so you can see every sector and find the right official map.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reference.map((s) => (
            <div key={s.name} className="rounded-xl border bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900">{s.name}</h3>
                <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                  For reference
                </span>
              </div>
              <p className="mt-1 text-xs font-bold uppercase tracking-wide text-brand-600">{s.kind}</p>
              <p className="mt-2 text-sm text-slate-600">{s.note}</p>
              <a
                href={s.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-bold text-brand-600 hover:underline"
              >
                {s.mapLabel} →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Honesty note */}
      <div className="mt-12 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <strong>About these maps.</strong> Sector maps are DHA&apos;s own files on dhagwa.com — they open on
        DHA&apos;s site, not here. Plot sizes and prices are not shown on the official maps;
        for a live rate or to verify a plot, WhatsApp our office {agency.phoneDisplay} before paying anything.
      </div>

      {/* Sources + CTA */}
      <section className="mt-12 rounded-2xl bg-brand-600 px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-extrabold">Want the live rate for a DHA plot or file?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-200">
          Tell us the sector, size and budget and we will check the live market rate and verify allocation, dues and
          transfer status with DHA before you pay anything.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <WhatsAppCta message="Hello The Capital Real Estate, I want the live rate for a DHA Gujranwala plot or file. Please help me." className="px-6" />
          <Link href="/contact" className="rounded-full border-2 border-white px-6 py-3 font-bold text-white">
            Visit the Office
          </Link>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-left text-xs text-slate-300">
          Source: DHA Gujranwala official location map page —{" "}
          <a className="underline" href={DHA_LOCATION_MAP_URL} target="_blank" rel="noopener noreferrer">
            dhagwa.com/Home/LocationMap
          </a>
          . Sector and zone names and map links are as published by DHA; no map image was copied from dhagwa.com.
        </p>
      </section>
    </div>
  );
}

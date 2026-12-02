import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { agency, formatLakh } from "@/data/projects";
import { CHECKED_ON, gujranwalaAreas, gujranwalaSources } from "@/data/gujranwala-areas";

export const metadata: Metadata = {
  title: "All Gujranwala Societies — DHA, DC Colony, Citi Housing & More | The Capital Real Estate",
  description:
    "Property in 7 Gujranwala areas: DHA Gujranwala, DC Colony, Citi Housing, Garden Town, GEPCO Town, Ajwa City and Royal Palm City — indicative prices checked 3 Dec 2026.",
};

export default function GujranwalaAreasPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Gujranwala · All Societies</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">
        Gujranwala areas we cover, in one place
      </h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        We cover 7 Gujranwala areas: DHA Gujranwala, DC Colony, Citi Housing, Garden Town,
        GEPCO Town, Ajwa City and Royal Palm City. Tap any area to see its sizes, highlights
        and indicative prices, and the listings we have there. Our office is at {agency.address}.
      </p>

      <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <strong>Indicative prices — checked {CHECKED_ON}.</strong> These are asking ranges from
        public market guides, not live quotes and not official society prices. Rates move daily
        and depend on the exact block, possession status, corner/park-facing position and dues.
        Confirm the live rate with our office before paying anything — email{" "}
        <a className="font-bold underline" href={`mailto:${agency.email}`}>{agency.email}</a>.
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {gujranwalaAreas.map((a) => (
          <Link key={a.slug} href={`/gujranwala-areas/${a.slug}`} className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-lg">
            {a.image ? (
              <div className="relative h-44 w-full">
                <Image src={a.image} alt={a.name} fill className="object-cover transition group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-slate-900/85 px-3 py-1 text-xs font-bold text-white">
                  {a.status}
                </span>
              </div>
            ) : (
              <div className="flex h-16 w-full items-center bg-slate-900 px-5">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
                  {a.status}
                </span>
              </div>
            )}
            <div className="p-5">
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900 group-hover:text-brand-600">{a.name}</h2>
              <p className="mt-1 text-sm text-slate-500">{a.location} · {a.sizes}</p>
              <p className="mt-2 line-clamp-3 text-sm text-slate-600">{a.description}</p>
              <p className="mt-3 text-sm font-bold text-brand-600">
                {(() => {
                  const cheapest = a.priceGuide.reduce((m, r) => (r.lowLakh < m.lowLakh ? r : m), a.priceGuide[0]);
                  return `From ${formatLakh(cheapest.lowLakh)} · ${cheapest.size} ${cheapest.category.toLowerCase()}`;
                })()}
              </p>
              <p className="mt-2 text-sm font-bold text-slate-900">See prices &amp; listings →</p>
            </div>
          </Link>
        ))}
      </div>

      <section className="mt-12 rounded-2xl bg-brand-600 px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-extrabold">Want the live rate in a specific society?</h2>
        <p className="mx-auto mt-2 max-w-xl">
          Tell us the society, block, size and budget and we will check the live market rate and
          verify the file, dues and transfer status before you pay anything.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${agency.email}`} className="rounded-full bg-white px-6 py-3 font-bold text-brand-700">
            Email {agency.email}
          </a>
          <Link href="/contact" className="rounded-full border-2 border-white px-6 py-3 font-bold text-white">
            Visit the Office
          </Link>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-left text-xs text-red-100">
          Sources: {gujranwalaSources.map((s) => s.name).join(" · ")}. Prices checked {CHECKED_ON}
          from those public guides. No listing text or photo was copied from those sites.
        </p>
      </section>
    </div>
  );
}

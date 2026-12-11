import type { Metadata } from "next";
import Link from "next/link";
import { agency } from "@/data/projects";
import { getListings } from "@/lib/listings";

export const metadata: Metadata = {
  title: "DHA Plots | The Capital Real Estate",
  description:
    "DHA Gujranwala plots for sale — asking prices from our current list. The Capital Real Estate, Commercial Zone 2, DHA Gujranwala.",
};

export const revalidate = 3600;

/** "4500000" -> "45 lakh", "25000000" -> "2.5 crore" */
function fmt(n: number): string {
  const lakh = n / 100000;
  if (lakh >= 100) {
    const crore = lakh / 100;
    return `${Number(crore.toFixed(2))} crore`;
  }
  return `${Number(lakh.toFixed(2))} lakh`;
}

function priceRange(from: number, to?: number): string {
  return to && to !== from ? `PKR ${fmt(from)} – ${fmt(to)}` : `PKR ${fmt(from)}`;
}

export default async function DhaPlotsFilesPage() {
  const listings = await getListings();
  const dhaPlotsFiles = listings.filter(
    (p) => p.areaName === "DHA Gujranwala" && (p.type === "Plot" || p.type === "File"),
  );
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">DHA Plots · {dhaPlotsFiles.length} listings</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">DHA Plots</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Plots in DHA Gujranwala. Asking prices as listed — WhatsApp us
        for the latest availability before you visit.
      </p>
      <p className="mt-3">
        <Link href="/dha-gujranwala" className="font-bold text-brand-600 hover:underline">See the DHA Gujranwala price guide →</Link>
      </p>

      {/* Mobile: stacked cards — no sideways scrolling, WhatsApp on every row */}
      <div className="mt-8 space-y-4 md:hidden">
        {dhaPlotsFiles.map((p) => (
          <div key={p.slug} className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-sm">
            <Link href={`/projects/${p.slug}`} className="text-lg font-bold leading-snug text-slate-900 hover:text-brand-600 hover:underline">
              {p.name}
            </Link>
            <p className="mt-1 text-sm text-slate-600">
              {p.configuration} · {p.location}
            </p>
            <p className="mt-2 text-base font-black leading-snug text-slate-900">{priceRange(p.priceFrom, p.priceTo)}</p>
            {p.tagline && <p className="mt-1 text-sm text-slate-600">{p.tagline}</p>}
            <a
              href={`https://wa.me/${agency.whatsappNumber}?text=${encodeURIComponent(`Hello The Capital Real Estate, I want details of ${p.name} (${priceRange(p.priceFrom, p.priceTo)}).`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full bg-green-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-green-700"
            >
              WhatsApp →
            </a>
          </div>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="mt-8 hidden overflow-x-auto rounded-[20px] border border-slate-200 bg-white shadow-sm md:block">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b-2 border-brand-900/20 bg-slate-900 text-white">
              <th className="px-4 py-3 font-bold">Plot</th>
              <th className="px-4 py-3 font-bold">Asking Price</th>
              <th className="px-4 py-3 font-bold">Sector</th>
              <th className="px-4 py-3 font-bold">Details</th>
              <th className="px-4 py-3 font-bold">Enquire</th>
            </tr>
          </thead>
          <tbody>
            {dhaPlotsFiles.map((p) => (
              <tr key={p.slug} className="border-b border-slate-200 align-top transition hover:bg-slate-50">
                <td className="px-4 py-4">
                  <Link href={`/projects/${p.slug}`} className="font-bold leading-snug text-slate-900 hover:text-brand-600 hover:underline">
                    {p.name}
                  </Link>
                  <p className="mt-1 text-xs text-slate-500">
                    {p.configuration} · {p.location}
                  </p>
                </td>
                <td className="whitespace-nowrap px-4 py-4 font-bold text-slate-900">{priceRange(p.priceFrom, p.priceTo)}</td>
                <td className="whitespace-nowrap px-4 py-4 text-slate-700">{p.location.split(",")[0]}</td>
                <td className="px-4 py-4 text-slate-600">{p.tagline}</td>
                <td className="whitespace-nowrap px-4 py-4">
                  <a
                    href={`https://wa.me/${agency.whatsappNumber}?text=${encodeURIComponent(`Hello The Capital Real Estate, I want details of ${p.name} (${priceRange(p.priceFrom, p.priceTo)}).`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full bg-green-600 px-4 py-2 text-xs font-bold text-white hover:bg-green-700"
                  >
                    WhatsApp →
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Prices are the asking prices from our current list.
        Confirm the live rate with our office before paying anything.
      </p>
    </div>
  );
}

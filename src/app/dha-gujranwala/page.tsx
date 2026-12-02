import type { Metadata } from "next";
import Link from "next/link";
import { agency, dhaFacts, dhaListings, dhaPriceGuide, dhaSectors, formatLakh } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "DHA Gujranwala Plots, Files & Houses | The Capital Real Estate",
  description:
    "DHA Gujranwala plots, files and houses — indicative prices by sector (A1, A2, B1, B4, B5, C1–C6, D1, G, K, L, Q, Executive Block), possession status and development charges. Commercial Zone 2, South Plaza, No. 16, Third Floor, DHA Gujranwala.",
};

export default function DhaGujranwalaPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">DHA Gujranwala · Main GT Road</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">DHA Gujranwala — plots, files & houses</h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        DHA Gujranwala is the Defence Housing Authority scheme on Main GT Road, Gujranwala — about 11,000 kanal,
        Phase 1, Sectors A to Q. Our office is right here in the scheme: {agency.address}. Below is the public
        market picture as of {dhaFacts.checkedOn}, so you can see what a file, a located plot and a ready house
        actually cost before you call us.
      </p>

      <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <strong>Indicative prices — checked {dhaFacts.checkedOn}.</strong> These are asking ranges from public
        market guides, not live quotes and not official DHA prices. Rates move daily and depend on the exact sector,
        block, possession status, corner/park-facing position and dues. Confirm the live rate with our office before
        paying anything — email{" "}
        <a className="font-bold underline" href={`mailto:${agency.email}`}>{agency.email}</a> or visit us at{" "}
        {agency.address}.
      </div>

      {/* Key facts */}
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <div className="rounded-xl bg-slate-900 p-5 text-white">
          <p className="text-2xl font-black text-red-400">PKR 16.5 lakh</p>
          <p className="mt-1 text-sm text-slate-300">from — 5 Marla residential file, the cheapest way into a DHA scheme in Punjab</p>
        </div>
        <div className="rounded-xl bg-slate-900 p-5 text-white">
          <p className="text-2xl font-black text-red-400">PKR 27 lakh</p>
          <p className="mt-1 text-sm text-slate-300">from — a located 5 Marla plot (Sector K), the cheapest located plot</p>
        </div>
        <div className="rounded-xl bg-slate-900 p-5 text-white">
          <p className="text-2xl font-black text-red-400">C &amp; G</p>
          <p className="mt-1 text-sm text-slate-300">possession live — Sectors K and L are construction-ready</p>
        </div>
        <div className="rounded-xl bg-slate-900 p-5 text-white">
          <p className="text-2xl font-black text-red-400">A to Q</p>
          <p className="mt-1 text-sm text-slate-300">sectors in Phase 1, on Main GT Road — {dhaFacts.size}</p>
        </div>
      </div>

      {/* About / facts */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">About DHA Gujranwala</h2>
        <ul className="mt-4 space-y-2 text-slate-600">
          <li><strong className="text-slate-900">Location:</strong> {dhaFacts.location}.</li>
          <li><strong className="text-slate-900">Size:</strong> {dhaFacts.size}.</li>
          <li><strong className="text-slate-900">Possession:</strong> {dhaFacts.possession}.</li>
          <li><strong className="text-slate-900">Ballots:</strong> {dhaFacts.ballots}.</li>
          <li><strong className="text-slate-900">Development charges:</strong> {dhaFacts.developmentCharges}.</li>
          <li><strong className="text-slate-900">Market trend:</strong> {dhaFacts.zameenAverage}.</li>
        </ul>
        <p className="mt-4 text-slate-600">
          A file is <strong className="text-slate-900">not</strong> a located plot. Before you pay token money, verify
          the allocation letter and ballot result against DHA&apos;s record, confirm development charges are paid, and
          get the NDC before transfer.
        </p>
      </section>

      {/* Price guide */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">Indicative price guide — DHA Gujranwala</h2>
        <p className="mt-2 text-sm text-slate-500">
          Asking ranges from public market guides, checked {dhaFacts.checkedOn}. Not official DHA prices.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Indicative range</th>
                <th className="px-4 py-3">Note</th>
              </tr>
            </thead>
            <tbody>
              {dhaPriceGuide.map((r) => (
                <tr key={`${r.size}-${r.category}`} className="border-t">
                  <td className="px-4 py-3 font-bold">{r.size}</td>
                  <td className="px-4 py-3">{r.category}</td>
                  <td className="px-4 py-3 font-bold text-brand-600">
                    {formatLakh(r.lowLakh)} – {formatLakh(r.highLakh)}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Sectors */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">Prices by sector</h2>
        <p className="mt-2 text-sm text-slate-500">The sector decides the price. P = possession, NP = non-possession.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {dhaSectors.map((s) => (
            <div key={s.sector} className="rounded-xl border p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">{s.sector}</h3>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{s.status}</span>
              </div>
              <p className="mt-1 text-sm text-slate-500">{s.sizes}</p>
              <p className="mt-2 text-sm font-semibold text-slate-800">{s.priceNote}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Listings */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">DHA Gujranwala listings from our office</h2>
        <p className="mt-2 text-sm text-slate-500">
          Starting prices are the low end of the indicative ranges above. Email us for the live rate on a specific
          sector, block or plot.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dhaListings.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* Map */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">DHA Gujranwala map</h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          See where the sectors sit — Main GT Road, the sector blocks and the commercial
          areas — on the map below. It works on mobile too: pinch to zoom and drag to
          explore the scheme before you visit our office at {agency.address}.
        </p>
        <div className="mt-4 overflow-hidden rounded-[24px] shadow-xl ring-1 ring-slate-200/80">
          <iframe
            title="Map — DHA Gujranwala, Gujranwala"
            src="https://www.google.com/maps?q=DHA+Gujranwala,+Gujranwala,+Pakistan&output=embed"
            className="h-[400px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <p className="mt-3 text-sm text-slate-500">
          Plot-by-plot satellite maps:{" "}
          <a className="font-bold text-brand-600 hover:underline" href="https://emap.pk/" target="_blank" rel="noopener noreferrer">
            Open Pakistan satellite map — emap.pk
          </a>{" "}
          — note that emap.pk covers societies in Lahore, Islamabad, Rawalpindi and Karachi,
          and does not cover Gujranwala / DHA Gujranwala yet, so use it for satellite views of
          other cities. For DHA Gujranwala itself, see the{" "}
          <a className="font-bold text-brand-600 hover:underline" href="https://www.dhagwa.com/" target="_blank" rel="noopener noreferrer">
            official DHA Gujranwala site — dhagwa.com
          </a>{" "}
          (360 virtual tour).
        </p>
      </section>

      {/* Sources + CTA */}
      <section className="mt-12 rounded-2xl bg-brand-600 px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-extrabold">Want the live rate for a specific plot or file?</h2>
        <p className="mx-auto mt-2 max-w-xl">
          Tell us the sector, size and budget and we will check the live market rate and verify allocation, dues and
          transfer status with DHA before you pay anything.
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
          Sources: {dhaFacts.sources.map((s) => s.name).join(" · ")}. Prices checked {dhaFacts.checkedOn} from those
          public guides; Zameen.com averages via which.pk. No listing text or photo was copied from those sites.
        </p>
      </section>
    </div>
  );
}

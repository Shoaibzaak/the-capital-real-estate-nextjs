import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { agency, allListings, formatLakh } from "@/data/projects";
import { CHECKED_ON, getArea, gujranwalaAreas } from "@/data/gujranwala-areas";
import ProjectCard from "@/components/ProjectCard";
import { WhatsAppCta } from "@/components/WhatsAppButton";

export function generateStaticParams() {
  return gujranwalaAreas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const area = getArea(params.slug);
  if (!area) return { title: "Area not found | The Capital Real Estate" };
  return {
    title: `${area.name} Plots & Houses — Indicative Prices | The Capital Real Estate`,
    description: `${area.name}, Gujranwala — ${area.sizes}. Indicative prices checked ${CHECKED_ON}. ${area.description}`,
  };
}

export default function AreaDetailPage({ params }: { params: { slug: string } }) {
  const area = getArea(params.slug);
  if (!area) notFound();
  // DHA has its own dedicated page — link there, but still show this page's content.
  const listings = allListings.filter(
    (p) => p.location.toLowerCase().includes(area.shortName.toLowerCase()) || p.developer === area.name
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
        <Link href="/gujranwala-areas" className="hover:underline">Gujranwala Areas</Link> · {area.location}
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">{area.name}</h1>
      <p className="mt-1 text-sm font-bold text-slate-500">{area.status} · Sizes: {area.sizes}</p>

      {area.image ? (
        <div className="relative mt-6 h-72 w-full overflow-hidden rounded-[24px] shadow-xl md:h-96">
          <Image src={area.image} alt={area.name} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
            <p className="text-sm font-bold text-white">{area.location} · Gujranwala</p>
            <WhatsAppCta
              message={`Hello The Capital Real Estate, I want the live rate for ${area.name}, Gujranwala. Please share available plots / houses and prices.`}
              className="px-5 py-2.5 text-sm shadow-lg"
            />
          </div>
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[24px] bg-slate-900 px-6 py-8 text-white shadow-xl md:flex-row md:items-center">
          <p className="text-sm font-bold">{area.location} · Gujranwala</p>
          <WhatsAppCta
            message={`Hello The Capital Real Estate, I want the live rate for ${area.name}, Gujranwala. Please share available plots / houses and prices.`}
            className="px-5 py-2.5 text-sm shadow-lg"
          />
        </div>
      )}

      <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <strong>Indicative prices — checked {CHECKED_ON}.</strong> Asking ranges from public
        market guides, not live quotes and not official society prices. Confirm the live rate
        with our office before paying anything — email{" "}
        <a className="font-bold underline" href={`mailto:${agency.email}`}>{agency.email}</a>.
      </div>

      <p className="mt-6 max-w-3xl text-slate-600">{area.description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {area.highlights.map((h) => (
          <span key={h} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{h}</span>
        ))}
      </div>

      {area.slug === "dha-gujranwala" && (
        <p className="mt-6">
          <Link href="/dha-gujranwala" className="font-bold text-brand-600 hover:underline">
            See the full DHA Gujranwala price guide, sector table and all 9 DHA listings →
          </Link>
        </p>
      )}

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-slate-900">Indicative price guide — {area.name}</h2>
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
              {area.priceGuide.map((r) => (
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

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-slate-900">Listings in {area.name}</h2>
        {listings.length === 0 ? (
          <p className="mt-3 text-slate-600">
            No individual listing is shown for this area yet — email us with your size and budget
            and we will find the live options for you.
          </p>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {listings.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        )}
      </section>

      <p className="mt-10 text-sm text-slate-500">
        <Link href="/gujranwala-areas" className="font-bold text-brand-600 hover:underline">← All Gujranwala areas</Link>
        {" · "}Prices checked {CHECKED_ON} from public market guides; no listing text or photo was copied.
      </p>
    </div>
  );
}

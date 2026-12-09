import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { agency, formatPrice } from "@/data/projects";
import { getListing, getListings } from "@/lib/listings";
import ProjectCard from "@/components/ProjectCard";
import { WhatsAppCta } from "@/components/WhatsAppButton";

export async function generateStaticParams() {
  const listings = await getListings();
  return listings.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = await getListing(params.slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.name} | The Capital Real Estate`,
    description: `${p.tagline} ${p.location}, ${p.country}. Starting from ${formatPrice(p)}.`,
  };
}

export default async function ProjectDetail({ params }: { params: { slug: string } }) {
  const p = await getListing(params.slug);
  if (!p) notFound();
  const listings = await getListings();
  const related = listings.filter((x) => x.slug !== p.slug && x.city === p.city).slice(0, 3);
  // The developer name is already inside most locations
  // ("Sector A, DHA Gujranwala") — only show it separately when it adds info.
  const showDeveloper = !p.location.toLowerCase().includes(p.developer.toLowerCase());

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:py-12">
      <Link href="/dha-plots-files" className="text-sm font-bold text-brand-600 hover:underline">← All plots</Link>
      <div className="mt-4 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {p.image ? (
            <div className="relative h-80 w-full overflow-hidden rounded-[24px] shadow-xl md:h-[460px]">
              <Image src={p.image} alt={`${p.name} — ${p.location}`} fill className="object-cover" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white shadow">{p.status}</span>
              <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-800 shadow">{p.type}</span>
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2 text-white">
                <p className="text-sm font-semibold">📍 {p.location} · {p.country}</p>
                {showDeveloper && (
                  <p className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur">{p.developer}</p>
                )}
              </div>
            </div>
          ) : (
            <div className="flex h-56 w-full flex-col justify-between rounded-[24px] bg-slate-900 p-6 shadow-xl md:h-72">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white shadow">{p.status}</span>
                <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-800 shadow">{p.type}</span>
              </div>
              <div className="text-white">
                <p className="text-sm font-semibold">📍 {p.location} · {p.country}</p>
                {showDeveloper && <p className="mt-1 text-xs font-bold text-slate-300">{p.developer}</p>}
              </div>
            </div>
          )}
          {/* Key facts — Zillow / Bayut style grid. Bedrooms / bathrooms / area
              only make sense for a house; a plot shows type, sector, handover
              and payment plan instead — never empty "—" / "0" details. */}
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {(p.type === "House"
              ? [
                  { label: "Bedrooms", value: p.beds },
                  { label: "Bathrooms", value: String(p.baths) },
                  { label: "Area", value: p.area },
                  { label: "Handover", value: p.handover },
                ]
              : [
                  { label: "Type", value: p.type },
                  { label: "Sector", value: p.location.split(",")[0] },
                  { label: "Handover", value: p.handover },
                  { label: "Payment plan", value: p.paymentPlan },
                ]
            ).map((f) => (
              <div key={f.label} className="rounded-2xl bg-white p-4 text-center shadow-[0_2px_12px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80">
                <p className="text-lg font-black text-slate-900">{f.value}</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{f.label}</p>
              </div>
            ))}
          </div>
          <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">{p.name}</h1>
          <p className="mt-2 text-slate-600">{p.location} · {p.country}{showDeveloper ? ` · Developer: ${p.developer}` : ""}</p>
          <p className="mt-4 text-lg font-medium text-slate-800">{p.tagline}</p>
          <p className="mt-3 leading-relaxed text-slate-600">{p.description}</p>
          <h2 className="mt-10 text-xl font-bold text-slate-900">Amenities</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {p.amenities.map((a) => (
              <li key={a} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200">✓ {a}</li>
            ))}
          </ul>
        </div>
        <aside className="h-fit rounded-[24px] bg-white p-6 shadow-[0_20px_40px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80 lg:sticky lg:top-28">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Starting from</p>
          <p className="mt-1 text-3xl font-black tracking-tight text-slate-900">{formatPrice(p)}</p>
          <p className="mt-1 text-sm text-slate-500">{p.configuration}</p>
          <dl className="mt-5 space-y-3 text-sm">
            {/* Bedrooms / bathrooms / area only for a house — never on a plot. */}
            {p.type === "House" && (
              <>
                <div className="flex justify-between border-b border-slate-100 pb-2"><dt className="text-slate-500">Bedrooms</dt><dd className="font-semibold">{p.beds}</dd></div>
                <div className="flex justify-between border-b border-slate-100 pb-2"><dt className="text-slate-500">Bathrooms</dt><dd className="font-semibold">{p.baths}</dd></div>
                <div className="flex justify-between border-b border-slate-100 pb-2"><dt className="text-slate-500">Area</dt><dd className="font-semibold">{p.area}</dd></div>
              </>
            )}
            <div className="flex justify-between border-b border-slate-100 pb-2"><dt className="text-slate-500">Handover</dt><dd className="font-semibold">{p.handover}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Payment plan</dt><dd className="font-semibold text-right">{p.paymentPlan}</dd></div>
          </dl>
          <WhatsAppCta
            message={`Hello The Capital Real Estate, I am interested in "${p.name}" (${p.location}) — starting from ${formatPrice(p)}. Please share details and availability.`}
            className="mt-6"
          />
          <a href={`mailto:${agency.email}?subject=${encodeURIComponent(`Enquiry: ${p.name}`)}`} className="mt-3 block rounded-full bg-brand-600 py-3 text-center font-bold text-white hover:bg-brand-700">Enquire by Email</a>
          <Link href="/contact" className="mt-3 block rounded-full border border-slate-200 py-3 text-center font-bold text-slate-800 hover:bg-slate-50">Book a Consultation</Link>
          <p className="mt-4 text-center text-sm text-slate-500">{agency.phoneDisplay} · {agency.hours}</p>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">Prices are indicative starting prices. Confirm current availability and payment plan with our team before deciding.</p>
        </aside>
      </div>
      {related.length > 0 && (
        <>
          <h2 className="mt-16 text-2xl font-extrabold text-slate-900">More in {p.city}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <ProjectCard key={r.slug} project={r} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

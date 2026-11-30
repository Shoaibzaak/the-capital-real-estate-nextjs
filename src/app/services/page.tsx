import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/projects";

export const metadata: Metadata = {
  title: "Services — Consultancy, Buying & Selling | The Capital Real Estate",
  description: "Property consultancy, buying and selling in Gujranwala, Lahore and Dubai with The Capital Real Estate.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">What We Offer</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">Consultancy, Buying & Selling</h1>
      <p className="mt-2 max-w-2xl text-slate-600">One team for the whole journey — from market advice to keys in hand.</p>
      <div className="mt-10 space-y-12">
        {services.map((s, i) => (
          <article key={s.slug} className={`grid items-center gap-8 md:grid-cols-2 ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div className="relative h-72 w-full overflow-hidden rounded-2xl">
              <Image src={s.image} alt={s.title} fill className="object-cover" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">{s.title}</h2>
              <p className="mt-3 text-slate-600">{s.summary}</p>
              <ul className="mt-4 space-y-2">
                {s.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-sm font-semibold text-slate-700"><span className="text-brand-600">✓</span>{pt}</li>
                ))}
              </ul>
              <Link href="/contact" className="mt-5 inline-block rounded-full bg-brand-600 px-5 py-2.5 font-bold text-white hover:bg-brand-700">Get started →</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

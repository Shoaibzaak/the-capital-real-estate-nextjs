import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { agency, team, values } from "@/data/projects";

export const metadata: Metadata = {
  title: "About Us | The Capital Real Estate",
  description: "Who we are, what we do, and the services The Capital Real Estate provides in Gujranwala.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">About Us</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">Who We Are</h1>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div>
          <p className="text-slate-600">
            The Capital Real Estate is a leading real estate network connecting a large number of property buyers and sellers around the globe.
            We provide proficient and solid consultancy to our domestic and overseas customers. We aim to offer multiple services for immovable assets,
            including houses, plots, agricultural land, shops, shopping plazas, and other property types.
          </p>
          <p className="mt-3 text-slate-600">
            Whether you live in or outside Pakistan, our experienced and qualified staff is fully equipped to provide you with investment
            opportunities of your liking.
          </p>
          <h2 className="mt-8 text-2xl font-bold text-slate-900">What We Do</h2>
          <p className="mt-3 text-slate-600">
            We provide consultancy about the best investment opportunities. We thoroughly investigate profitable investment opportunities for our
            esteemed clients and keep them updated with Gujranwala&apos;s existing and upcoming projects — be it short-term opportunities or the long haul.
            The Capital Real Estate is your one-stop shop for all your real estate needs.
          </p>
          <h2 className="mt-8 text-2xl font-bold text-slate-900">Our Services</h2>
          <ul className="mt-3 space-y-2 text-slate-600">
            <li>✓ By-the-book methodology — fair, smooth and efficient transactions.</li>
            <li>✓ Commercial and residential properties, houses, apartments, flats, shops, and agricultural and industrial land.</li>
            <li>✓ We only work with authentic housing societies such as the Defence Housing Authority (DHA).</li>
            <li>✓ Current market analysis, investment trends, and updates on the latest developments and projects.</li>
            <li>✓ We help you locate the right clients to conclude your transactions.</li>
          </ul>
        </div>
        <div>
          <div className="relative h-80 w-full overflow-hidden rounded-2xl">
            <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80" alt="Modern house" fill className="object-cover" />
          </div>
          <div className="mt-6 rounded-2xl bg-slate-900 p-6 text-white">
            <p className="text-lg font-bold">{agency.name}</p>
            <p className="mt-2 text-sm text-slate-300">{agency.address}</p>
            <p className="mt-1 text-sm text-slate-300">{agency.hours}</p>
            <Link href="/contact" className="mt-4 inline-block rounded-full bg-brand-600 px-5 py-2.5 font-bold text-white hover:bg-brand-700">Visit or call us →</Link>
          </div>
        </div>
      </div>
      <h2 className="mt-16 text-2xl font-extrabold text-slate-900">Meet the team</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {team.map((m) => (
          <div key={m.name} className="flex gap-5 rounded-2xl border bg-white p-6 shadow-sm">
            {m.photo ? (
              <Image src={m.photo} alt={m.name} width={192} height={192} quality={90} className="h-24 w-24 shrink-0 rounded-full object-cover object-top" />
            ) : (
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xl font-black text-white">
                {m.initials}
              </span>
            )}
            <div>
              <h3 className="text-lg font-bold text-slate-900">{m.name}</h3>
              <p className="text-sm font-bold text-brand-600">{m.role}</p>
              <p className="mt-2 text-sm text-slate-600">{m.bio}</p>
              {m.phoneDisplay && (
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  <a className="text-brand-600 hover:underline" href={`tel:+${m.phone}`}>{m.phoneDisplay}</a>
                  {" · "}
                  <a className="text-brand-600 hover:underline" href={`https://wa.me/${m.phone}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      <h2 className="mt-16 text-2xl font-extrabold text-slate-900">Our Values</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-4">
        {values.map((v) => (
          <div key={v.title} className="rounded-xl border p-6">
            <h3 className="font-bold text-brand-600">{v.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{v.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

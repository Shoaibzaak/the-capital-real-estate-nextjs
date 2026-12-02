import Image from "next/image";
import Link from "next/link";
import { agency, allListings, dhaListings, services, values } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import DhaMap from "@/components/DhaMap";
import SearchFilter from "@/components/SearchFilter";
import { WhatsAppCta } from "@/components/WhatsAppButton";

export default function Home() {
  const trending = allListings.slice(0, 6);
  const featured = dhaListings.slice(0, 2);

  return (
    <>
      {/* Hero — search-first, like Zillow / Bayut / Zameen */}
      <section className="relative">
        <div className="relative h-[560px] w-full md:h-[620px]">
          <Image
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2000&q=80"
            alt="DHA Gujranwala at dusk"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/55 to-slate-950/80" />
          <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 pb-24 text-center text-white">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
              ● Office in DHA Gujranwala · Open 7 days
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
              Find your next home in Gujranwala
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-200">
              {agency.tagline}. DHA Gujranwala plots, files and houses, plus plots in
              DC Colony, Citi Housing, Garden Town, GEPCO Town, Ajwa City and Royal Palm City
              — with honest consultancy at every step.
            </p>
            {/* Trust signals */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-white/90">
              <span><strong className="text-white">{allListings.length}</strong> listings</span>
              <span className="hidden h-4 w-px bg-white/30 sm:block" />
              <span><strong className="text-white">7</strong> Gujranwala areas</span>
              <span className="hidden h-4 w-px bg-white/30 sm:block" />
              <span><strong className="text-white">100%</strong> transparent deals</span>
              <span className="hidden h-4 w-px bg-white/30 sm:block" />
              <span>{agency.address}</span>
            </div>
          </div>
        </div>
        {/* Search card overlapping the hero */}
        <div className="relative z-10 mx-auto -mt-24 max-w-7xl px-4">
          <SearchFilter variant="hero" />
        </div>
      </section>

      {/* DHA Gujranwala banner */}
      <section className="mx-auto max-w-7xl px-4 pb-4 pt-10">
        <div className="flex flex-col items-start justify-between gap-4 rounded-[24px] bg-slate-900 px-6 py-8 text-white shadow-xl md:flex-row md:items-center md:px-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-red-300">DHA Gujranwala · Main GT Road</p>
            <h2 className="mt-2 text-2xl font-extrabold">DHA Gujranwala plots, files &amp; houses — live price guide</h2>
            <p className="mt-2 max-w-xl text-slate-300">
              5 Marla files from PKR 16.5 lakh · located 5 Marla plots from PKR 27 lakh · possession live in
              Sectors C &amp; G. Prices by sector, checked 3 Dec 2026.
            </p>
          </div>
          <Link href="/dha-gujranwala" className="shrink-0 rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700">
            See DHA Gujranwala →
          </Link>
        </div>
      </section>

      {/* DHA Gujranwala map — schematic sector map + Google Maps */}
      <section className="mx-auto max-w-7xl px-4 pb-4 pt-6">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-600">DHA Gujranwala · Main GT Road</p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-900 md:text-3xl">
          DHA Gujranwala map — which plots are in which sector
        </h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          Find a sector first, then the price. Tap any sector or block on the map
          below to see its plot sizes and indicative prices, checked 3 Dec 2026.
        </p>
        <p className="mt-2 max-w-3xl text-sm font-semibold text-slate-500">
          Schematic map — not to scale, based on DHA Gujranwala&apos;s Provisional Zoning Plan.
          Sector boundaries can change as development progresses.
        </p>

        {/* DHA map — original drawing on our own site. Tap a sector or block for its plots and prices. */}
        <div className="mt-6">
          <DhaMap />
        </div>

        {/* Real map — Google Maps embed */}
        <div className="mt-6 overflow-hidden rounded-[24px] shadow-xl ring-1 ring-slate-200/80">
          <iframe
            title="Map — DHA Gujranwala"
            src="https://www.google.com/maps?q=DHA+Gujranwala,+Gujranwala,+Pakistan&output=embed"
            className="h-[400px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <p className="mt-3 text-sm text-slate-500">
          Zoom in on the map above to see real streets and sectors. Plot counts on the
          drawing: Eman Holdings DHA Gujranwala sector guides. Prices: our DHA price
          guide, checked 3 Dec 2026.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/dha-gujranwala" className="inline-block rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700">
            See the full DHA price guide →
          </Link>
        </div>
      </section>

      {/* All Gujranwala societies banner */}
      <section className="mx-auto max-w-7xl px-4 pb-4">
        <div className="flex flex-col items-start justify-between gap-4 rounded-[24px] bg-white px-6 py-8 shadow-[0_2px_12px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 md:flex-row md:items-center md:px-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">All Gujranwala Societies</p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">DHA · DC Colony · Citi Housing · Garden Town &amp; 3 more areas</h2>
            <p className="mt-2 max-w-xl text-slate-600">
              The 7 Gujranwala areas we cover, with indicative prices — from Ajwa City 5 Marla plots at
              PKR 23 lakh to DHA Executive Block 1 Kanal plots. Checked 3 Dec 2026.
            </p>
          </div>
          <Link href="/gujranwala-areas" className="shrink-0 rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700">
            Explore Gujranwala Areas →
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2">
          <div className="relative h-80 w-full overflow-hidden rounded-[24px] shadow-xl md:h-96">
            <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" alt="Modern house in Gujranwala" fill className="object-cover" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Our Story</p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">One of the leading real estate networks in Pakistan</h2>
            <p className="mt-4 text-slate-600">
              The Capital Real Estate has established itself as one of the leading real estate networks in Pakistan, connecting thousands of property
              buyers and sellers across the globe. We provide astute real estate services. Our pragmatic approach and understanding of the market will
              go a long way in making your investment decisions easier.
            </p>
            <p className="mt-3 text-slate-600">
              Whether you live in Pakistan or overseas, our experienced team covers houses, plots, apartments, shops and agricultural land — and only
              works with authentic housing societies such as the Defence Housing Authority (DHA).
            </p>
            <Link href="/about" className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Projects */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Trending Projects</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Most in-demand right now</h2>
            <p className="mt-2 text-slate-500">Hand-picked plots and houses in Gujranwala — priced from the guide, verified by our office.</p>
          </div>
          <Link href="/projects" className="hidden font-bold text-brand-600 hover:underline md:block">View all projects →</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trending.slice(0, 6).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-900 py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-sm font-bold uppercase tracking-widest text-red-300">Why Capital</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">Why clients trust The Capital Real Estate</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-[20px] bg-slate-800/80 p-6 ring-1 ring-white/10 transition hover:bg-slate-800">
                <h3 className="text-lg font-bold text-red-300">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{v.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-6 text-center md:grid-cols-4">
            <div><p className="text-3xl font-black text-red-400">DHA</p><p className="text-sm text-slate-300">Gujranwala office · Commercial Zone 2</p></div>
            <div><p className="text-3xl font-black text-red-400">100%</p><p className="text-sm text-slate-300">Transparent transactions</p></div>
            <div><p className="text-3xl font-black text-red-400">7 days</p><p className="text-sm text-slate-300">Open every week, 10:00 – 18:00</p></div>
            <div><p className="text-3xl font-black text-red-400">7 areas</p><p className="text-sm text-slate-300">Gujranwala only, one team</p></div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-600">What We Offer</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Consultancy, buying &amp; selling — under one roof</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <article key={s.slug} className="group overflow-hidden rounded-[20px] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-48 w-full overflow-hidden">
                <Image src={s.image} alt={s.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.summary}</p>
                <Link href="/services" className="mt-4 inline-block font-bold text-brand-600 hover:underline">Learn more →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Discover New Projects */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Discover New Projects</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">Featured in DHA Gujranwala</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {featured.slice(0, 2).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest videos / CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-[24px] bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-12 text-center text-white shadow-xl md:px-12">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Looking to buy, sell or invest?</h2>
          <p className="mx-auto mt-3 max-w-xl text-red-100">Tell us your budget and requirements. Our consultants will shortlist verified options and arrange viewings — in Gujranwala.</p>
          <div className="mx-auto mt-6 flex max-w-lg flex-col gap-3 sm:flex-row sm:justify-center">
            <WhatsAppCta message="Hello The Capital Real Estate, I want to buy / sell / invest in property in Gujranwala. Please help me." className="flex-1 px-6" />
            <Link href="/contact" className="flex-1 rounded-full border-2 border-white px-6 py-3 text-center font-bold text-white transition hover:bg-white/10">Contact Us</Link>
          </div>
          <p className="mt-4 text-sm text-red-100">
            Or email <a className="font-bold underline" href={`mailto:${agency.email}`}>{agency.email}</a> · {agency.hours}
          </p>
        </div>
      </section>
    </>
  );
}

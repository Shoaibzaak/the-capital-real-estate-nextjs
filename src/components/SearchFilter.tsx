"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { type Project, type PropertyType } from "@/data/projects";
import ProjectCard from "./ProjectCard";

const MAX_BUDGETS = [
  { label: "Any budget", value: 0 },
  { label: "Up to PKR 2,500,000", value: 2500000, currency: "PKR" },
  { label: "Up to PKR 10,000,000", value: 10000000, currency: "PKR" },
  { label: "Up to PKR 50,000,000", value: 50000000, currency: "PKR" },
  { label: "Up to PKR 100,000,000", value: 100000000, currency: "PKR" },
];

export default function SearchFilter({ listings, variant = "page" }: { listings: Project[]; variant?: "page" | "hero" }) {
  const [purpose, setPurpose] = useState<"buy" | "rent" | "all">("buy");
  const [city, setCity] = useState<"All" | "Gujranwala">("All");
  const [type, setType] = useState<"All" | PropertyType>("All");
  const [query, setQuery] = useState("");
  const [maxBudget, setMaxBudget] = useState(0);

  const filtered: Project[] = useMemo(() => {
    return listings.filter((p) => {
      if (purpose !== "all" && p.purpose !== purpose) return false;
      if (city !== "All" && p.city !== city) return false;
      if (type !== "All" && p.type !== type) return false;
      if (maxBudget > 0 && p.priceFrom > maxBudget) return false;
      if (query) {
        const q = query.toLowerCase();
        const hay = `${p.name} ${p.location} ${p.developer} ${p.city} ${p.areaName ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [purpose, city, type, query, maxBudget, listings]);

  const sectionClass =
    variant === "hero"
      ? "mx-auto max-w-7xl px-4 pb-2"
      : "mx-auto max-w-7xl px-4 py-10";
  return (
    <section id="search" className={sectionClass}>
      <div className="rounded-[24px] bg-white p-5 shadow-[0_24px_60px_rgba(15,23,42,0.18)] ring-1 ring-slate-200/80 md:p-6">
        <div className="flex flex-wrap items-center gap-2">
          {(["buy", "rent", "all"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setPurpose(v)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold capitalize transition ${
                purpose === v
                  ? "bg-slate-900 text-white shadow"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {v === "all" ? "Buy & Rent" : v === "buy" ? "Buy" : "Rent"}
            </button>
          ))}
          <span className="ml-auto hidden text-xs font-semibold text-slate-400 md:block">
            {filtered.length} {filtered.length === 1 ? "property" : "properties"} · Gujranwala only
          </span>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-5">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search location, project or developer…"
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 md:col-span-2"
          />
          <select value={city} onChange={(e) => setCity(e.target.value as typeof city)} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium">
            <option value="All">All Locations</option>
            <option value="Gujranwala">Gujranwala — all 7 areas</option>
          </select>
          <select value={type} onChange={(e) => setType(e.target.value as typeof type)} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium">
            <option value="All">All Types</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Plot">Plot</option>
            <option value="File">File</option>
            <option value="Commercial">Commercial</option>
          </select>
          <select value={maxBudget} onChange={(e) => setMaxBudget(Number(e.target.value))} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium">
            {MAX_BUDGETS.map((b) => (
              <option key={b.label} value={b.value}>{b.label}</option>
            ))}
          </select>
        </div>
        {/* Quick location pills — the Zillow / Bayut pattern */}
        <div className="mt-4 flex flex-wrap gap-2">
          {["DHA Gujranwala", "DC Colony", "Citi Housing", "Ajwa City", "Garden Town"].map((place) => (
            <button
              key={place}
              onClick={() => setQuery(place)}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-600 transition hover:border-brand-600 hover:text-brand-600"
            >
              {place}
            </button>
          ))}
          <span className="ml-auto text-sm text-slate-500">
            <strong className="text-slate-900">{filtered.length}</strong> {filtered.length === 1 ? "result" : "results"} found
            {purpose === "rent" ? " — note: this static demo has no rental listings yet; add rent listings in src/data/projects.ts." : ""}
          </span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border bg-slate-50 p-8 text-center">
          <p className="text-lg font-bold">No properties match your search</p>
          <p className="mt-1 text-sm text-slate-500">Try widening the location, type or budget.</p>
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(variant === "hero" ? filtered.slice(0, 6) : filtered).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          {variant === "hero" && filtered.length > 6 && (
            <div className="mt-6 text-center">
              <Link href="/dha-plots-files" className="inline-block rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700">
                View all {filtered.length} properties →
              </Link>
            </div>
          )}
        </>
      )}
    </section>
  );
}

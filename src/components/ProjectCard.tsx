import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Project } from "@/data/projects";

function BedIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6M3 18h18M3 18v2m18-2v2M6 10V6a2 2 0 012-2h8a2 2 0 012 2v4" />
    </svg>
  );
}
function BathIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16v2a5 5 0 01-5 5H9a5 5 0 01-5-5v-2zm2 0V6a2 2 0 012-2h1m6 8V5" />
    </svg>
  );
}
function AreaIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V6a2 2 0 012-2h2m12 0h-2m2 0a2 2 0 012 2v2m0 12v-2m0 2a2 2 0 01-2 2h-2M4 16v2m0-2a2 2 0 01-2-2" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
    </svg>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  // Show the developer only when the location doesn't already name it —
  // e.g. "Sector A, DHA Gujranwala" already contains "DHA Gujranwala".
  const locationLine = project.location.toLowerCase().includes(project.developer.toLowerCase())
    ? project.location
    : `${project.location} · ${project.developer}`;
  return (
    <article className="group overflow-hidden rounded-[20px] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(15,23,42,0.14)] hover:ring-slate-300">
      <Link href={`/projects/${project.slug}`} className="block">
        {project.image ? (
          <div className="relative h-56 w-full overflow-hidden bg-slate-200">
            <Image
              src={project.image}
              alt={`${project.name} — ${project.location}`}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
            <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white shadow">
              {project.status}
            </span>
            <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-800 shadow">
              {project.type}
            </span>
            <span className="absolute bottom-3 left-3 flex items-center gap-1 text-xs font-bold text-white">
              <PinIcon /> {project.city}, {project.country}
            </span>
          </div>
        ) : (
          <div className="flex h-24 w-full flex-col justify-between bg-slate-900 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white shadow">
                {project.status}
              </span>
              <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-800 shadow">
                {project.type}
              </span>
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-white">
              <PinIcon /> {project.city}, {project.country}
            </span>
          </div>
        )}
      </Link>
      <div className="p-5">
        <Link href={`/projects/${project.slug}`}>
          <h3 className="text-lg font-bold leading-snug text-slate-900 transition group-hover:text-brand-600">
            {project.name}
          </h3>
        </Link>
        <p className="mt-1 truncate text-sm text-slate-500">
          {locationLine}
        </p>
        <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-sm text-slate-600">{project.tagline}</p>
        {/* Beds / baths / area only make sense for a house — never show them on a plot. */}
        {project.type === "House" && (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-y border-slate-100 py-3 text-[13px] font-semibold text-slate-700">
            <span className="flex items-center gap-1.5">
              <BedIcon /> {project.beds} Beds
            </span>
            <span className="flex items-center gap-1.5">
              <BathIcon /> {project.baths} Bath
            </span>
            <span className="flex items-center gap-1.5">
              <AreaIcon /> {project.area}
            </span>
          </div>
        )}
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Starting from</p>
            <p className="text-[22px] font-black leading-tight tracking-tight text-slate-900">
              {formatPrice(project)}
            </p>
          </div>
          <Link
            href={`/projects/${project.slug}`}
            className="shrink-0 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600"
          >
            View Details →
          </Link>
        </div>
      </div>
    </article>
  );
}

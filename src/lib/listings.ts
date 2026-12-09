/**
 * LISTINGS — Google Sheet source (free, no API key).
 *
 * The properties for sale on the site live in a SEPARATE Google Sheet —
 * "The Capital Real Estate — All Plots, Houses & Files", tab "Listings".
 * When the office has a plot, house or file to sell, they add one row to
 * that tab and the site shows it within the hour (fetch revalidate: 3600
 * + page revalidate). No code change, no redeploy.
 *
 * The site reads the tab's published CSV. The URL comes from the env var
 * NEXT_PUBLIC_LISTINGS_CSV_URL when set, otherwise it falls back to the
 * "The Capital Real Estate — All Plots, Houses & Files" sheet's gviz CSV
 * URL below.
 *
 * FALLBACK: if the env var is not set, the fetch fails, or the Sheet is
 * empty/badly formed, this returns the listings baked into the code
 * (src/data/projects.ts — the 15 real DHA plots from the 9 Dec 2026
 * handwritten list) so the pages never go blank.
 *
 * Sheet format (tab "Listings", first row = headers, exact names):
 *   slug | title | area | sector | type | size | beds | baths |
 *   price_from_pkr | price_to_pkr | status | tagline | description
 *   - slug: unique, lowercase, dashes — it becomes the listing's page URL
 *     (/projects/<slug>). Never change a slug once the listing is live.
 *   - area: exactly one of "DHA Gujranwala", "DC Colony", "Garden Town",
 *     "GEPCO Town", "Ajwa City", "Royal Palm City", "Citi Housing".
 *   - sector: e.g. "Sector A", "Sector K", "Executive Block" for DHA;
 *     the society/phase name for the other areas.
 *   - type: Plot | House | File | Commercial.
 *   - size: e.g. "5 Marla", "10 Marla", "1 Kanal". Leave empty when the size
 *     is not known — the plot still shows, without a size (see toProject).
 *   - beds: "—" for plots/files, a number for houses. baths: 0 for plots.
 *   - price_from_pkr / price_to_pkr: numbers in PKR (no commas, no "lakh").
 *     price_from is the "Starting from" price on the card; price_to is the
 *     top of the asking range (leave empty for a single price).
 *   - status: For Sale | For Rent | New Launch | Under Construction | Ready.
 *   - To remove a listing, delete its row (or set status to something else
 *     and it will still show — only delete removes it).
 */

import { allListings, type Project, type PropertyType } from "@/data/projects";

const LISTINGS_CSV_URL =
  process.env.NEXT_PUBLIC_LISTINGS_CSV_URL ??
  "https://docs.google.com/spreadsheets/d/1P4FTZXcrAtQPvQcTN5HchjJDzAg9_tP9uXo6Nb-Twow/gviz/tq?tqx=out:csv&sheet=Listings";

/** Minimal CSV parser: handles quoted fields and commas inside quotes. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((v) => v.trim() !== "")) rows.push(row);
      row = [];
    } else {
      field += c;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    if (row.some((v) => v.trim() !== "")) rows.push(row);
  }
  return rows;
}

const num = (v: string | undefined): number | null => {
  if (v === undefined || v.trim() === "") return null;
  const n = Number(v.trim());
  return Number.isFinite(n) ? n : null;
};

const VALID_TYPES: PropertyType[] = ["Plot", "House", "File", "Commercial", "Apartment"];
const VALID_STATUS: Project["status"][] = ["New Launch", "Under Construction", "Ready", "For Sale", "For Rent"];
const VALID_AREAS = [
  "DHA Gujranwala",
  "DC Colony",
  "Garden Town",
  "GEPCO Town",
  "Ajwa City",
  "Royal Palm City",
  "Citi Housing",
];

function toProject(r: Record<string, string>): Project | null {
  const slug = (r.slug ?? "").trim();
  const title = (r.title ?? "").trim();
  const area = (r.area ?? "").trim();
  const sector = (r.sector ?? "").trim();
  const type = (r.type ?? "").trim();
  const size = (r.size ?? "").trim();
  const priceFrom = num(r.price_from_pkr);
  const priceTo = num(r.price_to_pkr);
  // Size may be blank (the 9 Dec 2026 list has no sizes) — the plot still
  // shows, with "Residential Plot" and no size. Never invent a size here.
  if (!slug || !title || !area || !sector || priceFrom === null) return null;
  if (!VALID_AREAS.includes(area)) return null;
  const safeType: PropertyType = VALID_TYPES.includes(type as PropertyType) ? (type as PropertyType) : "Plot";
  const status: Project["status"] = VALID_STATUS.includes(r.status as Project["status"])
    ? (r.status as Project["status"])
    : "For Sale";
  const isHouse = safeType === "House";
  const isDha = area === "DHA Gujranwala";
  return {
    slug,
    name: title,
    location: isDha ? `${sector}, DHA Gujranwala` : `${sector}, Gujranwala`,
    city: "Gujranwala",
    country: "Pakistan",
    developer: isDha ? "DHA Gujranwala" : area,
    type: safeType,
    purpose: "buy",
    priceFrom,
    ...(priceTo !== null ? { priceTo } : {}),
    currency: "PKR",
    configuration:
      safeType === "Plot"
        ? size ? `${size} Residential Plot` : "Residential Plot"
        : safeType === "Commercial"
          ? size ? `${size} Commercial Plot` : "Commercial Plot"
          : size ? `${size} ${safeType}` : safeType,
    beds: (r.beds ?? "—").trim() || "—",
    baths: num(r.baths) ?? 0,
    area: size || "—",
    areaName: area,
    status,
    handover: isHouse ? "Ready to move" : "Ask the office",
    paymentPlan: "Full payment",
    tagline: (r.tagline ?? "").trim(),
    description: (r.description ?? "").trim(),
    amenities: isHouse
      ? ["Ready to move", "Gated DHA community", "Wide roads", "Parks nearby"]
      : ["Gated community", "Wide roads", "Parks nearby", "Strong resale demand"],
  };
}

function parseListings(csvText: string): Project[] | null {
  const rows = parseCsv(csvText);
  if (rows.length < 2) return null;
  const header = rows[0].map((h) => h.trim().toLowerCase());
  const need = [
    "slug",
    "title",
    "area",
    "sector",
    "type",
    "size",
    "beds",
    "baths",
    "price_from_pkr",
    "price_to_pkr",
    "status",
    "tagline",
    "description",
  ];
  const idx = need.map((h) => header.indexOf(h));
  if (idx.some((i) => i < 0)) return null;
  const out: Project[] = [];
  for (const row of rows.slice(1)) {
    const rec: Record<string, string> = {};
    need.forEach((h, i) => {
      rec[h] = row[idx[i]] ?? "";
    });
    const p = toProject(rec);
    if (p) out.push(p);
  }
  return out.length > 0 ? out : null;
}

/** Live listings from the Sheet, or the code fallback when the Sheet can't be read. */
export async function getListings(): Promise<Project[]> {
  if (LISTINGS_CSV_URL) {
    try {
      const res = await fetch(LISTINGS_CSV_URL, { next: { revalidate: 3600 } });
      if (res.ok) {
        const parsed = parseListings(await res.text());
        if (parsed) return parsed;
      }
    } catch {
      // Fall through to the code fallback below.
    }
  }
  return allListings;
}

/** One listing by slug, from the live list. */
export async function getListing(slug: string): Promise<Project | undefined> {
  const listings = await getListings();
  return listings.find((p) => p.slug === slug);
}

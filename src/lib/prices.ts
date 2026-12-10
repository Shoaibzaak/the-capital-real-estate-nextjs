/**
 * DHA GUJRANWALA PRICES — Google Sheet source (free, no API key).
 *
 * The live prices come from a Google Sheet the owner edits. The site reads
 * the Sheet's published CSV (env var NEXT_PUBLIC_DHA_PRICES_CSV_URL) and
 * re-checks it every hour (fetch revalidate: 3600 + page revalidate).
 *
 * FALLBACK: if the env var is not set, the fetch fails, or the Sheet is
 * empty/badly formed, this returns the prices baked into the code
 * (src/data/projects.ts — checked 3 Dec 2026) so the pages never go blank.
 * The site therefore works exactly as before until the Sheet is connected.
 *
 * Sheet format (tab "DHA Prices", first row = headers, exact names):
 *   sector | block | size | price_min_lakh | price_max_lakh | status | last_checked
 *   - Rows with sector = "Guide" build the price-guide table; `block` is the
 *     category (e.g. "Residential file (unallocated)", "Located residential plot").
 *   - Every other row is one sector + size (e.g. "Sector A", "A", "5 Marla",
 *     45, 55, "", "2026-12-07"). Rows are grouped by sector for the cards.
 *   - price_min_lakh / price_max_lakh may be empty (no live rate yet) — the
 *     size is still listed, but no range is shown for it ("Ask the office").
 *   - last_checked is YYYY-MM-DD; it is still fetched from the Sheet but
 *     no longer shown on the pages (dates were removed on 2026-12-09).
 * Template: dha-prices-template.csv in the project root.
 */

import {
  dhaFacts,
  dhaPriceGuide,
  dhaSectors,
  formatLakh,
  type DhaPriceRow,
  type DhaSector,
} from "@/data/projects";

export interface DhaPrices {
  priceGuide: DhaPriceRow[];
  sectors: DhaSector[];
  /** Display date, e.g. "3 December 2026". */
  checkedOn: string;
  /** "sheet" when the numbers came from the Google Sheet, "code" on fallback. */
  source: "sheet" | "code";
}

const CODE_FALLBACK: DhaPrices = {
  priceGuide: dhaPriceGuide,
  sectors: dhaSectors,
  checkedOn: dhaFacts.checkedOn,
  source: "code",
};

/** Notes for the price-guide table, keyed by "size|category" — editorial text kept in code. */
const GUIDE_NOTES: Record<string, string> = Object.fromEntries(
  dhaPriceGuide.map((r) => [`${r.size}|${r.category}`, r.note])
);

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

/** "45–56 lakh" style range, matching the wording the site already used. */
function formatRange(min: number, max: number): string {
  const crore = (n: number) =>
    `PKR ${(n / 100).toFixed(2).replace(/\.00$/, "").replace(/\.(\d)0$/, ".$1")} crore`;
  if (max < 100) return `PKR ${min}–${max} lakh`;
  if (min >= 100) return `${crore(min)}–${crore(max).replace("PKR ", "")}`;
  return `PKR ${min} lakh–${formatLakh(max)}`;
}

/** "5 Marla, 10 Marla" → "5, 10 Marla"; mixed units stay as written. */
function joinSizes(sizes: string[]): string {
  const units = sizes.map((s) => s.trim().split(" ").slice(-1)[0]);
  if (new Set(units).size === 1) {
    const nums = sizes.map((s) => s.trim().split(" ").slice(0, -1).join(" "));
    return `${nums.join(", ")} ${units[0]}`;
  }
  return sizes.join(", ");
}

function formatCheckedOn(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dhaFacts.checkedOn;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function parseSheet(csvText: string): DhaPrices | null {
  const rows = parseCsv(csvText);
  if (rows.length < 2) return null;
  const header = rows[0].map((h) => h.trim().toLowerCase());
  const need = ["sector", "block", "size", "price_min_lakh", "price_max_lakh", "status", "last_checked"];
  const idx = need.map((h) => header.indexOf(h));
  if (idx.some((i) => i < 0)) return null;

  const guide: DhaPriceRow[] = [];
  const sectorMap = new Map<string, { status: string; sizes: string[]; notes: string[] }>();
  const sectorOrder: string[] = [];
  let newest = "";

  for (const r of rows.slice(1)) {
    const sector = (r[idx[0]] ?? "").trim();
    const block = (r[idx[1]] ?? "").trim();
    const size = (r[idx[2]] ?? "").trim();
    const min = num(r[idx[3]]);
    const max = num(r[idx[4]]);
    const status = (r[idx[5]] ?? "").trim();
    const checked = (r[idx[6]] ?? "").trim();
    if (!sector || !size) continue;
    if (checked && (!newest || checked > newest)) newest = checked;

    if (sector.toLowerCase() === "guide") {
      if (min === null || max === null || !block) continue;
      guide.push({
        size,
        category: block,
        lowLakh: min,
        highLakh: max,
        note: GUIDE_NOTES[`${size}|${block}`] ?? "",
      });
      continue;
    }

    if (!sectorMap.has(sector)) {
      sectorMap.set(sector, { status, sizes: [], notes: [] });
      sectorOrder.push(sector);
    }
    const entry = sectorMap.get(sector)!;
    if (!entry.sizes.includes(size)) entry.sizes.push(size);
    if (min !== null && max !== null) {
      entry.notes.push(`${size} ${formatRange(min, max)}`);
    }
  }

  if (sectorOrder.length === 0) return null;

  const sectors: DhaSector[] = sectorOrder.map((sector) => {
    const e = sectorMap.get(sector)!;
    return {
      sector,
      status: e.status || "Ask the office",
      sizes: joinSizes(e.sizes),
      priceNote: e.notes.length > 0 ? e.notes.join(" · ") : "Ask the office for the live rate",
    };
  });

  return {
    priceGuide: guide,
    sectors,
    checkedOn: newest ? formatCheckedOn(newest) : dhaFacts.checkedOn,
    source: "sheet",
  };
}

/**
 * Load the DHA prices: Google Sheet first, code fallback on any failure.
 * Safe to call from Server Components; cached and re-checked hourly.
 */
export async function getDhaPrices(): Promise<DhaPrices> {
  const url = process.env.NEXT_PUBLIC_DHA_PRICES_CSV_URL;
  if (!url) return CODE_FALLBACK;
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return CODE_FALLBACK;
    const parsed = parseSheet(await res.text());
    return parsed ?? CODE_FALLBACK;
  } catch {
    return CODE_FALLBACK;
  }
}

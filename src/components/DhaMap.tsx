"use client";

import { useState } from "react";
import Link from "next/link";
import { dhaSectors, type DhaSector } from "@/data/projects";

/**
 * DHA GUJRANWALA MAP — original drawing, built in code.
 *
 * This is NOT a copy of anyone else's map image. No image was downloaded,
 * hotlinked or re-hosted. The shapes below are our own schematic drawing,
 * positioned from the public layout facts of DHA Gujranwala's Provisional
 * Zoning Plan: Main GT Road on the southern edge, the water channel on the
 * western boundary, the 200-ft Main Boulevard through the middle, three
 * entrances from GT Road, and the sector positions described in the plan.
 * Prices, sizes and status come only from the site's own dhaSectors data.
 */

type StatusKind = "possession" | "construction" | "non-possession" | "mixed" | "unknown";

interface SectorDef {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  blocks: string[];
  cols: number;
  note: string;
  plots: string | null;
  statusKind: StatusKind;
  statusLabel: string;
  /** dhaSectors rows that belong to this sector (by sector name, without "Sector " prefix match) */
  rowKeys: string[];
}

const STATUS_FILL: Record<StatusKind, string> = {
  possession: "#dcfce7",
  construction: "#fef3c7",
  "non-possession": "#dbeafe",
  mixed: "#ccfbf1",
  unknown: "#f1f5f9",
};
const STATUS_STROKE: Record<StatusKind, string> = {
  possession: "#15803d",
  construction: "#b45309",
  "non-possession": "#1d4ed8",
  mixed: "#0f766e",
  unknown: "#64748b",
};

const SECTORS: SectorDef[] = [
  {
    id: "Future", label: "Future Sector", x: 44, y: 36, w: 176, h: 160,
    blocks: [], cols: 0, note: "North-west land bank — no plots for sale yet",
    plots: null, statusKind: "unknown", statusLabel: "Ask the office", rowKeys: [],
  },
  {
    id: "K", label: "Sector K", x: 232, y: 36, w: 196, h: 160,
    blocks: ["K1", "K2", "K3", "K4", "K5", "K6", "K7", "K8", "K9", "K10"], cols: 5,
    note: "North-west · next to Future Sector and CZ-11 / CZ-12",
    plots: "5,422 plots", statusKind: "construction", statusLabel: "Construction ready", rowKeys: ["Sector K"],
  },
  {
    id: "A", label: "Sector A", x: 440, y: 36, w: 140, h: 160,
    blocks: ["A1", "A2"], cols: 2,
    note: "North · near Northern Entrance, next to Rachna Villas and CZ-1",
    plots: "883 plots", statusKind: "non-possession", statusLabel: "Non-possession", rowKeys: ["Sector A1", "Sector A2"],
  },
  {
    id: "C", label: "Sector C", x: 592, y: 36, w: 200, h: 160,
    blocks: ["C1", "C2", "C3", "C4", "C5", "C6", "C7"], cols: 4,
    note: "North · bordering Sector G and CZ-5, 7 blocks",
    plots: "2,894 plots", statusKind: "mixed", statusLabel: "Mixed — possession in C1, C2, C5", rowKeys: ["Sector C1", "Sector C2", "Sector C3", "Sector C4", "Sector C5", "Sector C6"],
  },
  {
    id: "G", label: "Sector G", x: 804, y: 36, w: 152, h: 160,
    blocks: ["G1", "G2", "G3", "G4"], cols: 2,
    note: "North · between Sectors K / L and C, blocks G1–G4",
    plots: "2,150 plots", statusKind: "possession", statusLabel: "Possession live", rowKeys: ["Sector G"],
  },
  {
    id: "L", label: "Sector L", x: 232, y: 216, w: 180, h: 120,
    blocks: ["L1", "L2", "L3", "L4", "L5", "L6", "L7"], cols: 4,
    note: "West · by the water channel, between K and Main Boulevard",
    plots: "2,039 plots", statusKind: "construction", statusLabel: "Construction ready", rowKeys: ["Sector L"],
  },
  {
    id: "H", label: "Sector H", x: 424, y: 216, w: 80, h: 120,
    blocks: [], cols: 0, note: "Small sector bordering Sectors G and D",
    plots: null, statusKind: "unknown", statusLabel: "Ask the office", rowKeys: [],
  },
  {
    id: "D", label: "Sector D", x: 516, y: 216, w: 140, h: 120,
    blocks: ["D1", "D2", "D4"], cols: 3,
    note: "Centre · along Main Boulevard, next to the DHA Office",
    plots: "1,329 plots", statusKind: "non-possession", statusLabel: "Non-possession", rowKeys: ["Sector D1"],
  },
  {
    id: "J", label: "Sector J", x: 668, y: 216, w: 120, h: 120,
    blocks: ["J1", "J2", "J3", "J4", "J5"], cols: 3,
    note: "One of the largest and most developed sectors",
    plots: "1,825 plots", statusKind: "unknown", statusLabel: "Ask the office", rowKeys: [],
  },
  {
    id: "E", label: "Sector E", x: 800, y: 216, w: 156, h: 120,
    blocks: ["E2", "E3", "E4"], cols: 3,
    note: "East · next to Executive Block, near Baddoki Gosaian",
    plots: "1,300 plots", statusKind: "unknown", statusLabel: "Ask the office", rowKeys: [],
  },
  {
    id: "Q", label: "Sector Q", x: 44, y: 400, w: 176, h: 160,
    blocks: ["Q1", "Q2", "Q3", "Q4"], cols: 2,
    note: "South-west corner · bordering ARY Laguna and the water channel",
    plots: null, statusKind: "non-possession", statusLabel: "Non-possession", rowKeys: ["Sector Q"],
  },
  {
    id: "B", label: "Sector B", x: 232, y: 400, w: 280, h: 160,
    blocks: ["B1", "B2", "B3", "B4", "B5"], cols: 5,
    note: "South · along GT Road, near Main & Southern Entrances",
    plots: "1,653 plots", statusKind: "non-possession", statusLabel: "Non-possession", rowKeys: ["Sector B1", "Sector B4", "Sector B5"],
  },
  {
    id: "M", label: "Sector M", x: 524, y: 400, w: 170, h: 160,
    blocks: ["M1", "M2", "M3", "M4", "M5", "M6"], cols: 3,
    note: "South · along Southern Boulevard, next to CZ-4",
    plots: null, statusKind: "unknown", statusLabel: "Ask the office", rowKeys: [],
  },
  {
    id: "Executive", label: "Executive Block", x: 706, y: 400, w: 130, h: 160,
    blocks: [], cols: 0, note: "Premium low-density enclave between E and CZ-3 · 1 & 2 Kanal",
    plots: "96 plots", statusKind: "possession", statusLabel: "Possession live", rowKeys: ["Executive Block"],
  },
];

const ROWS_BY_SECTOR: Record<string, DhaSector[]> = Object.fromEntries(
  SECTORS.map((s) => [s.id, dhaSectors.filter((r) => s.rowKeys.includes(r.sector))]),
);

/** Find the price row for one block, e.g. "C5" -> the "Sector C5" row. */
function rowForBlock(block: string): DhaSector | undefined {
  return dhaSectors.find((r) => r.sector === `Sector ${block}`);
}

export default function DhaMap() {
  const [selectedSector, setSelectedSector] = useState<SectorDef>(
    SECTORS.find((s) => s.id === "C") ?? SECTORS[0],
  );
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);

  const sector = selectedSector;
  const rows = ROWS_BY_SECTOR[sector.id] ?? [];
  const blockRow = selectedBlock ? rowForBlock(selectedBlock) : undefined;

  const sectorSizes = Array.from(
    new Set(rows.flatMap((r) => r.sizes.split("·").map((x) => x.trim()))),
  ).join(" · ");

  function selectSector(s: SectorDef) {
    setSelectedSector(s);
    setSelectedBlock(null);
  }

  function selectBlock(s: SectorDef, block: string) {
    setSelectedSector(s);
    setSelectedBlock(block);
  }

  return (
    <div>
      {/* The map itself — original SVG drawing */}
      <div className="overflow-x-auto rounded-[24px] bg-white shadow-xl ring-1 ring-slate-200/80">
        <svg
          viewBox="0 0 1000 760"
          className="min-w-[720px] w-full"
          role="img"
          aria-label="Schematic map of DHA Gujranwala showing sectors A to Q, the Executive Block, commercial zones, Main Boulevard, GT Road and the water channel"
        >
          {/* Water channel — western boundary */}
          <rect x="0" y="0" width="34" height="760" fill="#bfdbfe" />
          <text x="17" y="380" fontSize="11" fontWeight="700" fill="#1e40af" textAnchor="middle" transform="rotate(-90 17 380)">
            Water channel — western boundary
          </text>

          {/* North arrow */}
          <g>
            <text x="972" y="22" fontSize="15" fontWeight="900" fill="#0f172a" textAnchor="middle">N</text>
            <text x="972" y="34" fontSize="13" fontWeight="700" fill="#0f172a" textAnchor="middle">↑</text>
          </g>

          {/* Main Boulevard */}
          <rect x="34" y="352" width="922" height="34" fill="#e2e8f0" stroke="#94a3b8" />
          <text x="490" y="373" fontSize="12" fontWeight="700" fill="#334155" textAnchor="middle">
            200-ft Main Boulevard ◆ DHA Office
          </text>

          {/* Southern Boulevard */}
          <rect x="34" y="586" width="922" height="30" fill="#e2e8f0" stroke="#94a3b8" />
          <text x="490" y="605" fontSize="12" fontWeight="700" fill="#334155" textAnchor="middle">
            200-ft Southern Boulevard
          </text>

          {/* GT Road — southern edge */}
          <rect x="0" y="716" width="1000" height="44" fill="#334155" />
          <text x="500" y="742" fontSize="13" fontWeight="800" fill="#ffffff" textAnchor="middle">
            Main GT Road (NH-5) — southern edge of the scheme
          </text>

          {/* Entrances */}
          <g fontSize="11" fontWeight="800" fill="#0f172a">
            <text x="510" y="28" textAnchor="middle">Northern Entrance ↑</text>
            <text x="520" y="708" textAnchor="middle" fill="#ffffff">Main Entrance</text>
            <text x="330" y="708" textAnchor="middle" fill="#ffffff">Southern Entrance</text>
            <text x="130" y="708" textAnchor="middle" fill="#ffffff">Southern Gate</text>
          </g>

          {/* Small features in the gaps between bands */}
          <g fontSize="10" fontWeight="700" fill="#475569">
            <rect x="44" y="200" width="118" height="14" rx="3" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="103" y="210" textAnchor="middle">CZ-11 &amp; CZ-12</text>
            <rect x="440" y="200" width="64" height="14" rx="3" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="472" y="210" textAnchor="middle">CZ-1</text>
            <rect x="512" y="200" width="104" height="14" rx="3" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="564" y="210" textAnchor="middle">Rachna Villas</text>
            <rect x="640" y="200" width="64" height="14" rx="3" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="672" y="210" textAnchor="middle">CZ-5</text>
            <rect x="440" y="336" width="70" height="14" rx="3" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="475" y="346" textAnchor="middle">CZ-2 N</text>
            <rect x="440" y="388" width="70" height="14" rx="3" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="475" y="398" textAnchor="middle">CZ-2 S</text>
            <rect x="848" y="388" width="108" height="14" rx="3" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="902" y="398" textAnchor="middle">CZ-3</text>
            <rect x="700" y="340" width="150" height="14" rx="3" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="775" y="350" textAnchor="middle">Village Baddoki Gosaian</text>
            <rect x="44" y="250" width="120" height="26" rx="3" fill="#dcfce7" stroke="#86efac" />
            <text x="104" y="267" textAnchor="middle">Thatha Cheena Park</text>
            <rect x="44" y="564" width="118" height="18" rx="3" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="103" y="576" textAnchor="middle">ARY Laguna</text>
            <rect x="524" y="564" width="70" height="18" rx="3" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="559" y="576" textAnchor="middle">CZ-4</text>
          </g>

          {/* Sectors */}
          {SECTORS.map((s) => {
            const isSelected = selectedSector.id === s.id;
            const blockArea = { x: s.x + 8, y: s.y + 42, w: s.w - 16, h: s.h - 50 };
            const rowsCount = Math.ceil(s.blocks.length / s.cols);
            const cellW = s.cols > 0 ? (blockArea.w - (s.cols - 1) * 4) / s.cols : 0;
            const cellH = rowsCount > 0 ? Math.min(44, (blockArea.h - (rowsCount - 1) * 4) / rowsCount) : 0;
            return (
              <g
                key={s.id}
                onClick={() => selectSector(s)}
                style={{ cursor: "pointer" }}
                role="button"
                aria-label={`${s.label} — ${s.statusLabel}. Tap for plot sizes and prices.`}
              >
                <rect
                  x={s.x} y={s.y} width={s.w} height={s.h} rx="10"
                  fill={STATUS_FILL[s.statusKind]}
                  stroke={isSelected ? "#dc2626" : STATUS_STROKE[s.statusKind]}
                  strokeWidth={isSelected ? 3 : 1.5}
                />
                <text x={s.x + s.w / 2} y={s.y + 20} fontSize="15" fontWeight="900" fill="#0f172a" textAnchor="middle">
                  {s.label}
                </text>
                <text x={s.x + s.w / 2} y={s.y + 35} fontSize="10" fontWeight="700" fill="#475569" textAnchor="middle">
                  {s.statusLabel}
                </text>
                {s.blocks.length === 0 ? (
                  <text x={s.x + s.w / 2} y={s.y + s.h / 2 + 18} fontSize="10.5" fill="#475569" textAnchor="middle">
                    {s.id === "Future" ? "Land bank" : s.id === "Executive" ? "1 & 2 Kanal plots" : "Tap for details"}
                  </text>
                ) : (
                  s.blocks.map((b, i) => {
                    const col = i % s.cols;
                    const row = Math.floor(i / s.cols);
                    const bx = blockArea.x + col * (cellW + 4);
                    const by = blockArea.y + row * (cellH + 4);
                    const isBlock = selectedBlock === b && isSelected;
                    return (
                      <g
                        key={b}
                        onClick={(e) => { e.stopPropagation(); selectBlock(s, b); }}
                        style={{ cursor: "pointer" }}
                        role="button"
                        aria-label={`Block ${b}`}
                      >
                        <rect
                          x={bx} y={by} width={cellW} height={cellH} rx="5"
                          fill={isBlock ? "#dc2626" : "#ffffff"}
                          stroke={isBlock ? "#991b1b" : "#94a3b8"}
                          strokeWidth={isBlock ? 2 : 1}
                        />
                        <text
                          x={bx + cellW / 2} y={by + cellH / 2 + 4}
                          fontSize="11" fontWeight="800" textAnchor="middle"
                          fill={isBlock ? "#ffffff" : "#0f172a"}
                        >
                          {b}
                        </text>
                      </g>
                    );
                  })
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-slate-700">
        <span className="rounded-full bg-green-100 px-3 py-1 ring-1 ring-green-300">Possession live</span>
        <span className="rounded-full bg-amber-100 px-3 py-1 ring-1 ring-amber-300">Construction ready</span>
        <span className="rounded-full bg-blue-100 px-3 py-1 ring-1 ring-blue-300">Non-possession</span>
        <span className="rounded-full bg-teal-100 px-3 py-1 ring-1 ring-teal-300">Mixed — possession in some blocks</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 ring-1 ring-slate-300">No rate on file — ask the office</span>
      </div>
      <p className="mt-2 text-sm font-semibold text-slate-500">
        Schematic map drawn by The Capital Real Estate — not to scale, based on DHA Gujranwala&apos;s
        Provisional Zoning Plan. Sector boundaries can change as development progresses. Tap a
        sector or a block to see its plots and prices.
      </p>

      {/* Detail panel for the selected sector / block */}
      <div className="mt-4 rounded-[20px] bg-slate-900 p-6 text-white shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-red-300">
              {selectedBlock ? `Block ${selectedBlock} · ${sector.label}` : sector.label}
            </p>
            <h3 className="mt-1 text-2xl font-extrabold">
              {selectedBlock
                ? `Block ${selectedBlock} — ${sector.label}`
                : `${sector.label} — DHA Gujranwala`}
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-slate-300">{sector.note}</p>
          </div>
          <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
            {sector.statusLabel}
          </span>
        </div>

        {blockRow ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-300">Plot sizes</p>
              <p className="mt-1 font-bold">{blockRow.sizes}</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-300">Indicative price</p>
              <p className="mt-1 font-bold">{blockRow.priceNote}</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-300">Status</p>
              <p className="mt-1 font-bold">{blockRow.status}</p>
            </div>
            <p className="text-sm text-slate-300 sm:col-span-3">{blockRow.priceNote}</p>
          </div>
        ) : (
          <>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-300">Plot sizes</p>
                <p className="mt-1 font-bold">
                  {sectorSizes || "Ask the office for sizes and the live rate"}
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-300">Plots in this sector</p>
                <p className="mt-1 font-bold">{sector.plots ?? "Ask the office"}</p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-300">Blocks</p>
                <p className="mt-1 font-bold">
                  {sector.blocks.length > 0 ? sector.blocks.join(" · ") : "—"}
                </p>
              </div>
            </div>
            {rows.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {rows.map((r) => (
                  <li key={r.sector} className="rounded-xl bg-white/10 p-4 text-sm">
                    <span className="font-bold">{r.sector.replace("Sector ", "")}</span>
                    {" · "}{r.sizes} · {r.status} ·{" "}
                    <span className="font-bold text-red-300">{r.priceNote}</span>
                    <span className="text-slate-300"> — {r.priceNote}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-slate-300">
                No price row on file for this sector yet — ask the office on WhatsApp for
                the live rate and available plots.
              </p>
            )}
          </>
        )}

        <p className="mt-4 text-xs text-slate-400">
          Indicative prices — checked 3 Dec 2026, from our DHA price guide. Not live quotes
          and not official DHA prices. Confirm the live rate with the office before paying anything.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/dha-gujranwala" className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-900 hover:bg-red-100">
            Full DHA price guide →
          </Link>
        </div>
      </div>
    </div>
  );
}

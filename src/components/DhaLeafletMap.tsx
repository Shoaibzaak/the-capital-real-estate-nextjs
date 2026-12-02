"use client";

import { useEffect, useRef } from "react";
import { agency, dhaSectors as codeSectors, type DhaSector } from "@/data/projects";
import "leaflet/dist/leaflet.css";

/**
 * DHA Gujranwala — interactive Leaflet map.
 *
 * Original map built on our own site with Leaflet (open source), using
 * OpenStreetMap streets and Esri satellite imagery as base layers.
 * Sector markers are APPROXIMATE positions arranged per DHA Gujranwala's
 * Provisional Zoning Plan — confirm the exact plot location with our
 * office before visiting. Centre verified against OpenStreetMap:
 * DHA Gujranwala relation, lat 32.2856, lon 74.1229.
 *
 * Prices / sizes / status in the popups come only from the site's own
 * dhaSectors data. Sectors with no row say "Ask the office".
 */

type Status = "possession" | "ready" | "non-possession" | "unknown" | "office";

const STATUS_COLOR: Record<Status, string> = {
  possession: "#16a34a",
  ready: "#d97706",
  "non-possession": "#2563eb",
  unknown: "#64748b",
  office: "#dc2626",
};

interface SectorPin {
  key: string;
  label: string;
  short: string;
  lat: number;
  lon: number;
  status: Status;
  /** Prefix used to match rows in dhaSectors (e.g. "Sector A" matches A1/A2). */
  match?: string;
  blurb?: string;
}

const PINS: SectorPin[] = [
  { key: "office", label: "Our Office — The Capital Real Estate", short: "★", lat: 32.2802, lon: 74.1405, status: "office", blurb: agency.address },
  { key: "dha-office", label: "DHA Office", short: "DHA", lat: 32.29, lon: 74.13, status: "unknown", blurb: "DHA Gujranwala Head Office, Main Boulevard" },
  { key: "a", label: "Sector A", short: "A", lat: 32.2945, lon: 74.135, status: "non-possession", match: "Sector A" },
  { key: "b", label: "Sector B", short: "B", lat: 32.2745, lon: 74.145, status: "non-possession", match: "Sector B" },
  { key: "c", label: "Sector C", short: "C", lat: 32.294, lon: 74.12, status: "possession", match: "Sector C" },
  { key: "d", label: "Sector D", short: "D", lat: 32.286, lon: 74.128, status: "non-possession", match: "Sector D" },
  { key: "e", label: "Sector E", short: "E", lat: 32.282, lon: 74.138, status: "unknown", match: "Sector E" },
  { key: "g", label: "Sector G", short: "G", lat: 32.293, lon: 74.108, status: "possession", match: "Sector G" },
  { key: "h", label: "Sector H", short: "H", lat: 32.288, lon: 74.118, status: "unknown" },
  { key: "j", label: "Sector J", short: "J", lat: 32.284, lon: 74.148, status: "unknown" },
  { key: "k", label: "Sector K", short: "K", lat: 32.293, lon: 74.095, status: "ready", match: "Sector K" },
  { key: "l", label: "Sector L", short: "L", lat: 32.284, lon: 74.098, status: "ready", match: "Sector L" },
  { key: "m", label: "Sector M", short: "M", lat: 32.273, lon: 74.13, status: "unknown" },
  { key: "q", label: "Sector Q", short: "Q", lat: 32.273, lon: 74.1, status: "non-possession", match: "Sector Q" },
  { key: "exec", label: "Executive Block", short: "EX", lat: 32.283, lon: 74.133, status: "possession", match: "Executive Block" },
  { key: "rachna", label: "Rachna Villas", short: "RV", lat: 32.296, lon: 74.14, status: "unknown", blurb: "Gated villa community near Sector A" },
  { key: "ary", label: "ARY Laguna", short: "AL", lat: 32.27, lon: 74.096, status: "unknown", blurb: "Residential enclave near Sector Q" },
  { key: "cz2", label: "Commercial Zone 2", short: "CZ2", lat: 32.2785, lon: 74.1435, status: "unknown", blurb: "Commercial plots on Main Boulevard — our office is here" },
];

function popupHtml(pin: SectorPin, dhaSectors: DhaSector[], checkedOn: string): string {
  const rows = pin.match ? dhaSectors.filter((s) => s.sector.startsWith(pin.match as string)) : [];
  let body = "";
  if (pin.key === "office") {
    body = `<p style="margin:4px 0 0">${agency.address}</p><p style="margin:4px 0 0"><strong>WhatsApp:</strong> ${agency.phoneDisplay}</p>`;
  } else if (rows.length > 0) {
    const status = rows[0].status;
    body = `<p style="margin:4px 0 0"><strong>Status:</strong> ${status}</p>` +
      rows.map((r) => `<p style="margin:4px 0 0"><strong>${r.sector}:</strong> ${r.sizes} — ${r.priceNote}</p>`).join("");
  } else {
    body = `<p style="margin:4px 0 0">Ask the office for the live rate.</p>`;
  }
  if (pin.blurb && pin.key !== "office") {
    body += `<p style="margin:4px 0 0;color:#475569">${pin.blurb}</p>`;
  }
  return `<div style="min-width:200px;max-width:260px"><strong style="font-size:15px">${pin.label}</strong>${body}<p style="margin:6px 0 0;font-size:12px;color:#64748b">Indicative prices, checked ${checkedOn}. Confirm the live rate with our office.</p></div>`;
}

export default function DhaLeafletMap({
  compact = false,
  sectors,
  checkedOn = "3 Dec 2026",
}: {
  compact?: boolean;
  /** Sector prices — from the Google Sheet when the page passes them, otherwise the code data. */
  sectors?: DhaSector[];
  checkedOn?: string;
}) {
  const dhaSectors = sectors ?? codeSectors;
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | null = null;
    let cancelled = false;

    (async () => {
      const L = await import("leaflet");
      if (cancelled || !mapRef.current) return;

      const streets = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      });
      const satellite = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 19,
          attribution: "Esri, Maxar, Earthstar Geographics",
        }
      );

      map = L.map(mapRef.current, {
        center: [32.2856, 74.1229],
        zoom: 14,
        layers: [streets],
        scrollWheelZoom: true,
      });
      L.control.scale().addTo(map);
      L.control.layers({ Streets: streets, Satellite: satellite }).addTo(map);

      for (const pin of PINS) {
        const color = STATUS_COLOR[pin.status];
        const icon = L.divIcon({
          className: "",
          html:
            `<div style="display:flex;align-items:center;justify-content:center;min-width:30px;height:30px;padding:0 6px;border-radius:9999px;background:${color};color:#fff;font-weight:800;font-size:12px;border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35);white-space:nowrap">${pin.short}</div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15],
          popupAnchor: [0, -16],
        });
        L.marker([pin.lat, pin.lon], { icon }).addTo(map).bindPopup(popupHtml(pin, dhaSectors, checkedOn));
      }
    })();

    return () => {
      cancelled = true;
      if (map) {
        map.remove();
        map = null;
      }
    };
  }, [dhaSectors, checkedOn]);

  return (
    <div>
      <div
        ref={mapRef}
        className={`w-full overflow-hidden rounded-[24px] ring-1 ring-slate-200/80 ${compact ? "h-[320px]" : "h-[420px] md:h-[520px]"}`}
        role="application"
        aria-label="Interactive map of DHA Gujranwala sectors"
      />
      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
        <span className="flex items-center gap-1.5"><span className="inline-block h-3.5 w-3.5 rounded-full" style={{ background: STATUS_COLOR.possession }} /> Possession live</span>
        <span className="flex items-center gap-1.5"><span className="inline-block h-3.5 w-3.5 rounded-full" style={{ background: STATUS_COLOR.ready }} /> Construction ready</span>
        <span className="flex items-center gap-1.5"><span className="inline-block h-3.5 w-3.5 rounded-full" style={{ background: STATUS_COLOR["non-possession"] }} /> Non-possession</span>
        <span className="flex items-center gap-1.5"><span className="inline-block h-3.5 w-3.5 rounded-full" style={{ background: STATUS_COLOR.office }} /> Our office</span>
        <span className="flex items-center gap-1.5"><span className="inline-block h-3.5 w-3.5 rounded-full" style={{ background: STATUS_COLOR.unknown }} /> Ask the office</span>
      </div>
      <p className="mt-2 text-sm text-slate-500">
        Interactive map powered by Leaflet with OpenStreetMap streets and Esri satellite imagery.
        Tap a marker to see that sector&apos;s plot sizes, status and indicative prices. Sector
        markers are approximate — confirm the exact plot location with our office before visiting.
      </p>
    </div>
  );
}

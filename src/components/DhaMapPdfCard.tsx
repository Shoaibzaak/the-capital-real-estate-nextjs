import Image from "next/image";

/**
 * Full DHA Gujranwala map as a PDF, branded by The Capital Real Estate.
 *
 * The PDF is the owner's own poster from Google Drive
 * ("CAPITAL ESTATE DHA GRW.pdf") — every DHA sector, block and commercial
 * zone on one printable map, with The Capital Real Estate, Zahid Khan
 * (C.E.O), the office number 0300-6469048 and the office address on it.
 * It lives in public/dha-map.pdf and opens at /dha-map.pdf (about 34 MB).
 * The preview image is a small render of the same poster.
 */
export default function DhaMapPdfCard() {
  return (
    <div className="mt-6 overflow-hidden rounded-[24px] bg-slate-900 text-white shadow-xl">
      <div className="grid md:grid-cols-2">
        <div className="relative min-h-[180px] md:min-h-[240px]">
          <Image
            src="/dha-map-preview.jpg"
            alt="Full DHA Gujranwala map — The Capital Real Estate"
            fill
            className="object-cover object-top"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-8 md:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-red-300">Free PDF · All DHA Gujranwala</p>
          <h3 className="mt-2 text-2xl font-extrabold">The full DHA map — one printable PDF</h3>
          <p className="mt-2 text-slate-300">
            Every sector, block and commercial zone on a single map — with The Capital Real Estate,
            Zahid Khan (C.E.O) and our office number on it. Save it, print it, or share it with a buyer.
          </p>
          <div className="mt-5">
            <a
              href="/dha-map.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700"
            >
              View full DHA map (PDF) →
            </a>
            <p className="mt-2 text-xs text-slate-400">PDF · about 34 MB · opens in a new tab</p>
          </div>
        </div>
      </div>
    </div>
  );
}

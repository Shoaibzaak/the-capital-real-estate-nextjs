import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Image from "next/image";
import { agency, team } from "@/data/projects";
import ContactForm from "@/components/ContactForm";
import { WhatsAppCta } from "@/components/WhatsAppButton";

const DhaLeafletMap = dynamic(() => import("@/components/DhaLeafletMap"), { ssr: false });

export const metadata: Metadata = {
  title: "Contact Us | The Capital Real Estate",
  description: "Contact The Capital Real Estate in DHA Gujranwala — email, hours and enquiry form.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Contact Us</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">Talk to a consultant</h1>
      <p className="mt-2 max-w-2xl text-slate-600">Share your requirements and we will get back to you — usually within one working day.</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="space-y-4 rounded-[24px] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80">
            <p><strong>Office:</strong> {agency.address}</p>
            <p><strong>Phone:</strong> {agency.phoneDisplay}</p>
            <p><strong>Email:</strong> <a className="text-brand-600 hover:underline" href={`mailto:${agency.email}`}>{agency.email}</a></p>
            <p><strong>Hours:</strong> {agency.hours}</p>
            <WhatsAppCta message="Hello The Capital Real Estate, I want to ask about a property in Gujranwala." />
            <p className="text-xs text-slate-500">Fastest reply is usually on WhatsApp ({agency.phoneDisplay}) — or use the form / email us.</p>
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl ring-1 ring-slate-200/80">
            <DhaLeafletMap compact />
            <p className="bg-white px-4 py-3 text-sm text-slate-600">
              Find us at {agency.address}.{" "}
              <a
                className="font-bold text-brand-600 hover:underline"
                href="https://www.openstreetmap.org/?mlat=32.2856&mlon=74.1229#map=14/32.2856/74.1229"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in OpenStreetMap →
              </a>
            </p>
          </div>
          <div className="mt-6 rounded-[24px] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80">
            <h2 className="text-lg font-bold text-slate-900">Meet the team</h2>
            <div className="mt-4 space-y-4">
              {team.map((m) => (
                <div key={m.name} className="flex gap-4">
                  {m.photo ? (
                    <Image src={m.photo} alt={m.name} width={96} height={96} quality={90} className="h-12 w-12 shrink-0 rounded-full object-cover object-top" />
                  ) : (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-black text-white">
                      {m.initials}
                    </span>
                  )}
                  <div>
                    <p className="font-bold text-slate-900">{m.name} <span className="font-semibold text-brand-600">· {m.role}</span></p>
                    <p className="text-sm text-slate-600">{m.bio}</p>
                    {m.phoneDisplay && (
                      <p className="mt-1 text-sm font-semibold">
                        <a className="text-brand-600 hover:underline" href={`tel:+${m.phone}`}>{m.phoneDisplay}</a>
                        {" · "}
                        <a className="text-brand-600 hover:underline" href={`https://wa.me/${m.phone}`} target="_blank" rel="noopener noreferrer">WhatsApp {m.name.split(" ")[0]}</a>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Office WhatsApp stays {agency.phoneDisplay} — Waseem&apos;s number above is for marketing enquiries.
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { agency } from "@/data/projects";
import ContactForm from "@/components/ContactForm";
import { WhatsAppCta } from "@/components/WhatsAppButton";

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
            <WhatsAppCta message="Hello The Capital Real Estate, I want to ask about a property in Gujranwala / Dubai." />
            <p className="text-xs text-slate-500">Fastest reply is usually on WhatsApp (+92 300 6469048) — or use the form / email us.</p>
          </div>
          <div className="mt-6 flex h-64 items-center justify-center rounded-2xl bg-slate-100 text-center text-sm text-slate-500">
            <p>Map placeholder —<br />embed a Google Map of Office No. 16, Main Road, DHA Gujranwala here<br />when you go live (see README.md).</p>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}

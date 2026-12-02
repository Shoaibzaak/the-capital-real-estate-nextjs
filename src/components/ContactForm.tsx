"use client";

import { useState } from "react";
import { whatsappLink } from "@/components/WhatsAppButton";

/**
 * Enquiry form — FREE, no backend, no email service, no database.
 *
 * On submit it builds a prefilled WhatsApp message from the form fields
 * and opens the office WhatsApp chat (wa.me/923006469048) in a new tab.
 * Be honest in the UI: wa.me only OPENS the chat with the message typed
 * in — the visitor must tap "Send" inside WhatsApp for the enquiry to
 * actually reach the office. The success screen says exactly that and
 * offers an "Open WhatsApp again" button in case the tab didn't open.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [waHref, setWaHref] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Buying");
  const [message, setMessage] = useState("");

  if (sent) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <p className="text-2xl">✓</p>
        <h2 className="mt-2 text-xl font-bold text-slate-900">Your enquiry is ready in WhatsApp{name ? `, ${name}` : ""}!</h2>
        <p className="mt-2 text-sm text-slate-600">
          WhatsApp should have opened with your enquiry already typed in. Please tap{" "}
          <strong className="text-slate-900">Send</strong> inside WhatsApp — only then does it reach our
          office. If WhatsApp didn&apos;t open, use the button below.
        </p>
        {waHref && (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full bg-[#25d366] px-6 py-3 font-bold text-white hover:bg-[#1eb856]"
          >
            Open WhatsApp again →
          </a>
        )}
        <button onClick={() => setSent(false)} className="mt-4 block w-full font-bold text-brand-600 hover:underline">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form
      className="rounded-2xl border p-6 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        const lines = [
          "Hello The Capital Real Estate, I have an enquiry from the website:",
          "",
          `Name: ${name}`,
          `Phone: ${phone}`,
          email ? `Email: ${email}` : "",
          `Interested in: ${interest}`,
          "",
          message,
        ].filter((l) => l !== "");
        const href = whatsappLink(lines.join("\n"));
        setWaHref(href);
        setSent(true);
        if (href) window.open(href, "_blank", "noopener,noreferrer");
      }}
    >
      <h2 className="text-xl font-bold text-slate-900">Send an enquiry</h2>
      <p className="mt-1 text-sm text-slate-500">
        Your enquiry opens in WhatsApp — free, no account needed. Tap Send in WhatsApp to deliver it to our office.
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="block text-sm font-semibold">Name
          <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2.5" placeholder="Your name" />
        </label>
        <label className="block text-sm font-semibold">Phone
          <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2.5" placeholder="+92 3xx xxxxxxx" />
        </label>
        <label className="block text-sm font-semibold">Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2.5" placeholder="you@example.com" />
        </label>
        <label className="block text-sm font-semibold">I&apos;m interested in
          <select value={interest} onChange={(e) => setInterest(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2.5">
            <option>Buying</option>
            <option>Selling</option>
            <option>Investing in Gujranwala</option>
            <option>Consultancy</option>
          </select>
        </label>
        <label className="block text-sm font-semibold md:col-span-2">Message
          <textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2.5" placeholder="e.g. 5 Marla plot in DHA Gujranwala, budget PKR 30 lakh…" />
        </label>
      </div>
      <button type="submit" className="mt-5 w-full rounded-full bg-brand-600 py-3 font-bold text-white hover:bg-brand-700">Send Enquiry on WhatsApp</button>
    </form>
  );
}

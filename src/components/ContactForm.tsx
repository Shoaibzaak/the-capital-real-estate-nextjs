"use client";

import { useState } from "react";

/**
 * Static demo form — no backend yet.
 * On submit it shows a success message and logs the enquiry.
 * To go full-stack, POST this to /api/contact (see README.md).
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  if (sent) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <p className="text-2xl">✓</p>
        <h2 className="mt-2 text-xl font-bold text-slate-900">Thank you{name ? `, ${name}` : ""}!</h2>
        <p className="mt-2 text-sm text-slate-600">
          Your enquiry has been noted. In this static demo it is not sent anywhere yet — connect it to an API route or email service (see README.md) to receive enquiries for real.
        </p>
        <button onClick={() => setSent(false)} className="mt-4 font-bold text-brand-600 hover:underline">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form
      className="rounded-2xl border p-6 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <h2 className="text-xl font-bold text-slate-900">Send an enquiry</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="block text-sm font-semibold">Name
          <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2.5" placeholder="Your name" />
        </label>
        <label className="block text-sm font-semibold">Phone
          <input required type="tel" className="mt-1 w-full rounded-lg border px-3 py-2.5" placeholder="+92 3xx xxxxxxx" />
        </label>
        <label className="block text-sm font-semibold">Email
          <input type="email" className="mt-1 w-full rounded-lg border px-3 py-2.5" placeholder="you@example.com" />
        </label>
        <label className="block text-sm font-semibold">I&apos;m interested in
          <select className="mt-1 w-full rounded-lg border px-3 py-2.5">
            <option>Buying</option>
            <option>Selling</option>
            <option>Investing in Gujranwala</option>
            <option>Consultancy</option>
          </select>
        </label>
        <label className="block text-sm font-semibold md:col-span-2">Message
          <textarea required rows={4} className="mt-1 w-full rounded-lg border px-3 py-2.5" placeholder="e.g. 5 Marla plot in DHA Gujranwala, budget PKR 30 lakh…" />
        </label>
      </div>
      <button type="submit" className="mt-5 w-full rounded-full bg-brand-600 py-3 font-bold text-white hover:bg-brand-700">Send Enquiry</button>
    </form>
  );
}

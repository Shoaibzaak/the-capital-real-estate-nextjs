"use client";

import { useRef, useState } from "react";
import { answerQuestion, QUICK_QUESTIONS, type PriceData } from "@/lib/assistant";
import { agency } from "@/data/projects";

interface Msg {
  role: "user" | "assistant";
  text: string;
}

/**
 * FREE AI CHAT ASSISTANT — floating button on every page.
 * Answers locally from the site's static data (see src/lib/assistant.ts).
 * No API call, no API key, no cost. The /api/chat route is only a stub
 * for a future LLM upgrade — this widget does not call it.
 */
export default function AiAssistant({ priceData }: { priceData?: PriceData }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: "Hello! I'm the Capital Real Estate assistant — free to use, right here on the site. Ask me any DHA sector and size price (for example \"5 Marla in Sector A\" or \"1 Kanal in Executive Block\") — I answer from our DHA rate sheet — or ask about any Gujranwala society, our team, or our office and hours.",
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  function ask(text: string) {
    const q = text.trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q }, { role: "assistant", text: answerQuestion(q, priceData) }]);
    setInput("");
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-5 z-50 flex h-[480px] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border bg-white shadow-2xl">
          <div className="bg-slate-900 px-4 py-3 text-white">
            <p className="font-bold">Capital Real Estate Assistant</p>
            <p className="text-xs text-slate-300">
              Free assistant · answers from our DHA rate sheet · {agency.hours}
            </p>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`whitespace-pre-line rounded-xl px-3 py-2 ${
                  m.role === "user" ? "ml-8 bg-brand-600 text-white" : "mr-8 bg-slate-100 text-slate-800"
                }`}
              >
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="border-t px-3 py-2">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_QUESTIONS.slice(0, 3).map((q) => (
                <button
                  key={q}
                  onClick={() => ask(q)}
                  className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                >
                  {q}
                </button>
              ))}
            </div>
            <div className="mt-2 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && ask(input)}
                placeholder="Ask about a society, size or price…"
                className="min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm"
                aria-label="Ask the assistant"
              />
              <button onClick={() => ask(input)} className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-bold text-white hover:bg-brand-700">
                Send
              </button>
            </div>
            <p className="mt-2 text-[11px] text-slate-400">
              Prices shown are indicative — confirm the live rate with the office at{" "}
              <a className="underline" href={`mailto:${agency.email}`}>{agency.email}</a>.
            </p>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-2xl text-white shadow-lg hover:bg-brand-700"
      >
        {open ? "✕" : "💬"}
      </button>
    </>
  );
}

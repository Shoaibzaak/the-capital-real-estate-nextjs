import { NextResponse } from "next/server";

/**
 * /api/chat — STUB for a future LLM upgrade. NOT used by the site today.
 *
 * The free assistant on the site (src/components/AiAssistant.tsx) answers
 * locally from static data via src/lib/assistant.ts — no API call, no key,
 * no cost. This route exists so a real LLM can be plugged in later without
 * changing the widget:
 *   1. Add an LLM API key to .env.local (e.g. GEMINI_API_KEY).
 *   2. In this route, call the LLM with the user's question + a short
 *      summary of src/data/projects.ts and src/data/gujranwala-areas.ts
 *      as context, and return { reply }.
 *   3. In AiAssistant.tsx, replace the local answerQuestion() call with
 *      fetch("/api/chat", { method: "POST", body: JSON.stringify({ message }) }).
 * Until then, this route simply tells the caller to use the free local
 * assistant. No paid API is called and no key is required.
 */
export async function POST() {
  return NextResponse.json({
    reply:
      "The free local assistant is active — it answers from the site's own listings and price guides. A live LLM is not connected yet; see src/app/api/chat/route.ts for how to plug one in later.",
    source: "local-assistant-stub",
  });
}

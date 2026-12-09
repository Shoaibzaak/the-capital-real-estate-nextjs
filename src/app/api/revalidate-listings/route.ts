import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/**
 * Instant refresh for the listings from the Google Sheet.
 *
 * GET /api/revalidate-listings?secret=<PRICES_REVALIDATE_SECRET>
 * Revalidates every page that shows listings (home, DHA Plots & Files,
 * the projects list and detail pages) so the next visitor sees the Sheet's
 * newest listings right away, instead of waiting for the hourly re-check.
 * Wrong or missing secret → 401. It shares the secret with
 * /api/revalidate-prices — the secret lives only in the Vercel env var
 * PRICES_REVALIDATE_SECRET, never in the repo.
 */
export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  const expected = process.env.PRICES_REVALIDATE_SECRET;
  if (!expected || secret !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  revalidatePath("/", "layout");
  return NextResponse.json({
    revalidated: true,
    paths: ["layout: /"],
    at: new Date().toISOString(),
  });
}

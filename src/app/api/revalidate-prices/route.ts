import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/**
 * Instant refresh for the DHA prices from the Google Sheet.
 *
 * GET /api/revalidate-prices?secret=<PRICES_REVALIDATE_SECRET>
 * Revalidates the home page and the DHA page so the next visitor sees the
 * Sheet's newest prices right away, instead of waiting for the hourly
 * re-check. Wrong or missing secret → 401. The secret lives only in the
 * Vercel env var PRICES_REVALIDATE_SECRET, never in the repo.
 */
export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  const expected = process.env.PRICES_REVALIDATE_SECRET;
  if (!expected || secret !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  revalidatePath("/");
  revalidatePath("/dha-gujranwala");
  return NextResponse.json({
    revalidated: true,
    paths: ["/", "/dha-gujranwala"],
    at: new Date().toISOString(),
  });
}

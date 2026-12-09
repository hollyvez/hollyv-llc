import { NextResponse } from "next/server";
import { MOCK_PEOPLE } from "@/lib/mock-data";

export const runtime = "nodejs";

const WIKIDATA_API = "https://www.wikidata.org/w/api.php";
const UA = "Flatlined/1.0 (lemort-app)";
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

type Status = { status: "alive" | "dead"; diedAt: string | null };
let cache: { statuses: Record<string, Status>; ts: number } | null = null;

/**
 * GET /api/leaderboard
 *
 * Live alive/dead status for the leaderboard's seed people, read from
 * Wikidata's date of death (P570). Keyed by wikidataId.
 */
export async function GET() {
  if (cache && Date.now() - cache.ts < CACHE_TTL) {
    return NextResponse.json({ statuses: cache.statuses });
  }

  const ids = MOCK_PEOPLE.map((p) => p.wikidataId).filter(Boolean);
  try {
    const res = await fetch(WIKIDATA_API, {
      method: "POST",
      headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        action: "wbgetentities",
        ids: ids.join("|"),
        props: "claims",
        format: "json",
      }).toString(),
    });
    const data = (await res.json()) as {
      entities?: Record<string, { claims?: { P570?: { mainsnak?: { datavalue?: { value?: { time?: string } } } }[] } }>;
    };

    const statuses: Record<string, Status> = {};
    for (const id of ids) {
      const time = data.entities?.[id]?.claims?.P570?.[0]?.mainsnak?.datavalue?.value?.time;
      // Wikidata times look like "+2026-12-05T00:00:00Z"
      const diedAt = time ? time.replace(/^\+/, "").slice(0, 10) : null;
      statuses[id] = { status: time ? "dead" : "alive", diedAt };
    }

    cache = { statuses, ts: Date.now() };
    return NextResponse.json({ statuses });
  } catch (err) {
    console.error("[/api/leaderboard]", err);
    // Fall back to the seed data's own statuses
    return NextResponse.json({ statuses: cache?.statuses ?? {} });
  }
}

import { NextResponse } from "next/server";
import type { AnalyticsEventName, AnalyticsEventPayload } from "@/types/content";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const ALLOWED_EVENTS: AnalyticsEventName[] = [
  "product_view",
  "collection_view",
  "affiliate_click",
  "search",
  "add_favorite",
  "newsletter_signup",
];

// Bounded per-instance deduplication map for rapid duplicate clicks
const seenEventIds = new Map<string, number>();
const DEDUPE_TTL_MS = 60_000;

function isDuplicateServerEvent(key: string): boolean {
  const now = Date.now();
  if (seenEventIds.size > 5000) {
    for (const [k, expiresAt] of seenEventIds.entries()) {
      if (expiresAt <= now) seenEventIds.delete(k);
    }
  }
  const existing = seenEventIds.get(key);
  if (existing && existing > now) {
    return true;
  }
  seenEventIds.set(key, now + DEDUPE_TTL_MS);
  return false;
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = await checkRateLimit(`rl:analytics:${ip}`, 30, 60);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        {
          status: 429,
          headers: { "Retry-After": String(rate.resetSeconds) },
        }
      );
    }

    const payload = (await request.json()) as Partial<AnalyticsEventPayload>;
    if (!payload.event || !ALLOWED_EVENTS.includes(payload.event)) {
      return NextResponse.json({ error: "Invalid event type" }, { status: 400 });
    }

    const dedupeKey = payload.eventId
      ? `id:${payload.eventId}`
      : `sig:${ip}:${payload.event}:${payload.productId ?? ""}:${payload.pageUrl ?? ""}`;

    if (isDuplicateServerEvent(dedupeKey)) {
      return NextResponse.json(
        { recorded: false, deduplicated: true },
        { status: 202 }
      );
    }

    const webhookUrl = process.env.ANALYTICS_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: payload.eventId ?? null,
          event: payload.event,
          productId: payload.productId ?? null,
          collectionSource: payload.collectionSource ?? null,
          articleSource: payload.articleSource ?? null,
          pageUrl: payload.pageUrl ?? null,
          timestamp: payload.timestamp ?? new Date().toISOString(),
          deviceCategory: payload.deviceCategory ?? null,
        }),
      });

      return NextResponse.json({ recorded: true, mode: "webhook" });
    }

    return NextResponse.json(
      { recorded: false, mode: "local-browser-only" },
      { status: 202 }
    );
  } catch (err) {
    console.error("Analytics route error:", err);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

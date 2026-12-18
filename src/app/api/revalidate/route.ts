import crypto from "crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Granular cache-tag invalidation endpoint for CMS updates.
 * Uses stale-while-revalidate (`revalidateTag(tag, 'max')`) so cached pages
 * keep serving immediately during Pinterest traffic spikes while refreshing in the background.
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = await checkRateLimit(`rl:revalidate:${ip}`, 10, 60);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many revalidation requests" },
        { status: 429, headers: { "Retry-After": String(rate.resetSeconds) } }
      );
    }

    const secret = process.env.REVALIDATE_SECRET?.trim();
    if (!secret) {
      return NextResponse.json(
        { error: "REVALIDATE_SECRET is not configured on the server" },
        { status: 503 }
      );
    }

    const authHeader = request.headers.get("authorization") ?? "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : "";

    if (!token || !safeCompare(token, secret)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as { tags?: string[] };
    const tags = Array.isArray(body.tags)
      ? body.tags.filter((t) => typeof t === "string" && t.length > 0 && t.length < 120)
      : [];

    if (tags.length === 0) {
      return NextResponse.json(
        { error: "Provide at least one cache tag to invalidate" },
        { status: 400 }
      );
    }

    for (const tag of tags.slice(0, 20)) {
      revalidateTag(tag, "max");
    }

    return NextResponse.json({
      revalidated: true,
      tags: tags.slice(0, 20),
    });
  } catch (err) {
    console.error("Revalidate route error:", err);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

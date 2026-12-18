import crypto from "crypto";
import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { getIntegrationStatus } from "@/lib/config";

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Protected admin status endpoint.
 * Never allows unauthenticated read/write access when ADMIN_API_TOKEN is configured,
 * and rejects mutations until real auth + database credentials are provisioned.
 */
export async function GET(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = await checkRateLimit(`rl:admin:${ip}`, 20, 60);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { status: 429, headers: { "Retry-After": String(rate.resetSeconds) } }
      );
    }

    const adminToken = process.env.ADMIN_API_TOKEN?.trim();
    if (!adminToken) {
      return NextResponse.json(
        { error: "Admin API authentication is not configured (ADMIN_API_TOKEN missing)." },
        { status: 503 }
      );
    }

    const authHeader = request.headers.get("authorization") ?? "";
    const provided = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : "";

    if (!provided || !safeCompare(provided, adminToken)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json({
      authenticated: true,
      integrations: getIntegrationStatus(),
    });
  } catch (err) {
    console.error("Admin status route error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST() {
  return NextResponse.json(
    {
      error:
        "Direct write operations require connecting Supabase Auth and Postgres (see supabase/schema.sql).",
    },
    { status: 503 }
  );
}

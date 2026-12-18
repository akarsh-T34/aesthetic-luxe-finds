import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = await checkRateLimit(`rl:newsletter:${ip}`, 5, 60);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          subscribed: false,
          message: "Too many subscription attempts. Please wait a minute and try again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rate.resetSeconds),
            "X-RateLimit-Limit": String(rate.limit),
            "X-RateLimit-Remaining": "0",
          },
        }
      );
    }

    const body = (await request.json()) as {
      email?: string;
      consent?: boolean;
      website?: string;
    };

    // Honeypot bot rejection
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { subscribed: false, message: "Invalid submission." },
        { status: 400 }
      );
    }

    const email = body.email?.trim() ?? "";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { subscribed: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!body.consent) {
      return NextResponse.json(
        {
          subscribed: false,
          message: "Privacy consent is required to subscribe.",
        },
        { status: 400 }
      );
    }

    const provider = process.env.NEWSLETTER_PROVIDER?.trim().toLowerCase();
    const apiKey = process.env.NEWSLETTER_API_KEY?.trim();
    const audienceId = process.env.NEWSLETTER_AUDIENCE_ID?.trim();

    if (!provider || !apiKey) {
      return NextResponse.json(
        {
          subscribed: false,
          configured: false,
          message:
            "Newsletter subscription is currently awaiting email provider configuration (NEWSLETTER_PROVIDER & NEWSLETTER_API_KEY).",
        },
        { status: 503 }
      );
    }

    if (provider === "resend" && audienceId) {
      const res = await fetch(
        `https://api.resend.com/audiences/${encodeURIComponent(audienceId)}/contacts`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, unsubscribed: false }),
        }
      );

      if (!res.ok) {
        return NextResponse.json(
          {
            subscribed: false,
            configured: true,
            message:
              "The email provider could not confirm your subscription. Please try again later.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          subscribed: true,
          configured: true,
          message: "Thank you for subscribing to The Luxe Edit.",
        },
        {
          headers: {
            "X-RateLimit-Remaining": String(rate.remaining),
          },
        }
      );
    }

    return NextResponse.json(
      {
        subscribed: false,
        configured: false,
        message:
          "Configured newsletter provider requires NEWSLETTER_AUDIENCE_ID or a supported provider adapter.",
      },
      { status: 503 }
    );
  } catch (err) {
    console.error("Newsletter subscription error:", err);
    return NextResponse.json(
      { subscribed: false, message: "Invalid subscription request." },
      { status: 400 }
    );
  }
}

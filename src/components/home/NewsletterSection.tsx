"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setMessage("Please confirm that you agree to receive editorial emails.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, consent: true, website }),
      });

      const data = (await res.json()) as {
        subscribed?: boolean;
        message?: string;
      };

      if (res.ok && data.subscribed) {
        setStatus("success");
        setMessage(
          data.message ||
            "Welcome to The Luxe Edit. Please check your inbox for confirmation."
        );
        setEmail("");
        trackEvent("newsletter_signup");
      } else {
        setStatus("error");
        setMessage(
          data.message ||
            "Newsletter subscription is currently unavailable because an email provider has not been connected yet."
        );
      }
    } catch {
      setStatus("error");
      setMessage("Unable to reach the newsletter service right now. Please try again.");
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-[#FFFFFF] border-y border-[#E9E1D5]"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A] mb-3">
          Weekly Curated Dispatch
        </p>
        <h2
          id="newsletter-heading"
          className="font-editorial text-3xl sm:text-4xl text-[#222222] mb-4"
        >
          The Luxe Edit
        </h2>
        <p className="text-sm sm:text-base text-[#77716A] max-w-xl mx-auto leading-relaxed mb-8">
          Get beautiful home inspiration and carefully selected finds delivered
          to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4">
          {/* Honeypot field to reduce automated bot submissions */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="luxe-edit-website">Website</label>
            <input
              id="luxe-edit-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="luxe-edit-email" className="sr-only">
              Email address
            </label>
            <input
              id="luxe-edit-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 bg-[#F8F6F2] border border-[#E9E1D5] px-4 py-3 text-sm text-[#222222] placeholder:text-[#77716A] focus:border-[#C8A96A] focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="px-7 py-3 bg-[#222222] text-[#FFFFFF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#C8A96A] transition-colors disabled:opacity-60"
            >
              {status === "submitting" ? "Submitting..." : "Subscribe"}
            </button>
          </div>

          <label className="flex items-start justify-center gap-2 text-left text-xs text-[#77716A] cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 accent-[#222222]"
            />
            <span>
              I agree to receive home inspiration emails from Aesthetic Luxe Finds
              in accordance with the{" "}
              <Link href="/privacy-policy" className="underline text-[#222222]">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {status === "success" && (
            <div
              role="status"
              className="flex items-center justify-center gap-2 text-xs text-[#222222] bg-[#F8F6F2] border border-[#C8A96A] px-4 py-3"
            >
              <CheckCircle2 className="w-4 h-4 text-[#C8A96A] shrink-0" />
              <span>{message}</span>
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="flex items-start justify-center gap-2 text-left text-xs text-[#77716A] bg-[#F8F6F2] border border-[#E9E1D5] px-4 py-3"
            >
              <AlertCircle className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" />
              <span>{message}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

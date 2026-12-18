"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";

const CONSENT_KEY = "alf_cookie_consent_v1";

type ConsentState = "accepted" | "essential-only" | null;

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === CONSENT_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): ConsentState {
  try {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === "accepted" || saved === "essential-only") {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return null;
}

const emptySubscribe = () => () => {};

export function CookieConsent({
  gaMeasurementId,
}: {
  gaMeasurementId: string | null;
}) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const consent = useSyncExternalStore<ConsentState>(
    subscribe,
    getSnapshot,
    () => null
  );

  const choose = (choice: "accepted" | "essential-only") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
      listeners.forEach((cb) => cb());
    } catch {
      // Ignore storage errors
    }
  };

  const validGaId =
    gaMeasurementId && /^G-[A-Z0-9]+$/i.test(gaMeasurementId)
      ? gaMeasurementId
      : null;

  return (
    <>
      {validGaId && consent === "accepted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(validGaId)}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', ${JSON.stringify(validGaId)}, { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {hydrated && consent === null && (
        <aside
          aria-label="Privacy and storage preferences"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 bg-[#FFFFFF] border border-[#E9E1D5] shadow-lg p-5 text-xs text-[#222222]"
        >
          <p className="font-semibold uppercase tracking-[0.14em] text-[#222222] mb-1.5">
            Privacy &amp; Browser Storage
          </p>
          <p className="text-[#77716A] leading-relaxed mb-4">
            We use browser local storage to remember your Favorites and Recently
            Viewed items.{" "}
            {gaMeasurementId
              ? "With your consent, we also use Google Analytics to measure content performance."
              : "Third-party analytics tracking is currently inactive."}{" "}
            See our{" "}
            <Link href="/privacy-policy" className="underline text-[#222222]">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => choose("essential-only")}
              className="flex-1 px-3 py-2 border border-[#E9E1D5] text-[#222222] hover:border-[#222222] transition-colors"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="flex-1 px-3 py-2 bg-[#222222] text-[#FFFFFF] hover:bg-[#C8A96A] transition-colors"
            >
              Accept
            </button>
          </div>
        </aside>
      )}
    </>
  );
}

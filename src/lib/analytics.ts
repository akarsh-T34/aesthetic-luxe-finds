"use client";

import type { AnalyticsEventName, AnalyticsEventPayload } from "@/types/content";

const LOCAL_ANALYTICS_KEY = "alf_analytics_events";
const DEDUPE_STORAGE_KEY = "alf_click_dedupe_v1";
const MAX_LOCAL_EVENTS = 100;
const CLICK_DEDUPE_WINDOW_MS = 5000;

const recentEventCache = new Map<string, number>();

function getDeviceCategory(): "desktop" | "tablet" | "mobile" {
  if (typeof window === "undefined") return "desktop";
  const w = window.innerWidth;
  if (w < 768) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

function createEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function isDuplicateEvent(
  event: AnalyticsEventName,
  productId: string | undefined,
  pageUrl: string
): boolean {
  // Deduplicate rapid repeated affiliate clicks and view bursts within 5 seconds
  const dedupeKey = `${event}:${productId ?? ""}:${pageUrl}`;
  const now = Date.now();

  const lastInMemory = recentEventCache.get(dedupeKey);
  if (lastInMemory && now - lastInMemory < CLICK_DEDUPE_WINDOW_MS) {
    return true;
  }
  recentEventCache.set(dedupeKey, now);

  if (event === "affiliate_click") {
    try {
      const raw = window.sessionStorage.getItem(DEDUPE_STORAGE_KEY);
      const map: Record<string, number> = raw ? JSON.parse(raw) : {};
      const lastRecorded = map[dedupeKey];
      if (lastRecorded && now - lastRecorded < CLICK_DEDUPE_WINDOW_MS) {
        return true;
      }
      map[dedupeKey] = now;
      // Prune stale keys
      for (const [k, ts] of Object.entries(map)) {
        if (now - ts > CLICK_DEDUPE_WINDOW_MS * 4) delete map[k];
      }
      window.sessionStorage.setItem(DEDUPE_STORAGE_KEY, JSON.stringify(map));
    } catch {
      // Ignore sessionStorage restrictions
    }
  }

  return false;
}

export function trackEvent(
  event: AnalyticsEventName,
  details?: Omit<
    AnalyticsEventPayload,
    "event" | "eventId" | "pageUrl" | "timestamp" | "deviceCategory"
  >
): void {
  if (typeof window === "undefined") return;

  const pageUrl = window.location.pathname + window.location.search;
  if (isDuplicateEvent(event, details?.productId, pageUrl)) {
    return;
  }

  const payload: AnalyticsEventPayload = {
    eventId: createEventId(),
    event,
    productId: details?.productId,
    collectionSource: details?.collectionSource,
    articleSource: details?.articleSource,
    pageUrl,
    timestamp: new Date().toISOString(),
    referralSource: details?.referralSource || document.referrer || undefined,
    deviceCategory: getDeviceCategory(),
    metadata: details?.metadata,
  };

  // Client-side GA4 telemetry (0 serverless invocations)
  const win = window as Window & {
    gtag?: (
      command: string,
      eventName: string,
      params?: Record<string, string | undefined>
    ) => void;
  };
  if (typeof win.gtag === "function") {
    win.gtag("event", event, {
      event_id: payload.eventId,
      product_id: payload.productId,
      collection_source: payload.collectionSource,
      article_source: payload.articleSource,
      page_location: window.location.href,
      device_category: payload.deviceCategory,
    });
  }

  // Persist non-PII diagnostic event locally for session inspection
  try {
    const raw = window.localStorage.getItem(LOCAL_ANALYTICS_KEY);
    const existing: AnalyticsEventPayload[] = raw ? JSON.parse(raw) : [];
    const updated = [payload, ...existing].slice(0, MAX_LOCAL_EVENTS);
    window.localStorage.setItem(LOCAL_ANALYTICS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }

  // Avoid unnecessary serverless function invocations on high-traffic views:
  // only dispatch server telemetry for affiliate clicks when explicitly enabled.
  const serverTelemetryEnabled =
    process.env.NEXT_PUBLIC_ENABLE_SERVER_ANALYTICS === "true";
  if (!serverTelemetryEnabled || event !== "affiliate_click") {
    return;
  }

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(payload)], {
        type: "application/json",
      });
      navigator.sendBeacon("/api/analytics", blob);
    } else {
      void fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      });
    }
  } catch {
    // Non-blocking telemetry
  }
}

export function getLocalAnalyticsEvents(): AnalyticsEventPayload[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_ANALYTICS_KEY);
    return raw ? (JSON.parse(raw) as AnalyticsEventPayload[]) : [];
  } catch {
    return [];
  }
}

"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Check, Copy, ShieldAlert } from "lucide-react";
import { getLocalAnalyticsEvents } from "@/lib/analytics";
import type { AnalyticsEventPayload, Product } from "@/types/content";
import { CATEGORIES } from "@/data/categories";

const emptySubscribe = () => () => {};
const EMPTY_EVENTS: AnalyticsEventPayload[] = [];

export function AdminDashboardClient({
  products,
}: {
  products: Product[];
}) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const events = hydrated ? getLocalAnalyticsEvents() : EMPTY_EVENTS;
  const [draftName, setDraftName] = useState("");
  const [draftCategory, setDraftCategory] = useState(CATEGORIES[0].slug);
  const [draftPrice, setDraftPrice] = useState("");
  const [draftUrl, setDraftUrl] = useState("");
  const [draftDesc, setDraftDesc] = useState("");
  const [copiedJson, setCopiedJson] = useState(false);

  const affiliateClicks = events.filter((e) => e.event === "affiliate_click");
  const productViews = events.filter((e) => e.event === "product_view");

  const slug = draftName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const selectedCat =
    CATEGORIES.find((c) => c.slug === draftCategory) ?? CATEGORIES[0];

  const generatedProductRecord = {
    id: `prod-${products.length + 1}`,
    name: draftName || "New Curated Find",
    slug: slug || "new-curated-find",
    shortDescription:
      draftDesc || "Concise benefit-oriented description for product cards.",
    fullDescription:
      draftDesc ||
      "Detailed editorial description explaining materials and styling.",
    mainImage: selectedCat.image,
    additionalImages: [selectedCat.image],
    imageAlt: `${draftName || "Home decor product"} editorial lifestyle view`,
    imageNote: "Editorial lifestyle photography used for aesthetic inspiration.",
    categorySlug: selectedCat.slug,
    categoryName: selectedCat.name,
    subcategory: "Curated Accents",
    room: selectedCat.name,
    style: "Modern Minimalist",
    verifiedPrice: draftPrice ? Number(draftPrice) : null,
    currency: "USD",
    amazonAffiliateUrl: draftUrl.trim() || null,
    asin: null,
    features: ["Add verified material or dimension feature"],
    pros: ["Add honest styling strength"],
    cons: ["Add practical consideration"],
    bestFor: [selectedCat.name],
    editorialLabel: "Editor's Pick",
    featured: false,
    trending: false,
    editorsPick: false,
    status: draftUrl.trim() ? "published" : "demo",
    lastUpdated: "2026-12-18",
    lastVerifiedDate: draftPrice ? "2026-12-18" : null,
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(
        JSON.stringify(generatedProductRecord, null, 2)
      );
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-10">
      {/* Local Session Telemetry */}
      <section className="bg-[#FFFFFF] border border-[#E9E1D5] p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F4F4F4] pb-4">
          <div>
            <h2 className="font-editorial text-2xl text-[#222222]">
              Browser Telemetry Preview
            </h2>
            <p className="text-xs text-[#77716A]">
              Shows events recorded in this browser session only. Global
              multi-visitor reporting requires Google Analytics 4 or a database
              webhook.
            </p>
          </div>
          <span className="text-xs uppercase tracking-[0.14em] text-[#C8A96A]">
            {events.length} Session Events
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#F8F6F2] border border-[#E9E1D5] p-4">
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#77716A]">
              Session Product Views
            </p>
            <p className="font-editorial text-2xl text-[#222222] mt-1">
              {productViews.length}
            </p>
          </div>
          <div className="bg-[#F8F6F2] border border-[#E9E1D5] p-4">
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#77716A]">
              Session Affiliate Clicks
            </p>
            <p className="font-editorial text-2xl text-[#222222] mt-1">
              {affiliateClicks.length}
            </p>
          </div>
          <div className="bg-[#F8F6F2] border border-[#E9E1D5] p-4">
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#77716A]">
              Verified Commissions
            </p>
            <p className="text-xs text-[#77716A] mt-2">
              View directly inside Amazon Associates Central. Outbound clicks do
              not confirm purchases.
            </p>
          </div>
        </div>
      </section>

      {/* Safe Read-Only Product JSON Builder */}
      <section className="bg-[#FFFFFF] border border-[#E9E1D5] p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3 bg-[#F8F6F2] border border-[#E9E1D5] p-4 text-xs text-[#77716A]">
          <ShieldAlert className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-[#222222]">
              Database &amp; Auth Not Connected:
            </strong>{" "}
            Because Supabase / backend authentication credentials are not set in
            environment variables, live server writes are intentionally disabled.
            Use this helper to format a compliant Product JSON entry to paste
            into <code className="bg-[#FFFFFF] px-1">src/data/products.ts</code>{" "}
            or import into your CMS table once connected.
          </p>
        </div>

        <h2 className="font-editorial text-2xl text-[#222222]">
          Product Record JSON Builder
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="draft-name"
                className="block text-xs uppercase tracking-[0.14em] text-[#77716A] mb-1"
              >
                Product Name
              </label>
              <input
                id="draft-name"
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="e.g. Sculptural Travertine Bookends"
                className="w-full bg-[#F8F6F2] border border-[#E9E1D5] px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="draft-cat"
                  className="block text-xs uppercase tracking-[0.14em] text-[#77716A] mb-1"
                >
                  Category
                </label>
                <select
                  id="draft-cat"
                  value={draftCategory}
                  onChange={(e) => setDraftCategory(e.target.value)}
                  className="w-full bg-[#F8F6F2] border border-[#E9E1D5] px-3 py-2 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="draft-price"
                  className="block text-xs uppercase tracking-[0.14em] text-[#77716A] mb-1"
                >
                  Verified Price (USD)
                </label>
                <input
                  id="draft-price"
                  type="number"
                  step="0.01"
                  value={draftPrice}
                  onChange={(e) => setDraftPrice(e.target.value)}
                  placeholder="Optional"
                  className="w-full bg-[#F8F6F2] border border-[#E9E1D5] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="draft-url"
                className="block text-xs uppercase tracking-[0.14em] text-[#77716A] mb-1"
              >
                Amazon Special Link (https://amzn.to/...)
              </label>
              <input
                id="draft-url"
                type="url"
                value={draftUrl}
                onChange={(e) => setDraftUrl(e.target.value)}
                placeholder="Leave empty until Amazon Associate link is generated"
                className="w-full bg-[#F8F6F2] border border-[#E9E1D5] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="draft-desc"
                className="block text-xs uppercase tracking-[0.14em] text-[#77716A] mb-1"
              >
                Short Description
              </label>
              <textarea
                id="draft-desc"
                rows={3}
                value={draftDesc}
                onChange={(e) => setDraftDesc(e.target.value)}
                placeholder="Describe materials, room placement, and aesthetic benefit..."
                className="w-full bg-[#F8F6F2] border border-[#E9E1D5] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.14em] text-[#77716A]">
                Generated TypeScript / JSON Record
              </span>
              <button
                type="button"
                onClick={copyDraft}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E9E1D5] bg-[#F8F6F2] text-xs hover:border-[#C8A96A]"
              >
                {copiedJson ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C8A96A]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy JSON</span>
                  </>
                )}
              </button>
            </div>
            <pre className="bg-[#222222] text-[#F8F6F2] p-4 text-xs overflow-x-auto max-h-80 leading-relaxed">
              {JSON.stringify(generatedProductRecord, null, 2)}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}

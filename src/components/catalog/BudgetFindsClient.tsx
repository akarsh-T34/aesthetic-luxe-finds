"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Info } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { BUDGET_TIERS, matchesBudgetTier } from "@/lib/config";
import { ProductCard } from "@/components/product/ProductCard";
import type { BudgetTierSlug } from "@/types/content";

export function BudgetFindsClient() {
  const searchParams = useSearchParams();
  const paramTier = searchParams.get("tier") as BudgetTierSlug | null;

  const [activeTier, setActiveTier] = useState<BudgetTierSlug>(
    paramTier && BUDGET_TIERS.some((t) => t.slug === paramTier)
      ? paramTier
      : "under-50"
  );

  const verifiedProductsInTier = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.verifiedPrice !== null && matchesBudgetTier(p.verifiedPrice, activeTier)
      ),
    [activeTier]
  );

  const activeTierMeta = BUDGET_TIERS.find((t) => t.slug === activeTier)!;

  return (
    <div className="space-y-10">
      {/* Tier Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {BUDGET_TIERS.map((tier) => {
          const count = PRODUCTS.filter(
            (p) =>
              p.verifiedPrice !== null && matchesBudgetTier(p.verifiedPrice, tier.slug)
          ).length;
          const isSelected = activeTier === tier.slug;
          return (
            <button
              key={tier.slug}
              type="button"
              onClick={() => setActiveTier(tier.slug)}
              className={`text-left p-5 border transition-colors ${
                isSelected
                  ? "bg-[#222222] text-[#FFFFFF] border-[#222222]"
                  : "bg-[#FFFFFF] text-[#222222] border-[#E9E1D5] hover:border-[#C8A96A]"
              }`}
            >
              <p
                className={`text-[11px] uppercase tracking-[0.16em] mb-1 ${
                  isSelected ? "text-[#C8A96A]" : "text-[#77716A]"
                }`}
              >
                {count} Verified
              </p>
              <p className="font-editorial text-xl">{tier.label}</p>
            </button>
          );
        })}
      </div>

      {/* Selected Tier Content */}
      <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-6 sm:p-8 space-y-6">
        <div className="border-b border-[#F4F4F4] pb-5">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#222222] mb-2">
            {activeTierMeta.label}
          </h2>
          <p className="text-sm text-[#77716A]">{activeTierMeta.description}</p>
        </div>

        {verifiedProductsInTier.length === 0 ? (
          <div className="bg-[#F8F6F2] border border-[#E9E1D5] p-8 space-y-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#C8A96A] shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h3 className="font-sans font-semibold text-sm text-[#222222]">
                  No products with verified pricing in &ldquo;{activeTierMeta.label}&rdquo; yet
                </h3>
                <p className="text-sm text-[#77716A] leading-relaxed max-w-2xl">
                  All 30 initial catalog items are demonstration finds with{" "}
                  <code className="text-xs bg-[#FFFFFF] px-1.5 py-0.5 border border-[#E9E1D5]">
                    verifiedPrice: null
                  </code>{" "}
                  so we never display fabricated prices. Once real Amazon
                  Product Advertising API data or verified prices are entered,
                  items automatically sort into Under $25, Under $50, Under
                  $100, and Luxury Looks.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/the-finds"
                    className="inline-block px-5 py-2.5 bg-[#222222] text-[#FFFFFF] text-xs uppercase tracking-[0.15em] hover:bg-[#C8A96A] transition-colors"
                  >
                    Browse All Demonstration Finds
                  </Link>
                  <Link
                    href="/collections/affordable-luxury-under-50"
                    className="inline-block px-5 py-2.5 border border-[#E9E1D5] bg-[#FFFFFF] text-[#222222] text-xs uppercase tracking-[0.15em] hover:border-[#C8A96A] transition-colors"
                  >
                    View Curated Small-Accent Collection
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {verifiedProductsInTier.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

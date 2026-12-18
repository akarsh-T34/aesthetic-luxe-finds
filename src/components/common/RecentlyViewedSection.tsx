"use client";

import React from "react";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";
import { getProductsBySlugs } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export function RecentlyViewedSection({
  excludeSlug,
  limit = 4,
}: {
  excludeSlug?: string;
  limit?: number;
}) {
  const { recentlyViewed, hydrated, clearRecentlyViewed } = useUserLibrary();

  if (!hydrated) return null;

  const filteredSlugs = recentlyViewed
    .filter((s) => s !== excludeSlug)
    .slice(0, limit);

  if (filteredSlugs.length === 0) return null;

  const products = getProductsBySlugs(filteredSlugs);
  if (products.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#E9E1D5]">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A96A] mb-2">
            Your Browsing History
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#222222]">
            Recently Viewed Finds
          </h2>
        </div>
        <button
          type="button"
          onClick={clearRecentlyViewed}
          className="text-xs uppercase tracking-[0.14em] text-[#77716A] hover:text-[#222222] underline underline-offset-4"
        >
          Clear History
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

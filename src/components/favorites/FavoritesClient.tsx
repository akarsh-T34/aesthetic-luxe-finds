"use client";

import React from "react";
import Link from "next/link";
import { Heart, Trash2, ArrowRight } from "lucide-react";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";
import { getProductsBySlugs } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { RecentlyViewedSection } from "@/components/common/RecentlyViewedSection";

export function FavoritesClient() {
  const { favorites, hydrated, removeFavorite } = useUserLibrary();

  if (!hydrated) {
    return (
      <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-10 text-sm text-[#77716A]">
        Loading your saved finds...
      </div>
    );
  }

  const savedProducts = getProductsBySlugs(favorites);

  return (
    <div className="space-y-14">
      {savedProducts.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-12 text-center space-y-5">
          <div className="w-12 h-12 rounded-full bg-[#F8F6F2] border border-[#E9E1D5] mx-auto flex items-center justify-center">
            <Heart className="w-5 h-5 text-[#C8A96A]" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="font-editorial text-2xl text-[#222222]">
              No saved favorites yet
            </h2>
            <p className="text-sm text-[#77716A] leading-relaxed">
              Tap the heart icon on any product card or detail page to build a
              personal shortlist right in your browser—no account needed.
            </p>
          </div>
          <Link
            href="/the-finds"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#222222] text-[#FFFFFF] text-xs uppercase tracking-[0.15em] hover:bg-[#C8A96A] transition-colors"
          >
            <span>Explore The Finds</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <p className="text-sm text-[#77716A]">
            You have{" "}
            <strong className="text-[#222222]">{savedProducts.length}</strong>{" "}
            saved {savedProducts.length === 1 ? "item" : "items"} stored locally
            in this browser.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {savedProducts.map((product) => (
              <div key={product.id} className="flex flex-col gap-2">
                <ProductCard product={product} />
                <button
                  type="button"
                  onClick={() => removeFavorite(product.slug)}
                  className="inline-flex items-center justify-center gap-1.5 py-2 border border-[#E9E1D5] bg-[#FFFFFF] text-xs text-[#77716A] hover:text-[#222222] hover:border-[#222222] transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove from Favorites</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <RecentlyViewedSection />
    </div>
  );
}

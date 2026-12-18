"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import type { Product } from "@/types/content";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";

export function ProductCard({
  product,
  showCategoryBadge = true,
}: {
  product: Product;
  showCategoryBadge?: boolean;
}) {
  const { isFavorite, toggleFavorite, hydrated } = useUserLibrary();
  const saved = hydrated && isFavorite(product.slug);

  return (
    <article className="group bg-[#FFFFFF] border border-[#E9E1D5] flex flex-col transition-colors hover:border-[#C8A96A]">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4F4F4]">
        <Link
          href={`/products/${product.slug}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.mainImage}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5 pointer-events-none">
          {product.editorialLabel && (
            <span className="bg-[#FFFFFF]/92 backdrop-blur-xs text-[#222222] text-[10px] uppercase tracking-[0.14em] font-medium px-2.5 py-1 border border-[#E9E1D5]">
              {product.editorialLabel}
            </span>
          )}
          {product.status === "demo" && (
            <span className="bg-[#F8F6F2]/95 text-[#77716A] text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 border border-[#E9E1D5]">
              Sample Find
            </span>
          )}
        </div>

        {/* Save to Favorites button */}
        <button
          type="button"
          onClick={() => toggleFavorite(product.slug, product.id)}
          aria-label={
            saved
              ? `Remove ${product.name} from favorites`
              : `Save ${product.name} to favorites`
          }
          aria-pressed={saved}
          className={`absolute top-3 right-3 p-2 rounded-full border transition-colors ${
            saved
              ? "bg-[#222222] border-[#222222] text-[#FFFFFF]"
              : "bg-[#FFFFFF]/90 border-[#E9E1D5] text-[#222222] hover:border-[#C8A96A] hover:text-[#C8A96A]"
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          {showCategoryBadge && (
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#77716A]">
              {product.categoryName} · {product.room}
            </p>
          )}
          <h3 className="font-sans font-semibold text-base text-[#222222] leading-snug">
            <Link
              href={`/products/${product.slug}`}
              className="hover:text-[#C8A96A] transition-colors"
            >
              {product.name}
            </Link>
          </h3>
          <p className="text-sm text-[#77716A] leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-[#F4F4F4] flex items-center justify-between gap-3">
          <div>
            {product.verifiedPrice !== null ? (
              <p className="text-sm font-semibold text-[#222222]">
                ${product.verifiedPrice.toFixed(2)}
              </p>
            ) : (
              <p className="text-xs text-[#77716A]">
                Check current price on Amazon
              </p>
            )}
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="text-xs uppercase tracking-[0.14em] font-medium text-[#222222] border-b border-[#222222] pb-0.5 hover:text-[#C8A96A] hover:border-[#C8A96A] transition-colors whitespace-nowrap"
          >
            View Product
          </Link>
        </div>
      </div>
    </article>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Check, Minus, Sparkles } from "lucide-react";
import type { Product } from "@/types/content";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";
import { trackEvent } from "@/lib/analytics";
import { AffiliateButton } from "@/components/product/AffiliateButton";
import { PinterestShareButton } from "@/components/product/PinterestShareButton";

export function ProductDetailClient({ product }: { product: Product }) {
  const gallery = Array.from(
    new Set([product.mainImage, ...product.additionalImages])
  );
  const [selectedImage, setSelectedImage] = useState(gallery[0]);
  const { isFavorite, toggleFavorite, recordView, hydrated } = useUserLibrary();
  const saved = hydrated && isFavorite(product.slug);

  useEffect(() => {
    recordView(product.slug);
    trackEvent("product_view", { productId: product.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.slug, product.id]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
      {/* Left: Image Gallery */}
      <div className="lg:col-span-6 space-y-4">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#FFFFFF] border border-[#E9E1D5]">
          <Image
            src={selectedImage}
            alt={product.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute top-4 left-4 flex flex-col gap-1.5">
            {product.editorialLabel && (
              <span className="bg-[#FFFFFF]/95 text-[#222222] text-[11px] uppercase tracking-[0.15em] font-medium px-3 py-1 border border-[#E9E1D5]">
                {product.editorialLabel}
              </span>
            )}
            {product.status === "demo" && (
              <span className="bg-[#F8F6F2]/95 text-[#77716A] text-[11px] uppercase tracking-[0.14em] px-3 py-1 border border-[#E9E1D5]">
                Demonstration Find
              </span>
            )}
          </div>
        </div>

        {gallery.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {gallery.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setSelectedImage(img)}
                aria-label={`View gallery image ${idx + 1} for ${product.name}`}
                className={`relative aspect-square overflow-hidden border transition-colors ${
                  selectedImage === img
                    ? "border-[#C8A96A]"
                    : "border-[#E9E1D5] hover:border-[#222222]"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.imageAlt} — thumbnail ${idx + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}

        <p className="text-xs text-[#77716A] leading-relaxed bg-[#FFFFFF] border border-[#E9E1D5] p-3">
          {product.imageNote}
        </p>
      </div>

      {/* Right: Editorial Details & Affiliate Actions */}
      <div className="lg:col-span-6 space-y-7">
        <div className="space-y-3 pb-6 border-b border-[#E9E1D5]">
          <div className="flex items-center flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-[#77716A]">
            <Link
              href={`/shop/${product.categorySlug}`}
              className="text-[#C8A96A] hover:underline"
            >
              {product.categoryName}
            </Link>
            <span aria-hidden="true">·</span>
            <span>{product.subcategory}</span>
            <span aria-hidden="true">·</span>
            <span>{product.style}</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl text-[#222222] leading-tight">
            {product.name}
          </h1>

          <p className="text-base text-[#77716A] leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Verified Price & Date */}
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#77716A] mb-1">
              Pricing Status
            </p>
            {product.verifiedPrice !== null ? (
              <p className="text-2xl font-semibold text-[#222222]">
                ${product.verifiedPrice.toFixed(2)}{" "}
                <span className="text-xs font-normal text-[#77716A]">
                  {product.currency}
                </span>
              </p>
            ) : (
              <p className="text-base font-medium text-[#222222]">
                Check current price on Amazon
              </p>
            )}
          </div>
          <div className="sm:text-right">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#77716A] mb-1">
              Last Verified
            </p>
            <p className="text-xs text-[#222222]">
              {product.lastVerifiedDate ?? "Pending live affiliate verification"}
            </p>
          </div>
        </div>

        {/* Primary Affiliate Action & Favorite / Pin Controls */}
        <div className="space-y-4">
          <AffiliateButton product={product} />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => toggleFavorite(product.slug, product.id)}
              aria-pressed={saved}
              className={`inline-flex items-center gap-2 px-4 py-2 border text-xs uppercase tracking-[0.14em] font-medium transition-colors ${
                saved
                  ? "bg-[#222222] border-[#222222] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] border-[#E9E1D5] text-[#222222] hover:border-[#C8A96A]"
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${saved ? "fill-current" : ""}`} />
              <span>{saved ? "Saved to Favorites" : "Save to Favorites"}</span>
            </button>

            <PinterestShareButton
              path={`/products/${product.slug}`}
              mediaPath={product.mainImage}
              description={`${product.name} — ${product.shortDescription}`}
              label="Pin to Pinterest"
            />
          </div>
        </div>

        {/* Why Consider It */}
        <div className="space-y-3 pt-4 border-t border-[#E9E1D5]">
          <h2 className="font-editorial text-2xl text-[#222222]">
            Why It Works
          </h2>
          <p className="text-sm sm:text-base text-[#222222]/90 leading-relaxed">
            {product.fullDescription}
          </p>
        </div>

        {/* Best For & Style */}
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-5 grid sm:grid-cols-2 gap-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#C8A96A] mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Best For
            </p>
            <ul className="space-y-1.5 text-sm text-[#222222]">
              {product.bestFor.map((use) => (
                <li key={use} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A]" />
                  <span>{use}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#77716A] mb-2">
              Design Profile
            </p>
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-[#77716A]">Primary Room:</dt>
                <dd className="text-[#222222] font-medium">{product.room}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#77716A]">Style:</dt>
                <dd className="text-[#222222] font-medium">{product.style}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#77716A]">Updated:</dt>
                <dd className="text-[#222222]">{product.lastUpdated}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-3">
          <h2 className="font-editorial text-xl text-[#222222]">
            Key Design Details
          </h2>
          <ul className="space-y-2 text-sm text-[#222222]">
            {product.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Honest Pros & Cons */}
        <div className="grid sm:grid-cols-2 gap-5 pt-2">
          <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-5 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#222222]">
              Highlights
            </h3>
            <ul className="space-y-2 text-sm text-[#222222]">
              {product.pros.map((pro) => (
                <li key={pro} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#C8A96A] shrink-0 mt-1" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-5 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#77716A]">
              Keep in Mind
            </h3>
            <ul className="space-y-2 text-sm text-[#77716A]">
              {product.cons.map((con) => (
                <li key={con} className="flex items-start gap-2">
                  <Minus className="w-3.5 h-3.5 text-[#77716A] shrink-0 mt-1" />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

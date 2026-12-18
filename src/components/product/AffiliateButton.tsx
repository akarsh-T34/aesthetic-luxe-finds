"use client";

import React from "react";
import { ExternalLink, Lock } from "lucide-react";
import type { Product } from "@/types/content";
import { trackEvent } from "@/lib/analytics";
import { AMAZON_ASSOCIATES_DISCLOSURE } from "@/lib/config";

export function AffiliateButton({
  product,
  collectionSource,
  articleSource,
  compact = false,
}: {
  product: Product;
  collectionSource?: string;
  articleSource?: string;
  compact?: boolean;
}) {
  const hasRealAffiliateUrl =
    product.status === "published" &&
    Boolean(product.amazonAffiliateUrl && product.amazonAffiliateUrl.startsWith("https://"));

  if (!hasRealAffiliateUrl || !product.amazonAffiliateUrl) {
    return (
      <div className="space-y-2">
        <button
          type="button"
          disabled
          aria-disabled="true"
          className={`w-full inline-flex items-center justify-center gap-2 border border-[#E9E1D5] bg-[#F4F4F4] text-[#77716A] cursor-not-allowed uppercase tracking-[0.14em] font-medium ${
            compact ? "px-4 py-2.5 text-[11px]" : "px-6 py-3.5 text-xs"
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Demonstration Item — Amazon Link Pending</span>
        </button>
        {!compact && (
          <p className="text-xs text-[#77716A] leading-relaxed">
            Sample catalog listing. Outbound shopping is disabled until a
            verified Amazon Special Link is configured by the site owner.{" "}
            {AMAZON_ASSOCIATES_DISCLOSURE}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <a
        href={product.amazonAffiliateUrl}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        onClick={() =>
          trackEvent("affiliate_click", {
            productId: product.id,
            collectionSource,
            articleSource,
            metadata: { slug: product.slug },
          })
        }
        className={`w-full inline-flex items-center justify-center gap-2 bg-[#222222] text-[#FFFFFF] hover:bg-[#C8A96A] transition-colors uppercase tracking-[0.15em] font-medium ${
          compact ? "px-4 py-2.5 text-[11px]" : "px-6 py-3.5 text-xs"
        }`}
      >
        <span>Shop on Amazon</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
      {!compact && (
        <p className="text-[11px] text-[#77716A] leading-relaxed">
          {AMAZON_ASSOCIATES_DISCLOSURE}
        </p>
      )}
    </div>
  );
}

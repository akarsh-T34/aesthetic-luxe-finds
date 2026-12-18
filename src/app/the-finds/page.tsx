import type { Metadata } from "next";
import { Suspense } from "react";
import { PRODUCTS } from "@/data/products";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { TheFindsClient } from "@/components/catalog/TheFindsClient";
import { AMAZON_ASSOCIATES_DISCLOSURE } from "@/lib/config";

export const metadata: Metadata = {
  title: "The Finds — Curated Everyday Luxury Home Decor | Aesthetic Luxe Finds",
  description:
    "Browse the complete curated catalog of home decor, lighting, kitchen upgrades, and organization finds.",
  alternates: { canonical: "/the-finds" },
};

export default function TheFindsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "The Finds" }]}
      />

      <div className="max-w-3xl space-y-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          Complete Curated Index
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#222222]">
          The Finds
        </h1>
        <p className="text-base text-[#77716A] leading-relaxed">
          Every home decor piece, lighting accent, and organization upgrade in
          our catalog—filterable by room, style, and editorial label.{" "}
          {AMAZON_ASSOCIATES_DISCLOSURE}
        </p>
      </div>

      <Suspense
        fallback={
          <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-8 text-sm text-[#77716A]">
            Loading catalog filters...
          </div>
        }
      >
        <TheFindsClient products={PRODUCTS} />
      </Suspense>
    </div>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { BudgetFindsClient } from "@/components/catalog/BudgetFindsClient";

export const metadata: Metadata = {
  title: "Budget Finds — Under $25, $50, $100 & Luxury Looks | Aesthetic Luxe Finds",
  description:
    "Explore home decor finds strictly grouped by verified pricing tiers: Under $25, Under $50, Under $100, and Luxury Looks.",
  alternates: { canonical: "/budget-finds" },
};

export default function BudgetFindsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Budget Finds" }]}
      />

      <div className="max-w-3xl space-y-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          Verified Price Tiers
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#222222]">
          Shop by Budget
        </h1>
        <p className="text-base text-[#77716A] leading-relaxed">
          To uphold accuracy and Amazon Associates compliance, products appear
          in budget tiers only when a live or manually verified price is
          present. Sample demonstration listings are never assigned invented
          prices.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-8 text-sm text-[#77716A]">
            Loading budget tiers...
          </div>
        }
      >
        <BudgetFindsClient />
      </Suspense>
    </div>
  );
}

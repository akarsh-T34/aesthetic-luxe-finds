import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { SearchResultsClient } from "@/components/search/SearchResultsClient";

export const metadata: Metadata = {
  title: "Search Finds, Collections & Guides | Aesthetic Luxe Finds",
  description:
    "Search across home decor finds, room categories, curated collections, and interior styling guides.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />

      <div className="max-w-2xl space-y-3">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          Site Search
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#222222]">
          Search Aesthetic Luxe Finds
        </h1>
      </div>

      <Suspense
        fallback={
          <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-8 text-sm text-[#77716A]">
            Loading search...
          </div>
        }
      >
        <SearchResultsClient />
      </Suspense>
    </div>
  );
}

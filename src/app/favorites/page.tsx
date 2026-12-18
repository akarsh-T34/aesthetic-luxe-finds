import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { FavoritesClient } from "@/components/favorites/FavoritesClient";

export const metadata: Metadata = {
  title: "Saved Favorites & Recently Viewed | Aesthetic Luxe Finds",
  description:
    "View your saved favorite home decor finds and recently browsed pieces stored privately in your browser.",
  robots: { index: false, follow: true },
};

export default function FavoritesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Favorites" }]}
      />

      <div className="max-w-2xl space-y-3">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          Personal Shortlist
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#222222]">
          Saved Favorites
        </h1>
        <p className="text-base text-[#77716A] leading-relaxed">
          Your saved finds and recently viewed history persist automatically in
          browser storage—no registration required.
        </p>
      </div>

      <FavoritesClient />
    </div>
  );
}

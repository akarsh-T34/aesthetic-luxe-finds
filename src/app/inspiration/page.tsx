import type { Metadata } from "next";
import { BLOG_ARTICLES } from "@/data/articles";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { InspirationListClient } from "@/components/blog/InspirationListClient";

export const metadata: Metadata = {
  title: "Inspiration & Ideas — Home Decor Journal | Aesthetic Luxe Finds",
  description:
    "Original home styling guides, lighting ideas, budget living room makeovers, and organization inspiration.",
  alternates: { canonical: "/inspiration" },
};

export default function InspirationIndexPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Inspiration & Ideas" },
        ]}
      />

      <div className="max-w-3xl space-y-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          The Editorial Journal
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#222222]">
          Inspiration &amp; Ideas
        </h1>
        <p className="text-base text-[#77716A] leading-relaxed">
          Practical room-by-room guides, material pairings, and curated finds
          designed to bring warmth and calm to everyday spaces.
        </p>
      </div>

      <InspirationListClient articles={BLOG_ARTICLES} />
    </div>
  );
}

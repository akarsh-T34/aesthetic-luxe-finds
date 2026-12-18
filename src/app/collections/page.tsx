import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";

export const metadata: Metadata = {
  title: "Curated Shopping Collections | Aesthetic Luxe Finds",
  description:
    "Explore themed affordable luxury shopping collections—from Luxury Living Room Under $300 to Spa-Like Bathroom Finds.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsIndexPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Collections" }]}
      />

      <div className="max-w-3xl space-y-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          Themed Style Edits
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#222222]">
          Curated Shopping Collections
        </h1>
        <p className="text-base text-[#77716A] leading-relaxed">
          Handpicked product edits organized around cohesive aesthetics, room
          goals, and Pinterest-ready palettes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {COLLECTIONS.map((col) => (
          <Link
            key={col.slug}
            href={`/collections/${col.slug}`}
            className="group bg-[#FFFFFF] border border-[#E9E1D5] overflow-hidden flex flex-col hover:border-[#C8A96A] transition-colors"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F4F4]">
              <Image
                src={col.heroImage}
                alt={col.heroImageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A96A] mb-2">
                  {col.productSlugs.length} Curated Items
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#222222] mb-2">
                  {col.title}
                </h2>
                <p className="text-sm text-[#77716A] leading-relaxed">
                  {col.subtitle}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#222222] group-hover:text-[#C8A96A]">
                Open Collection <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

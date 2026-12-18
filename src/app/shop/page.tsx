import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";

export const metadata: Metadata = {
  title: "Shop Curated Home Decor by Category | Aesthetic Luxe Finds",
  description:
    "Browse affordable luxury home decor across Living Room, Bedroom, Kitchen, Bathroom, Lighting, Home Office, Wall Decor, and Organization.",
};

export default function ShopPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="space-y-4">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A] mb-2">
            Curated Rooms &amp; Spaces
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#222222] mb-4">
            Shop by Category
          </h1>
          <p className="text-base text-[#77716A] leading-relaxed">
            Explore calm, timeless decor finds organized by room and category.
            Demonstration items clearly await verified Amazon Associate links.
          </p>
        </div>
      </div>

      <section aria-label="Category Directory">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((category) => {
            const count = PRODUCTS.filter(
              (p) => p.categorySlug === category.slug
            ).length;
            return (
              <Link
                key={category.slug}
                href={`/shop/${category.slug}`}
                className="group bg-[#FFFFFF] border border-[#E9E1D5] overflow-hidden flex flex-col hover:border-[#C8A96A] transition-colors"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F4F4]">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#C8A96A] mb-1">
                      {count} Curated Finds
                    </p>
                    <h2 className="font-editorial text-xl text-[#222222] mb-1.5">
                      {category.name}
                    </h2>
                    <p className="text-xs text-[#77716A] leading-relaxed line-clamp-2">
                      {category.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#222222] group-hover:text-[#C8A96A]">
                    Shop {category.name} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-label="Full Catalog" className="pt-8 border-t border-[#E9E1D5]">
        <div className="mb-8">
          <h2 className="font-editorial text-3xl text-[#222222] mb-2">
            Browse All Finds
          </h2>
          <p className="text-sm text-[#77716A]">
            Filter across all categories, rooms, and interior styles.
          </p>
        </div>
        <CatalogExplorer products={PRODUCTS} />
      </section>
    </div>
  );
}

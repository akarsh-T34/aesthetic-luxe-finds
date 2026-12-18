import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  getCachedCategories,
  getCachedCategory,
  getCachedProducts,
} from "@/lib/content-cache";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import { AMAZON_ASSOCIATES_DISCLOSURE } from "@/lib/config";

type PageProps = {
  params: Promise<{ category: string }>;
};

export async function generateStaticParams() {
  const categories = await getCachedCategories();
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = await getCachedCategory(slug);
  if (!category) {
    return { title: "Category Not Found | Aesthetic Luxe Finds" };
  }

  return {
    title: category.seoTitle,
    description: category.metaDescription,
    alternates: { canonical: `/shop/${category.slug}` },
    openGraph: {
      title: category.seoTitle,
      description: category.metaDescription,
      images: [{ url: category.image, alt: category.imageAlt }],
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: slug } = await params;
  const [category, allCategories, allProducts] = await Promise.all([
    getCachedCategory(slug),
    getCachedCategories(),
    getCachedProducts(),
  ]);
  if (!category) {
    notFound();
  }

  const categoryProducts = allProducts.filter((p) => p.categorySlug === slug);
  const siblingCategories = allCategories.filter((c) => c.slug !== slug).slice(
    0,
    4
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: category.name },
        ]}
      />

      {/* Category Editorial Banner */}
      <section className="bg-[#FFFFFF] border border-[#E9E1D5] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
            Curated Category · {categoryProducts.length} Finds
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#222222]">
            {category.name}
          </h1>
          <p className="text-base text-[#77716A] leading-relaxed max-w-xl">
            {category.description}
          </p>
          <p className="text-xs text-[#77716A] pt-2 border-t border-[#F4F4F4]">
            {AMAZON_ASSOCIATES_DISCLOSURE}
          </p>
        </div>
        <div className="lg:col-span-5 relative min-h-[260px] bg-[#F4F4F4]">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Filterable Products in this Category */}
      <CatalogExplorer
        products={categoryProducts}
        initialCategory={category.slug}
        hideCategoryFilter
      />

      {/* Explore Other Categories */}
      <section className="pt-10 border-t border-[#E9E1D5]">
        <h2 className="font-editorial text-2xl text-[#222222] mb-5">
          Explore Other Rooms &amp; Categories
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {siblingCategories.map((c) => (
            <Link
              key={c.slug}
              href={`/shop/${c.slug}`}
              className="bg-[#FFFFFF] border border-[#E9E1D5] p-4 hover:border-[#C8A96A] transition-colors"
            >
              <p className="font-editorial text-lg text-[#222222]">{c.name}</p>
              <p className="text-xs text-[#77716A] mt-1">Browse category</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

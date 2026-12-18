import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getCachedArticles,
  getCachedCollection,
  getCachedCollections,
} from "@/lib/content-cache";
import { getProductsBySlugs } from "@/data/products";
import { AMAZON_ASSOCIATES_DISCLOSURE } from "@/lib/config";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { AffiliateButton } from "@/components/product/AffiliateButton";
import { PinterestShareButton } from "@/components/product/PinterestShareButton";
import { CollectionTracker } from "@/components/collections/CollectionTracker";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const collections = await getCachedCollections();
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCachedCollection(slug);
  if (!collection) {
    return { title: "Collection Not Found | Aesthetic Luxe Finds" };
  }

  return {
    title: `${collection.title} | Aesthetic Luxe Finds`,
    description: collection.subtitle,
    alternates: { canonical: `/collections/${collection.slug}` },
    openGraph: {
      title: collection.title,
      description: collection.subtitle,
      images: [{ url: collection.pinterestImage, alt: collection.heroImageAlt }],
    },
  };
}

export default async function CollectionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [collection, allCollections, allArticles] = await Promise.all([
    getCachedCollection(slug),
    getCachedCollections(),
    getCachedArticles(),
  ]);
  if (!collection) {
    notFound();
  }

  const products = getProductsBySlugs(collection.productSlugs);
  const relatedCollections = allCollections.filter((c) =>
    collection.relatedCollectionSlugs.includes(c.slug)
  );
  const relatedArticles = allArticles.filter((a) =>
    collection.relatedArticleSlugs.includes(a.slug)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <CollectionTracker collectionSlug={collection.slug} />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Collections", href: "/collections" },
          { label: collection.title },
        ]}
      />

      {/* Editorial Hero */}
      <section className="bg-[#FFFFFF] border border-[#E9E1D5] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[420px] bg-[#F4F4F4]">
          <Image
            src={collection.heroImage}
            alt={collection.heroImageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
            Curated Collection · {products.length} Finds
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl text-[#222222] leading-tight">
            {collection.title}
          </h1>
          <p className="text-base text-[#77716A] leading-relaxed">
            {collection.introduction}
          </p>
          <div className="pt-2">
            <PinterestShareButton
              path={`/collections/${collection.slug}`}
              mediaPath={collection.pinterestImage}
              description={collection.pinterestHeadline}
              label="Pin This Collection"
            />
          </div>
          <p className="text-xs text-[#77716A] pt-3 border-t border-[#F4F4F4]">
            {AMAZON_ASSOCIATES_DISCLOSURE}
          </p>
        </div>
      </section>

      {/* Curated Product Grid */}
      <section className="space-y-8">
        <div>
          <h2 className="font-editorial text-3xl text-[#222222] mb-2">
            Curated Pieces in This Edit
          </h2>
          <p className="text-sm text-[#77716A]">
            Inspect each piece individually or review its shopping status below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="flex flex-col gap-3">
              <ProductCard product={product} />
              <AffiliateButton
                product={product}
                collectionSource={collection.slug}
                compact
              />
            </div>
          ))}
        </div>
      </section>

      {/* Related Collections & Articles */}
      {(relatedCollections.length > 0 || relatedArticles.length > 0) && (
        <section className="pt-12 border-t border-[#E9E1D5] grid grid-cols-1 lg:grid-cols-2 gap-10">
          {relatedCollections.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-editorial text-2xl text-[#222222]">
                Related Collections
              </h2>
              <div className="space-y-3">
                {relatedCollections.map((rc) => (
                  <Link
                    key={rc.slug}
                    href={`/collections/${rc.slug}`}
                    className="block bg-[#FFFFFF] border border-[#E9E1D5] p-5 hover:border-[#C8A96A] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="font-editorial text-xl text-[#222222]">
                          {rc.title}
                        </h3>
                        <p className="text-xs text-[#77716A] mt-1">
                          {rc.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#C8A96A] shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {relatedArticles.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-editorial text-2xl text-[#222222]">
                Related Styling Articles
              </h2>
              <div className="space-y-3">
                {relatedArticles.map((ra) => (
                  <Link
                    key={ra.slug}
                    href={`/inspiration/${ra.slug}`}
                    className="block bg-[#FFFFFF] border border-[#E9E1D5] p-5 hover:border-[#C8A96A] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#C8A96A] mb-1">
                          {ra.category}
                        </p>
                        <h3 className="font-editorial text-xl text-[#222222]">
                          {ra.title}
                        </h3>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#C8A96A] shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

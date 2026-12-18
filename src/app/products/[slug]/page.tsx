import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getCachedArticles,
  getCachedCollections,
  getCachedProduct,
  getCachedProducts,
} from "@/lib/content-cache";
import { getSiteUrl } from "@/lib/config";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { ProductCard } from "@/components/product/ProductCard";
import { RecentlyViewedSection } from "@/components/common/RecentlyViewedSection";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const products = await getCachedProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getCachedProduct(slug);
  if (!product) {
    return { title: "Product Not Found | Aesthetic Luxe Finds" };
  }

  return {
    title: `${product.name} | Aesthetic Luxe Finds`,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} — ${product.categoryName}`,
      description: product.shortDescription,
      images: [{ url: product.mainImage, alt: product.imageAlt }],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [product, allProducts, allCollections, allArticles] = await Promise.all([
    getCachedProduct(slug),
    getCachedProducts(),
    getCachedCollections(),
    getCachedArticles(),
  ]);
  if (!product) {
    notFound();
  }

  const relatedProducts = allProducts.filter(
    (p) =>
      p.slug !== product.slug &&
      (p.categorySlug === product.categorySlug || p.room === product.room)
  ).slice(0, 4);

  const relatedCollections = allCollections.filter((c) =>
    c.productSlugs.includes(product.slug)
  ).slice(0, 3);

  const relatedArticles = allArticles.filter((a) =>
    a.relatedProductSlugs.includes(product.slug)
  ).slice(0, 3);

  const siteUrl = getSiteUrl();
  // Emit Product JSON-LD only when actual published offer data qualifies
  const shouldEmitProductLd =
    product.status === "published" &&
    product.verifiedPrice !== null &&
    Boolean(product.amazonAffiliateUrl);

  const productLd = shouldEmitProductLd
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.shortDescription,
        category: product.categoryName,
        image: siteUrl ? `${siteUrl}${product.mainImage}` : product.mainImage,
        offers: {
          "@type": "Offer",
          price: product.verifiedPrice,
          priceCurrency: product.currency,
          url: product.amazonAffiliateUrl,
        },
      }
    : null;

  return (
    <div>
      {productLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: product.categoryName, href: `/shop/${product.categorySlug}` },
            { label: product.name },
          ]}
        />

        <ProductDetailClient product={product} />

        {/* Related Shopping Guides & Collections */}
        {(relatedCollections.length > 0 || relatedArticles.length > 0) && (
          <section className="pt-12 border-t border-[#E9E1D5] space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A96A] mb-1.5">
                Featured Inside
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#222222]">
                Related Shopping Guides
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedCollections.map((col) => (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  className="bg-[#FFFFFF] border border-[#E9E1D5] p-6 flex flex-col justify-between hover:border-[#C8A96A] transition-colors"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#C8A96A] mb-2">
                      Curated Collection
                    </p>
                    <h3 className="font-editorial text-xl text-[#222222] mb-2">
                      {col.title}
                    </h3>
                    <p className="text-sm text-[#77716A] line-clamp-2">
                      {col.subtitle}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-[#222222]">
                    Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
              {relatedArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/inspiration/${art.slug}`}
                  className="bg-[#FFFFFF] border border-[#E9E1D5] p-6 flex flex-col justify-between hover:border-[#C8A96A] transition-colors"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#77716A] mb-2">
                      Editorial Guide · {art.category}
                    </p>
                    <h3 className="font-editorial text-xl text-[#222222] mb-2">
                      {art.title}
                    </h3>
                    <p className="text-sm text-[#77716A] line-clamp-2">
                      {art.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-[#222222]">
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="pt-12 border-t border-[#E9E1D5] space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A96A] mb-1.5">
                  Complementary Pieces
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#222222]">
                  Related Finds
                </h2>
              </div>
              <Link
                href={`/shop/${product.categorySlug}`}
                className="text-xs uppercase tracking-[0.15em] text-[#222222] hover:text-[#C8A96A]"
              >
                More in {product.categoryName}
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>

      <RecentlyViewedSection excludeSlug={product.slug} />
    </div>
  );
}

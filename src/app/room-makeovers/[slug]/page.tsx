import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCachedMakeover, getCachedMakeovers } from "@/lib/content-cache";
import { getProductsBySlugs } from "@/data/products";
import { AMAZON_ASSOCIATES_DISCLOSURE } from "@/lib/config";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { AffiliateButton } from "@/components/product/AffiliateButton";
import { PinterestShareButton } from "@/components/product/PinterestShareButton";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const makeovers = await getCachedMakeovers();
  return makeovers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const makeover = await getCachedMakeover(slug);
  if (!makeover) {
    return { title: "Makeover Not Found | Aesthetic Luxe Finds" };
  }

  return {
    title: `${makeover.title} | Aesthetic Luxe Finds`,
    description: makeover.subtitle,
    alternates: { canonical: `/room-makeovers/${makeover.slug}` },
    openGraph: {
      title: makeover.title,
      description: makeover.subtitle,
      images: [{ url: makeover.heroImage, alt: makeover.heroImageAlt }],
    },
  };
}

export default async function RoomMakeoverDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const makeover = await getCachedMakeover(slug);
  if (!makeover) {
    notFound();
  }

  const products = getProductsBySlugs(makeover.productSlugs);
  const allVerified =
    products.length > 0 && products.every((p) => p.verifiedPrice !== null);
  const verifiedTotal = allVerified
    ? products.reduce((acc, p) => acc + (p.verifiedPrice ?? 0), 0)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Room Makeovers", href: "/room-makeovers" },
          { label: makeover.title },
        ]}
      />

      {/* Room Makeover Hero */}
      <section className="space-y-8">
        <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden border border-[#E9E1D5] bg-[#F4F4F4]">
          <Image
            src={makeover.heroImage}
            alt={makeover.heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#FFFFFF] border border-[#E9E1D5] p-8 sm:p-10">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
              {makeover.room} Makeover · {makeover.styleDescription}
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl text-[#222222]">
              {makeover.title}
            </h1>
            <p className="text-base text-[#222222]/90 leading-relaxed">
              {makeover.designConcept}
            </p>
            <div className="pt-2">
              <PinterestShareButton
                path={`/room-makeovers/${makeover.slug}`}
                mediaPath={makeover.heroImage}
                description={`${makeover.title} — ${makeover.subtitle}`}
                label="Pin This Room Makeover"
              />
            </div>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#E9E1D5] pt-6 lg:pt-0 lg:pl-8 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#77716A] mb-3">
                Curated Color Palette
              </p>
              <ul className="space-y-2.5">
                {makeover.colorPalette.map((swatch) => (
                  <li key={swatch.name} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2.5">
                      <span
                        className="w-5 h-5 rounded-full border border-[#E9E1D5]"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <span className="text-[#222222]">{swatch.name}</span>
                    </span>
                    <span className="text-xs font-mono text-[#77716A]">
                      {swatch.hex}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#F4F4F4]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#77716A] mb-1">
                Verified Total Budget
              </p>
              {verifiedTotal !== null ? (
                <p className="font-editorial text-2xl text-[#222222]">
                  ${verifiedTotal.toFixed(2)} USD
                </p>
              ) : (
                <p className="text-sm text-[#77716A] leading-relaxed">
                  Unavailable until live Amazon prices are verified for every
                  item in this list.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Complete Shopping List Table */}
      <section className="space-y-6">
        <div>
          <h2 className="font-editorial text-3xl text-[#222222] mb-2">
            Room Shopping List
          </h2>
          <p className="text-sm text-[#77716A]">
            {AMAZON_ASSOCIATES_DISCLOSURE}
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E9E1D5] divide-y divide-[#E9E1D5]">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
            >
              <div className="md:col-span-2 relative aspect-square w-24 md:w-full max-w-[110px] overflow-hidden border border-[#E9E1D5] bg-[#F4F4F4]">
                <Image
                  src={product.mainImage}
                  alt={product.imageAlt}
                  fill
                  sizes="110px"
                  className="object-cover"
                />
              </div>

              <div className="md:col-span-5 space-y-1.5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#C8A96A]">
                  Item {index + 1} · {product.subcategory}
                </p>
                <h3 className="font-sans font-semibold text-base text-[#222222]">
                  <Link
                    href={`/products/${product.slug}`}
                    className="hover:text-[#C8A96A] transition-colors"
                  >
                    {product.name}
                  </Link>
                </h3>
                <p className="text-xs text-[#77716A] leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>

              <div className="md:col-span-2 text-sm">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#77716A] mb-0.5">
                  Price
                </p>
                {product.verifiedPrice !== null ? (
                  <p className="font-semibold text-[#222222]">
                    ${product.verifiedPrice.toFixed(2)}
                  </p>
                ) : (
                  <p className="text-xs text-[#77716A]">Check price on Amazon</p>
                )}
              </div>

              <div className="md:col-span-3 flex flex-col gap-2">
                <AffiliateButton
                  product={product}
                  collectionSource={`makeover:${makeover.slug}`}
                  compact
                />
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center justify-center gap-1 text-xs uppercase tracking-[0.14em] text-[#222222] hover:text-[#C8A96A] py-1"
                >
                  Inspect Product <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Product Cards */}
      <section className="space-y-6 pt-4">
        <h2 className="font-editorial text-2xl sm:text-3xl text-[#222222]">
          Explore the Pieces Up Close
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

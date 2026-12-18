import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  getCachedArticles,
  getCachedCategories,
  getCachedMakeovers,
  getCachedProducts,
} from "@/lib/content-cache";
import { BUDGET_TIERS, AMAZON_ASSOCIATES_DISCLOSURE } from "@/lib/config";
import { ProductCard } from "@/components/product/ProductCard";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { RecentlyViewedSection } from "@/components/common/RecentlyViewedSection";

export default async function HomePage() {
  const [categories, products, makeovers, articles] = await Promise.all([
    getCachedCategories(),
    getCachedProducts(),
    getCachedMakeovers(),
    getCachedArticles(),
  ]);

  const trendingProducts = products.filter((p) => p.trending).slice(0, 4);
  const editorsPicks = products.filter((p) => p.editorsPick).slice(0, 4);
  const latestArticles = articles.slice(0, 3);

  return (
    <div>
      {/* C. Hero Section */}
      <section className="relative min-h-[78vh] sm:min-h-[82vh] flex items-end sm:items-center overflow-hidden bg-[#E9E1D5]">
        <Image
          src="/images/hero-living-room.jpg"
          alt="Sunlit neutral luxury living room featuring an ivory linen sofa, travertine coffee table, and ceramic accents"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Subtle scrim for crisp editorial typography contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#222222]/75 via-[#222222]/40 to-transparent"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl text-[#FFFFFF] space-y-6">
            <p className="text-xs uppercase tracking-[0.26em] text-[#E9E1D5]">
              Aesthetic Luxe Finds · Curated Interior Guide
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight">
              Make Your Home Feel Like Luxury.
            </h1>
            <p className="text-base sm:text-lg text-[#F8F6F2]/90 leading-relaxed max-w-xl">
              Discover beautiful home decor, practical upgrades and carefully
              selected finds that make everyday spaces feel luxurious.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#FFFFFF] text-[#222222] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#C8A96A] hover:text-[#FFFFFF] transition-colors"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/the-finds"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#FFFFFF]/70 text-[#FFFFFF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#FFFFFF]/15 transition-colors"
              >
                <span>Discover the Latest Finds</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Affiliate transparency bar */}
      <div className="bg-[#FFFFFF] border-b border-[#E9E1D5] py-3 px-4">
        <p className="max-w-7xl mx-auto text-center text-xs text-[#77716A]">
          {AMAZON_ASSOCIATES_DISCLOSURE} Sample demonstration finds are clearly
          marked until live Amazon Special Links are configured.
        </p>
      </div>

      {/* D. Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A] mb-2">
              Browse by Space
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#222222]">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#222222] hover:text-[#C8A96A] transition-colors"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/shop/${category.slug}`}
              className="group relative aspect-[4/5] overflow-hidden border border-[#E9E1D5] bg-[#FFFFFF]"
            >
              <Image
                src={category.image}
                alt={category.imageAlt}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#222222]/75 via-[#222222]/15 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-[#FFFFFF]">
                <h3 className="font-editorial text-lg sm:text-xl">
                  {category.name}
                </h3>
                <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.15em] text-[#E9E1D5] mt-1 group-hover:text-[#C8A96A] transition-colors">
                  Explore <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* E. Trending Finds */}
      <section className="bg-[#FFFFFF] border-y border-[#E9E1D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A] mb-2">
                Most Saved on Pinterest
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#222222]">
                Trending Finds
              </h2>
            </div>
            <Link
              href="/the-finds"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#222222] hover:text-[#C8A96A] transition-colors"
            >
              <span>Browse All 30 Finds</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* F. Editor's Picks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A] mb-2">
              Handpicked Staples
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#222222]">
              Editor&apos;s Picks
            </h2>
          </div>
          <Link
            href="/the-finds?label=Editor%27s+Pick"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#222222] hover:text-[#C8A96A] transition-colors"
          >
            <span>See All Editor&apos;s Picks</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {editorsPicks.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* G. Shop by Budget */}
      <section className="bg-[#FFFFFF] border-y border-[#E9E1D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A] mb-2">
              Thoughtful Spending
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#222222] mb-3">
              Shop by Budget
            </h2>
            <p className="text-sm text-[#77716A] leading-relaxed">
              Budget tiers strictly classify items using verified Amazon pricing
              once connected—no estimated or invented prices.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BUDGET_TIERS.map((tier) => {
              const verifiedCount = products.filter((p) => {
                if (p.verifiedPrice === null) return false;
                if (tier.slug === "under-25") return p.verifiedPrice < 25;
                if (tier.slug === "under-50") return p.verifiedPrice < 50;
                if (tier.slug === "under-100") return p.verifiedPrice < 100;
                return p.verifiedPrice >= 100;
              }).length;

              return (
                <Link
                  key={tier.slug}
                  href={`/budget-finds?tier=${tier.slug}`}
                  className="group bg-[#F8F6F2] border border-[#E9E1D5] p-7 flex flex-col justify-between hover:border-[#C8A96A] transition-colors"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A96A] mb-2">
                      {verifiedCount > 0
                        ? `${verifiedCount} Verified Finds`
                        : "Awaiting Verified Pricing"}
                    </p>
                    <h3 className="font-editorial text-2xl text-[#222222] mb-3">
                      {tier.label}
                    </h3>
                    <p className="text-sm text-[#77716A] leading-relaxed">
                      {tier.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#222222] group-hover:text-[#C8A96A]">
                    Explore Tier <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* H. Room Makeovers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A] mb-2">
              Complete Space Guides
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#222222]">
              Room Makeovers
            </h2>
          </div>
          <Link
            href="/room-makeovers"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#222222] hover:text-[#C8A96A] transition-colors"
          >
            <span>All Room Makeovers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {makeovers.map((makeover, index) => (
            <Link
              key={makeover.slug}
              href={`/room-makeovers/${makeover.slug}`}
              className={`group bg-[#FFFFFF] border border-[#E9E1D5] overflow-hidden flex flex-col hover:border-[#C8A96A] transition-colors ${
                index === 0 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#F4F4F4] ${
                  index === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={makeover.heroImage}
                  alt={makeover.heroImageAlt}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 1024px) 100vw, 66vw"
                      : "(max-width: 768px) 100vw, 33vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A96A] mb-1.5">
                    {makeover.room} Makeover
                  </p>
                  <h3 className="font-editorial text-2xl text-[#222222] mb-2">
                    {makeover.title}
                  </h3>
                  <p className="text-sm text-[#77716A] leading-relaxed">
                    {makeover.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#222222] group-hover:text-[#C8A96A]">
                  View Shopping List <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* I. Latest Inspiration */}
      <section className="bg-[#FFFFFF] border-t border-[#E9E1D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A] mb-2">
                The Journal
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#222222]">
                Latest Inspiration
              </h2>
            </div>
            <Link
              href="/inspiration"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#222222] hover:text-[#C8A96A] transition-colors"
            >
              <span>Read All Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestArticles.map((article) => (
              <article
                key={article.id}
                className="group bg-[#F8F6F2] border border-[#E9E1D5] flex flex-col hover:border-[#C8A96A] transition-colors"
              >
                <Link
                  href={`/inspiration/${article.slug}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F4F4]"
                >
                  <Image
                    src={article.featuredImage}
                    alt={article.featuredImageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#77716A]">
                      <span className="text-[#C8A96A]">{article.category}</span>
                      <time dateTime={article.publishedAt}>
                        {article.publishedAt}
                      </time>
                    </div>
                    <h3 className="font-editorial text-xl text-[#222222] leading-snug">
                      <Link
                        href={`/inspiration/${article.slug}`}
                        className="hover:text-[#C8A96A] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#77716A] leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                  <Link
                    href={`/inspiration/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#222222] hover:text-[#C8A96A]"
                  >
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed (visible once visitor inspects products) */}
      <RecentlyViewedSection />

      {/* J. Newsletter */}
      <NewsletterSection />
    </div>
  );
}

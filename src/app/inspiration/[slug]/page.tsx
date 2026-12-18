import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCachedArticle, getCachedArticles } from "@/lib/content-cache";
import { getProductsBySlugs } from "@/data/products";
import { AMAZON_ASSOCIATES_DISCLOSURE, getSiteUrl } from "@/lib/config";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { PinterestShareButton } from "@/components/product/PinterestShareButton";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const articles = await getCachedArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getCachedArticle(slug);
  if (!article) {
    return { title: "Article Not Found | Aesthetic Luxe Finds" };
  }

  return {
    title: article.seoTitle,
    description: article.metaDescription,
    alternates: { canonical: `/inspiration/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.seoTitle,
      description: article.metaDescription,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: [
        {
          url: article.pinterestImage || article.featuredImage,
          alt: article.featuredImageAlt,
        },
      ],
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const [article, allArticles] = await Promise.all([
    getCachedArticle(slug),
    getCachedArticles(),
  ]);
  if (!article) {
    notFound();
  }

  const relatedProducts = getProductsBySlugs(article.relatedProductSlugs);
  const relatedArticles = allArticles.filter((a) =>
    article.relatedArticleSlugs.includes(a.slug)
  );
  const siteUrl = getSiteUrl();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: "Aesthetic Luxe Finds",
    },
    image: siteUrl
      ? `${siteUrl}${article.featuredImage}`
      : article.featuredImage,
    ...(siteUrl
      ? {
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${siteUrl}/inspiration/${article.slug}`,
          },
        }
      : {}),
  };

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Inspiration", href: "/inspiration" },
          { label: article.title },
        ]}
      />

      {/* Article Header */}
      <header className="space-y-6">
        <div className="flex items-center flex-wrap gap-3 text-xs uppercase tracking-[0.18em] text-[#77716A]">
          <span className="text-[#C8A96A] font-medium">
            {article.category}
          </span>
          <span aria-hidden="true">·</span>
          <span>{article.readTimeMinutes} min read</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt}>
            Published {article.publishedAt}
          </time>
          <span aria-hidden="true">·</span>
          <time dateTime={article.updatedAt}>Updated {article.updatedAt}</time>
        </div>

        <h1 className="font-editorial text-3xl sm:text-5xl text-[#222222] leading-[1.12]">
          {article.title}
        </h1>

        <p className="text-lg text-[#77716A] leading-relaxed max-w-3xl">
          {article.excerpt}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-[#77716A]">By {article.author}</p>
          <PinterestShareButton
            path={`/inspiration/${article.slug}`}
            mediaPath={article.pinterestImage || article.featuredImage}
            description={article.pinterestHeadline || article.title}
            label="Pin This Guide"
          />
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#E9E1D5] bg-[#F4F4F4]">
          <Image
            src={article.featuredImage}
            alt={article.featuredImageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-cover"
          />
        </div>

        <p className="text-xs text-[#77716A] bg-[#FFFFFF] border border-[#E9E1D5] p-3.5">
          <strong className="text-[#222222]">Disclosure:</strong>{" "}
          {AMAZON_ASSOCIATES_DISCLOSURE}
        </p>
      </header>

      {/* Table of Contents + Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {article.sections.length > 1 && (
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 bg-[#FFFFFF] border border-[#E9E1D5] p-6 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A96A]">
                In This Guide
              </p>
              <nav aria-label="Table of contents">
                <ol className="space-y-2.5 text-sm text-[#222222]">
                  {article.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="hover:text-[#C8A96A] transition-colors block leading-snug"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>
        )}

        <div
          className={`${
            article.sections.length > 1 ? "lg:col-span-8" : "lg:col-span-12"
          } space-y-12`}
        >
          {article.sections.map((section) => {
            const sectionProducts = section.featuredProductSlugs
              ? getProductsBySlugs(section.featuredProductSlugs)
              : [];

            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 space-y-5"
              >
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#222222]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base text-[#222222]/90 leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
                {section.callout && (
                  <blockquote className="bg-[#FFFFFF] border-l-2 border-[#C8A96A] border-y border-r border-y-[#E9E1D5] border-r-[#E9E1D5] p-5 text-sm text-[#222222] italic leading-relaxed">
                    {section.callout}
                  </blockquote>
                )}
                {sectionProducts.length > 0 && (
                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {sectionProducts.map((prod) => (
                      <ProductCard key={prod.id} product={prod} />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pt-12 border-t border-[#E9E1D5] space-y-6">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#222222]">
            Featured Finds Mentioned
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>
      )}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="pt-12 border-t border-[#E9E1D5] space-y-6">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#222222]">
            Continue Reading
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedArticles.map((ra) => (
              <Link
                key={ra.slug}
                href={`/inspiration/${ra.slug}`}
                className="bg-[#FFFFFF] border border-[#E9E1D5] p-6 flex flex-col justify-between gap-4 hover:border-[#C8A96A] transition-colors"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#C8A96A] mb-2">
                    {ra.category}
                  </p>
                  <h3 className="font-editorial text-xl text-[#222222] mb-2">
                    {ra.title}
                  </h3>
                  <p className="text-sm text-[#77716A] line-clamp-2">
                    {ra.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#222222]">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

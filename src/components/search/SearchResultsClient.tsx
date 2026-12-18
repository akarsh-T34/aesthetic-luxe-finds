"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import { searchAllContent } from "@/lib/search";
import { ProductCard } from "@/components/product/ProductCard";
import { trackEvent } from "@/lib/analytics";

export function SearchResultsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlQuery = searchParams.get("q") ?? "";
  const [input, setInput] = useState(urlQuery);

  const results = useMemo(() => searchAllContent(urlQuery), [urlQuery]);
  const totalCount =
    results.products.length +
    results.categories.length +
    results.collections.length +
    results.articles.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    trackEvent("search", { metadata: { query: trimmed } });
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div className="space-y-12">
      <form
        onSubmit={handleSubmit}
        className="bg-[#FFFFFF] border border-[#E9E1D5] p-5 flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#77716A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search products, categories, collections, or articles..."
            aria-label="Search site content"
            className="w-full bg-[#F8F6F2] border border-[#E9E1D5] pl-10 pr-4 py-3 text-sm text-[#222222] focus:border-[#C8A96A] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="px-7 py-3 bg-[#222222] text-[#FFFFFF] text-xs uppercase tracking-[0.16em] hover:bg-[#C8A96A] transition-colors"
        >
          Search
        </button>
      </form>

      {!urlQuery.trim() ? (
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-10 text-center space-y-3">
          <p className="font-editorial text-2xl text-[#222222]">
            What are you styling today?
          </p>
          <p className="text-sm text-[#77716A]">
            Try searching for &ldquo;ceramic lamp&rdquo;, &ldquo;boucle&rdquo;,
            &ldquo;kitchen&rdquo;, or &ldquo;lighting&rdquo;.
          </p>
        </div>
      ) : totalCount === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-12 text-center space-y-4">
          <h2 className="font-editorial text-2xl text-[#222222]">
            No results found for &ldquo;{urlQuery}&rdquo;
          </h2>
          <p className="text-sm text-[#77716A] max-w-md mx-auto">
            Try a broader keyword or browse our curated catalog directly.
          </p>
          <Link
            href="/the-finds"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#222222] text-[#FFFFFF] text-xs uppercase tracking-[0.15em] hover:bg-[#C8A96A] transition-colors"
          >
            Browse The Finds
          </Link>
        </div>
      ) : (
        <div className="space-y-12">
          <p className="text-sm text-[#77716A]">
            Found <strong className="text-[#222222]">{totalCount}</strong>{" "}
            matching items for &ldquo;{urlQuery}&rdquo;.
          </p>

          {results.products.length > 0 && (
            <section className="space-y-5">
              <h2 className="font-editorial text-2xl text-[#222222]">
                Products ({results.products.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {results.products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}

          {results.collections.length > 0 && (
            <section className="space-y-5 pt-6 border-t border-[#E9E1D5]">
              <h2 className="font-editorial text-2xl text-[#222222]">
                Collections ({results.collections.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {results.collections.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/collections/${c.slug}`}
                    className="bg-[#FFFFFF] border border-[#E9E1D5] p-6 flex items-center justify-between gap-4 hover:border-[#C8A96A] transition-colors"
                  >
                    <div>
                      <h3 className="font-editorial text-xl text-[#222222]">
                        {c.title}
                      </h3>
                      <p className="text-sm text-[#77716A] mt-1">{c.subtitle}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C8A96A] shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.articles.length > 0 && (
            <section className="space-y-5 pt-6 border-t border-[#E9E1D5]">
              <h2 className="font-editorial text-2xl text-[#222222]">
                Editorial Articles ({results.articles.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {results.articles.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/inspiration/${a.slug}`}
                    className="bg-[#FFFFFF] border border-[#E9E1D5] p-6 flex items-center justify-between gap-4 hover:border-[#C8A96A] transition-colors"
                  >
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#C8A96A] mb-1">
                        {a.category}
                      </p>
                      <h3 className="font-editorial text-xl text-[#222222]">
                        {a.title}
                      </h3>
                      <p className="text-xs text-[#77716A] mt-1 line-clamp-2">
                        {a.excerpt}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C8A96A] shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.categories.length > 0 && (
            <section className="space-y-5 pt-6 border-t border-[#E9E1D5]">
              <h2 className="font-editorial text-2xl text-[#222222]">
                Categories ({results.categories.length})
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {results.categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/shop/${cat.slug}`}
                    className="bg-[#FFFFFF] border border-[#E9E1D5] p-4 hover:border-[#C8A96A] transition-colors"
                  >
                    <p className="font-editorial text-lg text-[#222222]">
                      {cat.name}
                    </p>
                    <p className="text-xs text-[#77716A] mt-1">View category</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

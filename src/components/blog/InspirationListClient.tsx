"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { BlogArticle } from "@/types/content";

export function InspirationListClient({
  articles,
}: {
  articles: BlogArticle[];
}) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex items-center flex-wrap gap-2">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border transition-colors ${
                active
                  ? "bg-[#222222] text-[#FFFFFF] border-[#222222]"
                  : "bg-[#FFFFFF] text-[#222222] border-[#E9E1D5] hover:border-[#C8A96A]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article) => (
          <article
            key={article.id}
            className="group bg-[#FFFFFF] border border-[#E9E1D5] flex flex-col hover:border-[#C8A96A] transition-colors"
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
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.15em] text-[#77716A]">
                  <span className="text-[#C8A96A]">{article.category}</span>
                  <span>{article.readTimeMinutes} min read</span>
                </div>
                <h2 className="font-editorial text-2xl text-[#222222] leading-snug">
                  <Link
                    href={`/inspiration/${article.slug}`}
                    className="hover:text-[#C8A96A] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="text-sm text-[#77716A] leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
              <div className="pt-3 border-t border-[#F4F4F4] flex items-center justify-between text-xs text-[#77716A]">
                <time dateTime={article.publishedAt}>{article.publishedAt}</time>
                <Link
                  href={`/inspiration/${article.slug}`}
                  className="inline-flex items-center gap-1 uppercase tracking-[0.14em] font-medium text-[#222222] hover:text-[#C8A96A]"
                >
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

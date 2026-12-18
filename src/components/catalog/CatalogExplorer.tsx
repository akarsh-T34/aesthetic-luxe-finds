"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { BUDGET_TIERS } from "@/lib/config";
import {
  filterProducts,
  getFilterMetadata,
  type SortOption,
} from "@/lib/search";
import { ProductCard } from "@/components/product/ProductCard";
import type { BudgetTierSlug, Product } from "@/types/content";

export function CatalogExplorer({
  products,
  initialCategory = "",
  initialQuery = "",
  initialBudget = "",
  initialLabel = "",
  hideCategoryFilter = false,
}: {
  products: Product[];
  initialCategory?: string;
  initialQuery?: string;
  initialBudget?: BudgetTierSlug | "";
  initialLabel?: string;
  hideCategoryFilter?: boolean;
}) {
  const { rooms, styles, labels } = useMemo(() => getFilterMetadata(), []);

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [room, setRoom] = useState("");
  const [style, setStyle] = useState("");
  const [budget, setBudget] = useState<BudgetTierSlug | "">(initialBudget);
  const [label, setLabel] = useState(initialLabel);
  const [sort, setSort] = useState<SortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(
    () =>
      filterProducts(products, {
        query,
        category: hideCategoryFilter ? initialCategory : category,
        room,
        style,
        budget,
        label,
        sort,
      }),
    [
      products,
      query,
      category,
      hideCategoryFilter,
      initialCategory,
      room,
      style,
      budget,
      label,
      sort,
    ]
  );

  const activeFilterCount = [
    query.trim(),
    hideCategoryFilter ? "" : category,
    room,
    style,
    budget,
    label,
  ].filter(Boolean).length;

  const clearFilters = () => {
    setQuery("");
    if (!hideCategoryFilter) setCategory("");
    setRoom("");
    setStyle("");
    setBudget("");
    setLabel("");
    setSort("featured");
  };

  return (
    <div className="space-y-8">
      {/* Top Toolbar */}
      <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#77716A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter finds by name, material, or room..."
              aria-label="Filter catalog items"
              className="w-full bg-[#F8F6F2] border border-[#E9E1D5] pl-10 pr-4 py-2 text-sm text-[#222222] placeholder:text-[#77716A] focus:border-[#C8A96A] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 border border-[#E9E1D5] bg-[#F8F6F2] text-xs uppercase tracking-[0.14em]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}</span>
          </button>
        </div>

        <div className="flex items-center justify-between lg:justify-end gap-4">
          <p className="text-xs text-[#77716A]">
            Showing <strong className="text-[#222222]">{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "find" : "finds"}
          </p>

          <div className="flex items-center gap-2">
            <label
              htmlFor="catalog-sort"
              className="text-xs uppercase tracking-[0.12em] text-[#77716A]"
            >
              Sort:
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="bg-[#F8F6F2] border border-[#E9E1D5] px-3 py-2 text-xs text-[#222222] focus:border-[#C8A96A] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="alphabetical">Alphabetical (A–Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Responsive Filter Controls */}
      <div
        className={`${
          mobileFiltersOpen ? "block" : "hidden"
        } lg:block bg-[#FFFFFF] border border-[#E9E1D5] p-5`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {!hideCategoryFilter && (
            <div>
              <label
                htmlFor="filter-category"
                className="block text-[11px] uppercase tracking-[0.15em] text-[#77716A] mb-1.5"
              >
                Category
              </label>
              <select
                id="filter-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#F8F6F2] border border-[#E9E1D5] px-3 py-2 text-sm text-[#222222]"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="filter-room"
              className="block text-[11px] uppercase tracking-[0.15em] text-[#77716A] mb-1.5"
            >
              Room
            </label>
            <select
              id="filter-room"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className="w-full bg-[#F8F6F2] border border-[#E9E1D5] px-3 py-2 text-sm text-[#222222]"
            >
              <option value="">All Rooms</option>
              {rooms.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-style"
              className="block text-[11px] uppercase tracking-[0.15em] text-[#77716A] mb-1.5"
            >
              Style
            </label>
            <select
              id="filter-style"
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full bg-[#F8F6F2] border border-[#E9E1D5] px-3 py-2 text-sm text-[#222222]"
            >
              <option value="">All Styles</option>
              {styles.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-budget"
              className="block text-[11px] uppercase tracking-[0.15em] text-[#77716A] mb-1.5"
            >
              Verified Budget
            </label>
            <select
              id="filter-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value as BudgetTierSlug | "")}
              className="w-full bg-[#F8F6F2] border border-[#E9E1D5] px-3 py-2 text-sm text-[#222222]"
            >
              <option value="">All Budgets</option>
              {BUDGET_TIERS.map((tier) => (
                <option key={tier.slug} value={tier.slug}>
                  {tier.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-label"
              className="block text-[11px] uppercase tracking-[0.15em] text-[#77716A] mb-1.5"
            >
              Editorial Label
            </label>
            <select
              id="filter-label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full bg-[#F8F6F2] border border-[#E9E1D5] px-3 py-2 text-sm text-[#222222]"
            >
              <option value="">All Labels</option>
              {labels.map((lbl) => (
                <option key={lbl} value={lbl}>
                  {lbl}
                </option>
              ))}
            </select>
          </div>
        </div>

        {activeFilterCount > 0 && (
          <div className="mt-4 pt-3 border-t border-[#F4F4F4] flex items-center justify-between">
            <p className="text-xs text-[#77716A]">
              {activeFilterCount} active {activeFilterCount === 1 ? "filter" : "filters"}
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-[#222222] hover:text-[#C8A96A]"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Results Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-12 text-center space-y-4">
          <h3 className="font-editorial text-2xl text-[#222222]">
            No matching finds right now
          </h3>
          <p className="text-sm text-[#77716A] max-w-md mx-auto leading-relaxed">
            {budget
              ? "Verified budget filters only match items with live verified Amazon pricing. Demonstration items await price verification."
              : "Try clearing one or more filters to explore the full curated catalog."}
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#222222] text-[#FFFFFF] text-xs uppercase tracking-[0.15em] hover:bg-[#C8A96A] transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showCategoryBadge={!hideCategoryFilter}
            />
          ))}
        </div>
      )}
    </div>
  );
}

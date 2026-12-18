"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  X,
  ArrowRight,
} from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { ROOM_MAKEOVERS } from "@/data/makeovers";
import { searchAllContent } from "@/lib/search";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";
import { trackEvent } from "@/lib/analytics";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { favorites, hydrated } = useUserLibrary();

  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [dropdownState, setDropdownState] = useState<{
    type: "shop" | "makeovers";
    path: string;
  } | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const mobileOpen = mobilePath === pathname;
  const searchOpen = searchPath === pathname;
  const openDropdown =
    dropdownState && dropdownState.path === pathname
      ? dropdownState.type
      : null;

  useEffect(() => {
    if (searchOpen) {
      const timer = setTimeout(() => searchInputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [searchOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSearchPath(null);
        setDropdownState(null);
        setMobilePath(null);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setDropdownState(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const suggestions = useMemo(() => {
    if (searchQuery.trim().length < 2) return null;
    return searchAllContent(searchQuery);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    trackEvent("search", { metadata: { query: trimmed } });
    setSearchPath(null);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E9E1D5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 sm:h-20 flex items-center justify-between gap-4">
          {/* Mobile menu toggle + Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobilePath(mobileOpen ? null : pathname)}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 -ml-2 text-[#222222] hover:text-[#C8A96A] transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            <Link
              href="/"
              className="group flex flex-col leading-none focus-visible:outline-offset-4"
            >
              <span className="font-editorial text-lg sm:text-xl tracking-tight text-[#222222]">
                Aesthetic Luxe Finds
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#77716A] mt-1">
                Everyday Luxury
              </span>
            </Link>
          </div>

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#222222]"
          >
            <Link
              href="/"
              className={`py-2 transition-colors hover:text-[#C8A96A] ${
                pathname === "/" ? "text-[#C8A96A]" : ""
              }`}
            >
              Home
            </Link>

            {/* Shop Dropdown */}
            <div
              className="relative"
              onMouseEnter={() =>
                setDropdownState({ type: "shop", path: pathname })
              }
              onMouseLeave={() => setDropdownState(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "shop"}
                onClick={() =>
                  setDropdownState(
                    openDropdown === "shop"
                      ? null
                      : { type: "shop", path: pathname }
                  )
                }
                className={`flex items-center gap-1 py-2 transition-colors hover:text-[#C8A96A] ${
                  pathname.startsWith("/shop") ? "text-[#C8A96A]" : ""
                }`}
              >
                <span>Shop</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === "shop" && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="bg-[#FFFFFF] border border-[#E9E1D5] shadow-lg p-4">
                    <div className="pb-2 mb-2 border-b border-[#E9E1D5] flex items-center justify-between">
                      <Link
                        href="/shop"
                        onClick={() => setDropdownState(null)}
                        className="text-xs uppercase tracking-[0.15em] font-semibold text-[#222222] hover:text-[#C8A96A]"
                      >
                        All Categories
                      </Link>
                      <Link
                        href="/budget-finds"
                        onClick={() => setDropdownState(null)}
                        className="text-xs text-[#77716A] hover:text-[#C8A96A]"
                      >
                        By Budget
                      </Link>
                    </div>
                    <ul className="grid grid-cols-1 gap-1">
                      {CATEGORIES.map((cat) => (
                        <li key={cat.slug}>
                          <Link
                            href={`/shop/${cat.slug}`}
                            onClick={() => setDropdownState(null)}
                            className="block px-2 py-1.5 text-sm text-[#222222] hover:bg-[#F8F6F2] hover:text-[#C8A96A] transition-colors"
                          >
                            {cat.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/the-finds"
              className={`py-2 transition-colors hover:text-[#C8A96A] ${
                pathname === "/the-finds" ? "text-[#C8A96A]" : ""
              }`}
            >
              The Finds
            </Link>

            {/* Room Makeovers Dropdown */}
            <div
              className="relative"
              onMouseEnter={() =>
                setDropdownState({ type: "makeovers", path: pathname })
              }
              onMouseLeave={() => setDropdownState(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "makeovers"}
                onClick={() =>
                  setDropdownState(
                    openDropdown === "makeovers"
                      ? null
                      : { type: "makeovers", path: pathname }
                  )
                }
                className={`flex items-center gap-1 py-2 transition-colors hover:text-[#C8A96A] ${
                  pathname.startsWith("/room-makeovers") ? "text-[#C8A96A]" : ""
                }`}
              >
                <span>Room Makeovers</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === "makeovers" && (
                <div className="absolute left-0 top-full pt-2 w-80 z-50">
                  <div className="bg-[#FFFFFF] border border-[#E9E1D5] shadow-lg p-4">
                    <div className="pb-2 mb-2 border-b border-[#E9E1D5] flex items-center justify-between">
                      <Link
                        href="/room-makeovers"
                        onClick={() => setDropdownState(null)}
                        className="text-xs uppercase tracking-[0.15em] font-semibold text-[#222222] hover:text-[#C8A96A]"
                      >
                        All Room Makeovers
                      </Link>
                      <Link
                        href="/collections"
                        onClick={() => setDropdownState(null)}
                        className="text-xs text-[#77716A] hover:text-[#C8A96A]"
                      >
                        Collections
                      </Link>
                    </div>
                    <ul className="space-y-1">
                      {ROOM_MAKEOVERS.map((m) => (
                        <li key={m.slug}>
                          <Link
                            href={`/room-makeovers/${m.slug}`}
                            onClick={() => setDropdownState(null)}
                            className="block px-2 py-1.5 text-sm text-[#222222] hover:bg-[#F8F6F2] hover:text-[#C8A96A] transition-colors"
                          >
                            {m.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/inspiration"
              className={`py-2 transition-colors hover:text-[#C8A96A] ${
                pathname.startsWith("/inspiration") ? "text-[#C8A96A]" : ""
              }`}
            >
              Inspiration
            </Link>

            <Link
              href="/about"
              className={`py-2 transition-colors hover:text-[#C8A96A] ${
                pathname === "/about" ? "text-[#C8A96A]" : ""
              }`}
            >
              About
            </Link>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchPath(searchOpen ? null : pathname)}
              aria-label="Toggle site search"
              aria-expanded={searchOpen}
              className="p-2 text-[#222222] hover:text-[#C8A96A] transition-colors flex items-center gap-1.5 text-sm"
            >
              <Search className="w-4 h-4" />
              <span className="hidden md:inline text-xs uppercase tracking-[0.12em]">
                Search
              </span>
            </button>

            <Link
              href="/favorites"
              aria-label={`Saved favorites (${hydrated ? favorites.length : 0})`}
              className="relative p-2 text-[#222222] hover:text-[#C8A96A] transition-colors flex items-center gap-1.5 text-sm"
            >
              <Heart className="w-4 h-4" />
              <span className="hidden md:inline text-xs uppercase tracking-[0.12em]">
                Favorites
              </span>
              {hydrated && favorites.length > 0 && (
                <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#222222] text-[#FFFFFF] text-[10px] font-medium">
                  {favorites.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Expandable Search Bar with Instant Suggestions */}
      {searchOpen && (
        <div className="border-t border-[#E9E1D5] bg-[#F8F6F2] px-4 py-5">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSearchSubmit} className="relative flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#77716A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search lamps, boucle pillows, kitchen upgrades, articles..."
                  aria-label="Search Aesthetic Luxe Finds"
                  className="w-full bg-[#FFFFFF] border border-[#E9E1D5] pl-10 pr-4 py-2.5 text-sm text-[#222222] placeholder:text-[#77716A] focus:border-[#C8A96A] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#222222] text-[#FFFFFF] text-xs uppercase tracking-[0.15em] hover:bg-[#C8A96A] transition-colors"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchPath(null)}
                aria-label="Close search"
                className="p-2.5 border border-[#E9E1D5] bg-[#FFFFFF] text-[#77716A] hover:text-[#222222]"
              >
                <X className="w-4 h-4" />
              </button>
            </form>

            {suggestions && (
              <div className="mt-4 bg-[#FFFFFF] border border-[#E9E1D5] p-4 space-y-4">
                {suggestions.products.length === 0 &&
                suggestions.collections.length === 0 &&
                suggestions.articles.length === 0 ? (
                  <p className="text-sm text-[#77716A]">
                    No direct matches for &ldquo;{searchQuery}&rdquo;. Try
                    browsing{" "}
                    <Link
                      href="/the-finds"
                      onClick={() => setSearchPath(null)}
                      className="underline text-[#222222] hover:text-[#C8A96A]"
                    >
                      The Finds
                    </Link>{" "}
                    or{" "}
                    <Link
                      href="/shop"
                      onClick={() => setSearchPath(null)}
                      className="underline text-[#222222] hover:text-[#C8A96A]"
                    >
                      all categories
                    </Link>
                    .
                  </p>
                ) : (
                  <>
                    {suggestions.products.length > 0 && (
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#77716A] mb-2">
                          Matching Finds
                        </p>
                        <ul className="divide-y divide-[#F4F4F4]">
                          {suggestions.products.slice(0, 4).map((p) => (
                            <li key={p.slug}>
                              <Link
                                href={`/products/${p.slug}`}
                                onClick={() => setSearchPath(null)}
                                className="flex items-center justify-between py-2 text-sm hover:text-[#C8A96A]"
                              >
                                <span className="font-medium">{p.name}</span>
                                <span className="text-xs text-[#77716A]">
                                  {p.categoryName}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {(suggestions.collections.length > 0 ||
                      suggestions.articles.length > 0) && (
                      <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-[#F4F4F4]">
                        {suggestions.collections.length > 0 && (
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.14em] text-[#77716A] mb-1.5">
                              Collections
                            </p>
                            <ul className="space-y-1">
                              {suggestions.collections.slice(0, 3).map((c) => (
                                <li key={c.slug}>
                                  <Link
                                    href={`/collections/${c.slug}`}
                                    onClick={() => setSearchPath(null)}
                                    className="text-sm text-[#222222] hover:text-[#C8A96A]"
                                  >
                                    {c.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {suggestions.articles.length > 0 && (
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.14em] text-[#77716A] mb-1.5">
                              Editorial Guides
                            </p>
                            <ul className="space-y-1">
                              {suggestions.articles.slice(0, 3).map((a) => (
                                <li key={a.slug}>
                                  <Link
                                    href={`/inspiration/${a.slug}`}
                                    onClick={() => setSearchPath(null)}
                                    className="text-sm text-[#222222] hover:text-[#C8A96A]"
                                  >
                                    {a.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="pt-2 border-t border-[#F4F4F4] text-right">
                      <Link
                        href={`/search?q=${encodeURIComponent(
                          searchQuery.trim()
                        )}`}
                        onClick={() => setSearchPath(null)}
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#222222] hover:text-[#C8A96A]"
                      >
                        View all search results{" "}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#E9E1D5] bg-[#FFFFFF] px-5 py-6 space-y-5 max-h-[80vh] overflow-y-auto"
        >
          <div className="space-y-3 text-base font-medium">
            <Link
              href="/"
              onClick={() => setMobilePath(null)}
              className="block py-1 text-[#222222]"
            >
              Home
            </Link>
            <Link
              href="/the-finds"
              onClick={() => setMobilePath(null)}
              className="block py-1 text-[#222222]"
            >
              The Finds
            </Link>
            <Link
              href="/budget-finds"
              onClick={() => setMobilePath(null)}
              className="block py-1 text-[#222222]"
            >
              Budget Finds
            </Link>
            <Link
              href="/collections"
              onClick={() => setMobilePath(null)}
              className="block py-1 text-[#222222]"
            >
              Shopping Collections
            </Link>
            <Link
              href="/room-makeovers"
              onClick={() => setMobilePath(null)}
              className="block py-1 text-[#222222]"
            >
              Room Makeovers
            </Link>
            <Link
              href="/inspiration"
              onClick={() => setMobilePath(null)}
              className="block py-1 text-[#222222]"
            >
              Inspiration &amp; Ideas
            </Link>
            <Link
              href="/about"
              onClick={() => setMobilePath(null)}
              className="block py-1 text-[#222222]"
            >
              About Us
            </Link>
            <Link
              href="/favorites"
              onClick={() => setMobilePath(null)}
              className="block py-1 text-[#222222]"
            >
              Saved Favorites ({hydrated ? favorites.length : 0})
            </Link>
          </div>

          <div className="pt-4 border-t border-[#E9E1D5]">
            <p className="text-xs uppercase tracking-[0.16em] text-[#77716A] mb-3">
              Shop by Room &amp; Category
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/shop/${cat.slug}`}
                  onClick={() => setMobilePath(null)}
                  className="py-1.5 text-sm text-[#222222] hover:text-[#C8A96A]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

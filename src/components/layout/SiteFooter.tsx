import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { COLLECTIONS } from "@/data/collections";
import { SITE_SETTINGS } from "@/lib/config";

export function SiteFooter() {
  const popularCollections = COLLECTIONS.slice(0, 5);

  return (
    <footer className="bg-[#FFFFFF] border-t border-[#E9E1D5] text-[#222222] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <Link href="/" className="font-editorial text-2xl tracking-tight">
                {SITE_SETTINGS.brandName}
              </Link>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C8A96A] mt-1">
                {SITE_SETTINGS.tagline}
              </p>
            </div>
            <p className="text-sm text-[#77716A] leading-relaxed max-w-sm">
              An editorial home decor guide curating calm, timeless, and
              accessible everyday upgrades for modern neutral interiors.
            </p>
            <div className="pt-2">
              {SITE_SETTINGS.pinterestUrl ? (
                <a
                  href={SITE_SETTINGS.pinterestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] px-4 py-2 border border-[#E9E1D5] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors"
                >
                  Follow on Pinterest
                </a>
              ) : (
                <span className="inline-block text-xs text-[#77716A] border border-[#E9E1D5] bg-[#F8F6F2] px-3 py-1.5">
                  Pinterest profile link pending configuration (NEXT_PUBLIC_PINTEREST_URL)
                </span>
              )}
            </div>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#222222] mb-4">
              Shop Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-[#77716A]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/shop/${cat.slug}`}
                    className="hover:text-[#222222] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Collections */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#222222] mb-4">
              Popular Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#77716A]">
              {popularCollections.map((col) => (
                <li key={col.slug}>
                  <Link
                    href={`/collections/${col.slug}`}
                    className="hover:text-[#222222] transition-colors"
                  >
                    {col.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/room-makeovers"
                  className="hover:text-[#222222] transition-colors"
                >
                  Room Makeovers
                </Link>
              </li>
              <li>
                <Link
                  href="/budget-finds"
                  className="hover:text-[#222222] transition-colors"
                >
                  Shop by Budget
                </Link>
              </li>
            </ul>
          </div>

          {/* Brand & Legal */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#222222] mb-4">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm text-[#77716A]">
              <li>
                <Link href="/about" className="hover:text-[#222222] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#222222] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/affiliate-disclosure"
                  className="hover:text-[#222222] transition-colors"
                >
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#222222] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#222222] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#222222] transition-colors">
                  CMS Status
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Affiliate Disclosure & Copyright */}
        <div className="mt-14 pt-8 border-t border-[#E9E1D5] space-y-3 text-xs text-[#77716A] leading-relaxed">
          <p>
            <strong className="font-medium text-[#222222]">Affiliate Notice:</strong>{" "}
            {SITE_SETTINGS.affiliateDisclosureFull}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2">
            <p>
              &copy; 2026 {SITE_SETTINGS.brandName}. All rights reserved.
            </p>
            <p>Curated for everyday serene interiors.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { SITE_SETTINGS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Affiliate Disclosure | Aesthetic Luxe Finds",
  description:
    "Amazon Associates Program disclosure and editorial curation transparency for Aesthetic Luxe Finds.",
  alternates: { canonical: "/affiliate-disclosure" },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Affiliate Disclosure" },
        ]}
      />

      <header className="space-y-3 pb-6 border-b border-[#E9E1D5]">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          Transparency &amp; Compliance
        </p>
        <h1 className="font-editorial text-4xl text-[#222222]">
          Affiliate Disclosure
        </h1>
        <p className="text-xs text-[#77716A]">Last updated: December 18, 2026</p>
      </header>

      <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-8 space-y-6 text-sm sm:text-base text-[#222222]/90 leading-relaxed">
        <p className="font-medium text-[#222222] bg-[#F8F6F2] border border-[#C8A96A] p-4">
          {SITE_SETTINGS.affiliateDisclosureShort}
        </p>

        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            How Affiliate Links Work
          </h2>
          <p>
            Aesthetic Luxe Finds is a reader-supported editorial home decor and
            lifestyle publication. {SITE_SETTINGS.affiliateDisclosureFull}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            Pricing &amp; Availability Accuracy
          </h2>
          <p>
            Product prices, stock status, and specifications displayed on
            retailer websites such as Amazon.com can change at any time. Where
            live verified pricing is not displayed on our site, we direct you
            to check the current price directly on Amazon.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            Editorial Independence
          </h2>
          <p>
            Items featured in our room makeovers, collections, and guides are
            selected for visual cohesion, material quality, and everyday utility.
            Demonstration listings marked as &ldquo;Sample Find&rdquo; do not
            link to external shopping destinations until live affiliate links are
            verified and published.
          </p>
        </section>

        <p className="text-xs text-[#77716A] pt-4 border-t border-[#F4F4F4]">
          Questions? Visit our{" "}
          <Link href="/contact" className="underline text-[#222222]">
            Contact page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

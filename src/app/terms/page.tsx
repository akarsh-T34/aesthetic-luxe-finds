import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { AMAZON_ASSOCIATES_DISCLOSURE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms & Conditions | Aesthetic Luxe Finds",
  description:
    "Terms of use, intellectual property notice, and third-party merchant disclaimers for Aesthetic Luxe Finds.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <header className="space-y-3 pb-6 border-b border-[#E9E1D5]">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          Legal Information
        </p>
        <h1 className="font-editorial text-4xl text-[#222222]">
          Terms &amp; Conditions
        </h1>
        <p className="text-xs text-[#77716A]">Last updated: December 18, 2026</p>
      </header>

      <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-8 space-y-6 text-sm sm:text-base text-[#222222]/90 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            1. Editorial Nature of This Website
          </h2>
          <p>
            Aesthetic Luxe Finds provides home decor inspiration, styling guides,
            and curated shopping recommendations for informational purposes. We
            do not manufacture, warehouse, sell, or ship physical products
            directly.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            2. Third-Party Retailers &amp; Affiliate Links
          </h2>
          <p>
            {AMAZON_ASSOCIATES_DISCLOSURE} Purchases made after following an
            external link occur directly on the third-party merchant&apos;s
            platform and are governed by that merchant&apos;s pricing, shipping,
            warranty, and return policies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            3. Imagery &amp; Product Descriptions
          </h2>
          <p>
            Lifestyle photography is provided for aesthetic context and
            inspiration. Always review exact dimensions, materials, colors, and
            specifications on the official retailer listing prior to purchase.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            4. Operator Details
          </h2>
          <p>
            Operated by <strong>[Owner / Publisher Name Placeholder]</strong>.
            For questions regarding these terms, please visit our{" "}
            <Link href="/contact" className="underline text-[#222222]">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

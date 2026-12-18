import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { SITE_SETTINGS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy | Aesthetic Luxe Finds",
  description:
    "How Aesthetic Luxe Finds handles browser storage, optional analytics, newsletter consent, and third-party affiliate links.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <header className="space-y-3 pb-6 border-b border-[#E9E1D5]">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          Legal &amp; Data Practices
        </p>
        <h1 className="font-editorial text-4xl text-[#222222]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#77716A]">Last updated: December 18, 2026</p>
      </header>

      <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-8 space-y-6 text-sm sm:text-base text-[#222222]/90 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            1. Overview
          </h2>
          <p>
            Aesthetic Luxe Finds (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
            &ldquo;us&rdquo;) respects your privacy. This policy explains what
            limited information may be stored or processed when you browse our
            website.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            2. Browser Local Storage (Favorites &amp; Recently Viewed)
          </h2>
          <p>
            Features such as Saved Favorites, Recently Viewed items, and your
            cookie consent preference are stored strictly inside your own web
            browser using{" "}
            <code className="bg-[#F8F6F2] px-1">localStorage</code>. We do not
            require account registration or collect personal profiles for these
            features.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            3. Analytics &amp; Outbound Click Measurement
          </h2>
          <p>
            When Google Analytics 4 is configured by the site operator and you
            grant consent via the privacy banner, aggregated page views, search
            terms, and outbound affiliate click events may be measured with IP
            anonymization enabled. We do not sell personal data.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            4. Newsletter Subscriptions
          </h2>
          <p>
            If an email newsletter service is connected and you voluntarily
            submit your email address with explicit consent, your email is sent
            to that email provider solely to deliver &ldquo;The Luxe Edit&rdquo;
            editorial updates. You may unsubscribe at any time.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            5. Third-Party Links (Amazon &amp; Pinterest)
          </h2>
          <p>
            When you click an affiliate link to Amazon.com or a sharing link to
            Pinterest, those platforms operate under their own independent
            privacy policies and cookie practices.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#222222]">
            6. Contact Information
          </h2>
          <p>
            Privacy inquiries may be directed to{" "}
            {SITE_SETTINGS.contactEmail ? (
              <a
                href={`mailto:${SITE_SETTINGS.contactEmail}`}
                className="underline text-[#C8A96A]"
              >
                {SITE_SETTINGS.contactEmail}
              </a>
            ) : (
              <strong>[Configured Contact Email Placeholder]</strong>
            )}{" "}
            or via our{" "}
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

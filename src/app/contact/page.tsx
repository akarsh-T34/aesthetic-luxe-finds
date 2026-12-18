import type { Metadata } from "next";
import { Mail, Bookmark } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { SITE_SETTINGS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact Us | Aesthetic Luxe Finds",
  description:
    "Get in touch with Aesthetic Luxe Finds regarding editorial inquiries, brand partnerships, or site corrections.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <header className="space-y-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
          Get in Touch
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#222222]">
          Contact Aesthetic Luxe Finds
        </h1>
        <p className="text-base text-[#77716A] leading-relaxed max-w-2xl">
          Have a question about an editorial guide, product listing update, or
          collaboration? Reach us using the contact details configured below.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-8 space-y-4">
          <Mail className="w-5 h-5 text-[#C8A96A]" />
          <h2 className="font-editorial text-2xl text-[#222222]">
            Editorial &amp; General Inquiries
          </h2>
          {SITE_SETTINGS.contactEmail ? (
            <p className="text-sm text-[#222222]">
              Email us directly at{" "}
              <a
                href={`mailto:${SITE_SETTINGS.contactEmail}`}
                className="underline text-[#C8A96A]"
              >
                {SITE_SETTINGS.contactEmail}
              </a>
              .
            </p>
          ) : (
            <div className="space-y-2 text-sm text-[#77716A]">
              <p>
                <strong className="text-[#222222]">
                  [Contact Email Placeholder]
                </strong>
              </p>
              <p className="text-xs leading-relaxed">
                Configure{" "}
                <code className="bg-[#F8F6F2] px-1.5 py-0.5 border border-[#E9E1D5]">
                  NEXT_PUBLIC_CONTACT_EMAIL
                </code>{" "}
                in your environment variables to publish your official contact
                email address here.
              </p>
            </div>
          )}
        </div>

        <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-8 space-y-4">
          <Bookmark className="w-5 h-5 text-[#C8A96A]" />
          <h2 className="font-editorial text-2xl text-[#222222]">
            Pinterest Community
          </h2>
          {SITE_SETTINGS.pinterestUrl ? (
            <p className="text-sm text-[#222222]">
              Follow our latest boards and seasonal room edits on{" "}
              <a
                href={SITE_SETTINGS.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#C8A96A]"
              >
                Pinterest
              </a>
              .
            </p>
          ) : (
            <div className="space-y-2 text-sm text-[#77716A]">
              <p>
                <strong className="text-[#222222]">
                  [Pinterest Profile Placeholder]
                </strong>
              </p>
              <p className="text-xs leading-relaxed">
                Configure{" "}
                <code className="bg-[#F8F6F2] px-1.5 py-0.5 border border-[#E9E1D5]">
                  NEXT_PUBLIC_PINTEREST_URL
                </code>{" "}
                in your environment variables to connect your Pinterest profile.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-8 space-y-3 text-sm text-[#77716A] leading-relaxed">
        <h2 className="font-editorial text-xl text-[#222222]">
          Publisher &amp; Business Information
        </h2>
        <p>
          Site Operator: <strong>[Owner / Publisher Name Placeholder]</strong>
          <br />
          Location / Mailing Address:{" "}
          <strong>[Business Mailing Address Placeholder]</strong>
        </p>
        <p className="text-xs">
          Please replace the placeholders above with your verified publisher
          details prior to public launch.
        </p>
      </div>
    </div>
  );
}

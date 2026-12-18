import Link from "next/link";
import { SITE_SETTINGS } from "@/lib/config";

export function AnnouncementBar() {
  if (!SITE_SETTINGS.announcementEnabled || !SITE_SETTINGS.announcementText) {
    return null;
  }

  return (
    <div className="bg-[#222222] text-[#F8F6F2] text-xs tracking-[0.12em] uppercase py-2.5 px-4 text-center border-b border-[#333333]">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 flex-wrap">
        <span>{SITE_SETTINGS.announcementText}</span>
        <span className="hidden sm:inline text-[#C8A96A]" aria-hidden="true">
          ·
        </span>
        <Link
          href="/the-finds"
          className="hidden sm:inline underline underline-offset-4 decoration-[#C8A96A] hover:text-[#C8A96A] transition-colors"
        >
          Explore New Finds
        </Link>
      </div>
    </div>
  );
}

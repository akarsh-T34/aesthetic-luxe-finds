import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-6">
      <p className="text-xs uppercase tracking-[0.24em] text-[#C8A96A]">
        404 · Page Not Found
      </p>
      <h1 className="font-editorial text-4xl sm:text-6xl text-[#222222]">
        This Space Could Not Be Found.
      </h1>
      <p className="text-base text-[#77716A] max-w-lg mx-auto leading-relaxed">
        The article, collection, or product page you were looking for may have
        moved. Explore our curated collections or latest home finds below.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#222222] text-[#FFFFFF] text-xs uppercase tracking-[0.16em] hover:bg-[#C8A96A] transition-colors"
        >
          <span>Return Home</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/the-finds"
          className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#E9E1D5] bg-[#FFFFFF] text-[#222222] text-xs uppercase tracking-[0.16em] hover:border-[#C8A96A] transition-colors"
        >
          <span>Browse The Finds</span>
        </Link>
      </div>
    </div>
  );
}

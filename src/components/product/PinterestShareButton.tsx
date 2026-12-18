"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import { Bookmark, Check, Copy } from "lucide-react";

const emptySubscribe = () => () => {};

export function PinterestShareButton({
  path,
  mediaPath,
  description,
  label = "Pin This Find",
}: {
  path: string;
  mediaPath: string;
  description: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const clientOrigin = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => ""
  );

  const shareUrl = useMemo(() => {
    const base =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || clientOrigin;
    const pageUrl = base ? `${base}${path}` : path;
    const imageUrl = base ? `${base}${mediaPath}` : mediaPath;

    const params = new URLSearchParams({
      url: pageUrl,
      media: imageUrl,
      description,
    });
    return `https://www.pinterest.com/pin/create/button/?${params.toString()}`;
  }, [path, mediaPath, description, clientOrigin]);

  const copyLink = async () => {
    try {
      const target = clientOrigin ? `${clientOrigin}${path}` : path;
      await navigator.clipboard.writeText(target);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="inline-flex items-center gap-2 flex-wrap">
      <a
        href={shareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 border border-[#E9E1D5] bg-[#FFFFFF] text-xs uppercase tracking-[0.14em] font-medium text-[#222222] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors"
      >
        <Bookmark className="w-3.5 h-3.5" />
        <span>{label}</span>
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#E9E1D5] bg-[#F8F6F2] text-xs text-[#77716A] hover:text-[#222222] transition-colors"
        aria-label="Copy shareable page link"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#222222]" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}

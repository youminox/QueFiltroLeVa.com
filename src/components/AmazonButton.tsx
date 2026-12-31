"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps extends AmazonLinkSpec {
  label?: string;
  compact?: boolean;
  className?: string;
  liveUrl?: string | null;
  priceDisplay?: string | null;
  regionOverride?: AmazonStoreRegion;
  onClick?: () => void;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label,
  compact = false,
  className = "",
  liveUrl,
  priceDisplay,
  regionOverride,
  onClick,
}: AmazonButtonProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setDetectedRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setDetectedRegion(detail);
    };
    window.addEventListener("qflv-region-change", onChange);
    return () => window.removeEventListener("qflv-region-change", onChange);
  }, []);

  const region = regionOverride || detectedRegion;
  const href =
    region === "ES" && liveUrl
      ? liveUrl
      : buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);

  const storeName = region === "ES" ? "Amazon España" : "Amazon USA/Latam";
  const showLivePrice = region === "ES" && Boolean(priceDisplay);
  const buttonText =
    label ||
    (showLivePrice ? `Ver en Amazon · ${priceDisplay}` : `Ver precio en ${storeName}`);

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#0d2b36] font-extrabold text-[#f3f9fa] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#174657] ${
        compact ? "px-4 py-2 text-xs" : "px-5 py-3 text-xs sm:text-sm"
      } ${className}`}
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9ad7e0] text-[10px] font-black text-[#0d2b36]">
        →
      </span>
      <span>{buttonText}</span>
    </a>
  );
}

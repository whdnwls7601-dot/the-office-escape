"use client";

import { useEffect, useRef } from "react";
import {
  ADS_ENABLED,
  ADSENSE_CLIENT_ID,
  AD_SLOTS,
  type AdSlotKey,
} from "@/lib/constants/ads";

type AdFormat = "horizontal" | "rectangle" | "sidebar";

const FORMAT_STYLES: Record<
  AdFormat,
  { minHeight: number; label: string; className: string }
> = {
  horizontal: {
    minHeight: 90,
    label: "728 × 90 Leaderboard",
    className: "w-full",
  },
  rectangle: {
    minHeight: 250,
    label: "300 × 250 Rectangle",
    className: "w-full max-w-md mx-auto",
  },
  sidebar: {
    minHeight: 250,
    label: "300 × 250 Sidebar",
    className: "w-full",
  },
};

interface AdSlotProps {
  slotKey: AdSlotKey;
  format?: AdFormat;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export function AdSlot({
  slotKey,
  format = "rectangle",
  className = "",
}: AdSlotProps) {
  const adRef = useRef<HTMLModElement>(null);
  const slotId = AD_SLOTS[slotKey];
  const isLive = ADS_ENABLED && slotId;
  const style = FORMAT_STYLES[format];

  useEffect(() => {
    if (!isLive || !adRef.current) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blocker or script not loaded */
    }
  }, [isLive, slotKey]);

  return (
    <div
      className={`ad-slot overflow-hidden rounded-xl border border-border/60 bg-surface/40 ${style.className} ${className}`}
      data-ad-slot={slotKey}
    >
      {isLive ? (
        <ins
          ref={adRef}
          className="adsbygoogle block"
          style={{ display: "block", minHeight: style.minHeight }}
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <div
          className="flex flex-col items-center justify-center gap-1 px-4 text-center"
          style={{ minHeight: style.minHeight }}
        >
          <span className="text-[10px] font-medium uppercase tracking-widest text-muted/60">
            Advertisement
          </span>
          <span className="text-xs text-muted/40">{style.label}</span>
          <span className="mt-1 text-[10px] text-muted/30">
            Slot: {slotKey}
          </span>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

type CollageImageProps = {
  src: string;
  fallback?: string;
  alt: string;
  className?: string;
  /** Tailwind object-position utility, e.g. object-top */
  objectPosition?: string;
  style?: CSSProperties;
  "data-life-frame"?: boolean;
  "data-z-default"?: number;
};

/** Image frame with graceful fallback when the target file isn't uploaded yet */
export function CollageImage({
  src,
  fallback = "/images/profile.png",
  alt,
  className,
  objectPosition = "object-center",
  style,
  ...dataAttrs
}: CollageImageProps) {
  const [current, setCurrent] = useState(src);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-white/10 bg-[#141414] shadow-[0_18px_48px_rgba(0,0,0,0.5)]",
        className,
      )}
      style={style}
      data-life-frame={
        dataAttrs["data-life-frame"] !== undefined ? "" : undefined
      }
      data-z-default={
        dataAttrs["data-z-default"] !== undefined
          ? String(dataAttrs["data-z-default"])
          : undefined
      }
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={current}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn("pointer-events-none h-full w-full object-cover", objectPosition)}
        onError={() => {
          if (current !== fallback) setCurrent(fallback);
        }}
      />
    </div>
  );
}

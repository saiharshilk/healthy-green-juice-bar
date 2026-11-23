import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Shows the photo when /public/images/<file> exists (decided at build time),
 * otherwise an illustrated fallback. Never requests a missing file.
 */
export function ImageSlot({
  src,
  alt,
  sizes,
  priority,
  fallback,
  className = "",
}: {
  src: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  fallback: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${className.includes("absolute") ? "" : "relative "}overflow-hidden ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div role="img" aria-label={alt} className="absolute inset-0">
          {fallback}
        </div>
      )}
    </div>
  );
}

"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/** A `fill` image with a pulsing placeholder until it loads. The parent must be `relative` and set the size. */
export function SkeletonImage({ alt, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && (
        <span aria-hidden className="absolute inset-0 bg-foreground/10 animate-pulse motion-reduce:animate-none" />
      )}
      <Image
        {...props}
        alt={alt}
        fill
        // The image can finish before React attaches onLoad, so check for that too.
        ref={(img) => {
          if (img?.complete) setLoaded(true);
        }}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </>
  );
}

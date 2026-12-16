"use client";

import React, { useState } from "react";
import Image from "next/image";

const FALLBACK_SRC = "/images/hero-kadugenep.jpg";

interface ArticleImageProps {
  src?: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/** Renders an article thumbnail with graceful fallback when an external or uploaded URL fails. */
export function ArticleImage({ src, alt, sizes, className, priority }: ArticleImageProps) {
  const initial = src?.trim() || FALLBACK_SRC;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolved = failedSrc === initial ? FALLBACK_SRC : initial;

  return (
    <Image
      src={resolved}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      unoptimized={resolved.startsWith("/uploads/") || resolved.startsWith("data:") || resolved.startsWith("http")}
      className={className}
      onError={() => {
        if (resolved !== FALLBACK_SRC) setFailedSrc(initial);
      }}
    />
  );
}

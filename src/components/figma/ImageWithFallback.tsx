"use client";

import { useState } from "react";

type ImageWithFallbackProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  fallbackSrc?: string;
};

const FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect fill='%23f5f5f5' width='800' height='600'/%3E%3C/svg%3E";

export function ImageWithFallback({
  src,
  alt,
  fallbackSrc = FALLBACK,
  className,
  ...props
}: ImageWithFallbackProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={typeof currentSrc === "string" ? currentSrc : fallbackSrc}
      alt={alt ?? ""}
      className={["max-w-full", className].filter(Boolean).join(" ")}
      onError={() => setCurrentSrc(fallbackSrc)}
      {...props}
    />
  );
}

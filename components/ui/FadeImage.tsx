"use client";

import React, { useState, useEffect, useRef } from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface FadeImageProps extends Omit<ImageProps, "onLoad" | "onError"> {
  wrapperClassName?: string;
  eager?: boolean;
}

export function FadeImage({
  className,
  wrapperClassName,
  priority,
  eager = false,
  quality,
  alt,
  fill,
  ...props
}: FadeImageProps) {
  const isImmediate = Boolean(priority || eager);
  const [loaded, setLoaded] = useState(Boolean(priority));
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  const imageElement = (
    <Image
      ref={imgRef}
      alt={alt}
      fill={fill}
      priority={priority}
      loading={isImmediate ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : eager ? "auto" : "low"}
      quality={quality ?? (priority ? 82 : 76)}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      className={cn(
        "transition-opacity duration-300 ease-out",
        loaded ? "opacity-100" : "opacity-0",
        className
      )}
      {...props}
    />
  );

  if (fill) {
    return (
      <div className={cn("relative overflow-hidden", wrapperClassName)}>
        {imageElement}
      </div>
    );
  }

  return imageElement;
}

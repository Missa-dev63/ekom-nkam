"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export function SmoothImage({ className, onLoad, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  return (
    <>
      {!loaded ? <span aria-hidden className="img-shimmer absolute inset-0" /> : null}
      <Image
        ref={imgRef}
        {...props}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        className={cn(
          className,
          "transition-all duration-500 ease-out",
          loaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.02]",
        )}
      />
    </>
  );
}

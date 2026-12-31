"use client";

import Image, { type ImageProps } from "next/image";
import mapping from "@/lib/trip-stats-images.json";

const images: Record<string, string> = mapping;

export default function TripStatsImage({ src, ...props }: ImageProps) {
  if (typeof src === "string") {
    const path = src.startsWith("http") ? new URL(src).pathname : src;
    const saved = images[path];
    if (saved) return <Image {...props} src={saved} unoptimized />;
    return <Image {...props} src={src} unoptimized />;
  }
  return <Image {...props} src={src} unoptimized />;
}

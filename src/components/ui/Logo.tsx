"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizes = {
  sm: { w: 80, h: 34 },
  md: { w: 100, h: 42 },
  lg: { w: 120, h: 50 },
  xl: { w: 140, h: 58 },
};

const LOGO_SRC = "/logo.png";

export function Logo({ className, size = "md" }: LogoProps) {
  const { w, h } = sizes[size];
  return (
    <Link href="/" className={cn("block shrink-0", className)} aria-label="Mohammad Mahamid — Home">
      <Image
        src={LOGO_SRC}
        alt="Mohammad Mahamid Logo"
        width={w}
        height={h}
        className="object-contain object-left brightness-0"
        priority
        unoptimized
      />
    </Link>
  );
}

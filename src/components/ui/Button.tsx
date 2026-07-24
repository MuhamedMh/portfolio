"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
}

const variants = {
  primary: "bg-foreground text-background hover:bg-foreground/90 rounded-full",
  secondary: "border border-foreground/25 text-foreground hover:border-foreground/50 hover:bg-foreground/5 rounded-full",
  ghost: "text-foreground hover:text-foreground/70 underline-offset-4 hover:underline",
};

const sizes = {
  sm: "px-5 py-2.5 text-xs tracking-widest uppercase",
  md: "px-8 py-3.5 text-xs tracking-widest uppercase",
  lg: "px-10 py-4 text-sm tracking-widest uppercase",
};

export function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  children,
  className,
  type = "button",
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center font-medium transition-all duration-500 ease-out",
    variants[variant],
    sizes[size],
    className
  );

  const isFullWidth = className?.includes("w-full");

  if (href) {
    const isExternal =
      href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");

    return (
      <motion.div
        className={isFullWidth ? "w-full" : undefined}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {isExternal ? (
          <a
            href={href}
            className={classes}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {children}
          </a>
        ) : (
          <Link href={href} className={classes}>
            {children}
          </Link>
        )}
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={cn(classes, isFullWidth && "w-full")}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
}

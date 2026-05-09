import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import type { ReactNode } from "react";

interface GlowTextProps {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "span" | "p";
  glow?: "cyan" | "magenta" | "purple" | "none";
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  animate?: boolean;
}

const glowMap = {
  cyan: "neon-cyan",
  magenta: "neon-magenta",
  purple: "neon-purple",
  none: "",
};

const sizeMap = {
  xs: "text-sm",
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-4xl",
  xl: "text-5xl",
  "2xl": "text-7xl",
  "3xl": "text-8xl",
};

export default function GlowText({ children, className, as: Tag = "span", glow = "cyan", size = "md", animate = true }: GlowTextProps) {
  const MotionTag = motion(Tag as any);

  return (
    <MotionTag
      className={cn(
        "font-bold tracking-tight",
        sizeMap[size],
        glow !== "none" && glowMap[glow],
        glow === "cyan" && "text-neon-cyan",
        glow === "magenta" && "text-neon-magenta",
        glow === "purple" && "text-neon-purple",
        className
      )}
      {...(animate ? {
        initial: { opacity: 0, y: 20, filter: "blur(8px)" },
        whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
        viewport: { once: true },
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
      } : {})}
    >
      {children}
    </MotionTag>
  );
}

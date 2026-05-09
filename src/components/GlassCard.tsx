import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: "cyan" | "magenta" | "purple" | "none";
  hover?: boolean;
  delay?: number;
}

export default function GlassCard({ children, className, glow = "none", hover = true, delay = 0 }: GlassCardProps) {
  const glowColors = {
    cyan: "before:from-neon-cyan/20 hover:before:from-neon-cyan/30",
    magenta: "before:from-neon-magenta/20 hover:before:from-neon-magenta/30",
    purple: "before:from-neon-purple/20 hover:before:from-neon-purple/30",
    none: "",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "glass relative overflow-hidden rounded-2xl p-6 transition-all duration-500",
        "before:absolute before:inset-0 before:rounded-2xl before:opacity-0 before:transition-opacity before:duration-500 before:pointer-events-none before:bg-gradient-to-br",
        glowColors[glow],
        hover && "hover:-translate-y-1 hover:shadow-2xl hover:shadow-neon-cyan/5",
        glow !== "none" && "hover:before:opacity-100",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

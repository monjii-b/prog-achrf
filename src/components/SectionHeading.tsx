import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  glow?: "cyan" | "magenta" | "purple";
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({ title, subtitle, glow = "cyan", align = "center", className }: SectionHeadingProps) {
  const glowColors = {
    cyan: "from-neon-cyan to-neon-cyan/40",
    magenta: "from-neon-magenta to-neon-magenta/40",
    purple: "from-neon-purple to-neon-purple/40",
  };

  return (
    <motion.div
      className={cn("mb-12", align === "center" ? "text-center" : "text-left", className)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-4 mb-3 justify-center">
        <div className={cn("h-px flex-1 max-w-12 bg-gradient-to-r", glowColors[glow])} />
        <span className={cn(
          "text-xs tracking-[0.3em] uppercase font-medium",
          glow === "cyan" && "text-neon-cyan/70",
          glow === "magenta" && "text-neon-magenta/70",
          glow === "purple" && "text-neon-purple/70",
        )}>
          Le Pouvoir de l'Image
        </span>
        <div className={cn("h-px flex-1 max-w-12 bg-gradient-to-l", glowColors[glow])} />
      </div>
      <h2 className={cn(
        "text-4xl md:text-5xl font-bold tracking-tight",
        glow === "cyan" && "text-neon-cyan neon-cyan",
        glow === "magenta" && "text-neon-magenta neon-magenta",
        glow === "purple" && "text-neon-purple neon-purple",
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

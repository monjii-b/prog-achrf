import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";
import type { ReactNode, ButtonHTMLAttributes } from "react";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "cyan" | "magenta" | "purple";
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string;
  to?: string;
}

export default function NeonButton({ children, variant = "cyan", size = "md", className, href, to, ...props }: NeonButtonProps) {
  const variants = {
    cyan: "border-neon-cyan/40 text-neon-cyan hover:border-neon-cyan hover:shadow-[0_0_30px_rgba(0,229,255,0.3)] hover:bg-neon-cyan/10",
    magenta: "border-neon-magenta/40 text-neon-magenta hover:border-neon-magenta hover:shadow-[0_0_30px_rgba(255,0,200,0.3)] hover:bg-neon-magenta/10",
    purple: "border-neon-purple/40 text-neon-purple hover:border-neon-purple hover:shadow-[0_0_30px_rgba(123,47,255,0.3)] hover:bg-neon-purple/10",
  };
  const sizes = { sm: "px-4 py-2 text-sm", md: "px-6 py-3 text-base", lg: "px-8 py-4 text-lg" };

  const classes = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-full border font-medium tracking-wide transition-all duration-300 uppercase cursor-pointer select-none",
    variants[variant],
    sizes[size],
    className
  );

  if (to) {
    return (
      <Link to={to}>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className={classes}
          {...(props as any)}
        >
          {children}
        </motion.button>
      </Link>
    );
  }

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      href={href}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className={classes}
      {...(props as any)}
    >
      {children}
    </Component>
  );
}

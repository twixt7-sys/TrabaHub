import { motion } from "framer-motion";
import type { ButtonHTMLAttributes, ReactNode } from "react";

const variants = {
  primary:
    "bg-brand-600 text-white shadow-sm shadow-brand-900/20 ring-1 ring-white/15 hover:bg-brand-700 hover:shadow-md",
  secondary:
    "border border-slate-200/90 bg-white/80 text-ink-800 shadow-sm backdrop-blur-sm hover:border-brand-300/90 hover:bg-brand-50/60",
  ghost: "border border-transparent text-brand-700 hover:bg-brand-50/70",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: keyof typeof variants;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

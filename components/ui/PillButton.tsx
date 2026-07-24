"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Bouton pill de la zone Flow — .btn-p / .btn-s de la référence
 * (radius 999px, 52px de haut). Micro-enfoncement au tap.
 */
export function PillButton({
  variant = "primary",
  halo = false,
  className = "",
  children,
  ...props
}: {
  variant?: "primary" | "secondary";
  halo?: boolean;
  className?: string;
  children: ReactNode;
} & Pick<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick" | "disabled" | "aria-label">) {
  return (
    <span className="group relative inline-flex">
      {halo && (
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-3 rounded-pill opacity-0 blur-lg transition-opacity duration-300 pointer-fine:group-hover:opacity-100"
          style={{ background: "radial-gradient(closest-side, rgba(124,58,237,.4), transparent)" }}
        />
      )}
      <motion.button
        initial={false}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97, y: 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
        className={`relative flex h-13 cursor-pointer items-center justify-center rounded-pill px-8 text-[17px] font-bold tracking-tight ${
          variant === "primary" ? "bg-primary text-white" : "bg-primary-soft font-semibold text-primary-deep"
        } ${className}`}
        {...props}
      >
        {children}
      </motion.button>
    </span>
  );
}

"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Bouton « chunky » de la zone Game — reprend la physique des .ck de
 * l'app : ombre portée solide sans blur (0 5px 0) qui s'écrase quand
 * le bouton s'enfonce (translateY + réduction d'ombre, jamais de fade).
 */
type ChunkyVariant = "hp" | "water" | "neutral" | "gold" | "boss";

const variants: Record<ChunkyVariant, { background: string; color: string; shadow: string; pressed: string }> = {
  hp: { background: "#22c55e", color: "#fff", shadow: "0 5px 0 #15803d", pressed: "0 1px 0 #15803d" },
  water: { background: "#3b82f6", color: "#fff", shadow: "0 5px 0 #1d4ed8", pressed: "0 1px 0 #1d4ed8" },
  neutral: { background: "#64748b", color: "#fff", shadow: "0 5px 0 #334155", pressed: "0 1px 0 #334155" },
  gold: {
    background: "linear-gradient(180deg,#fcd34d,#fbbf24)",
    color: "#3b2000",
    shadow: "0 5px 0 #b45309",
    pressed: "0 1px 0 #b45309",
  },
  boss: {
    background: "linear-gradient(180deg,#9333ea,#7e22ce)",
    color: "#fff",
    shadow: "0 5px 0 #581c87",
    pressed: "0 1px 0 #581c87",
  },
};

export function ChunkyButton({
  variant = "hp",
  halo = false,
  className = "",
  children,
  ...props
}: {
  variant?: ChunkyVariant;
  /** Halo violet au survol — CTA principaux, desktop uniquement. */
  halo?: boolean;
  className?: string;
  children: ReactNode;
} & Pick<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick" | "disabled" | "aria-label">) {
  const v = variants[variant];
  const disabled = props.disabled ?? false;
  return (
    <span className="group relative inline-flex w-full">
      {halo && (
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-4 rounded-pill opacity-0 blur-xl transition-opacity duration-300 pointer-fine:group-hover:opacity-100"
          style={{ background: "radial-gradient(closest-side, rgba(168,85,247,.45), transparent)" }}
        />
      )}
      <motion.button
        initial={false}
        whileHover={disabled ? undefined : { y: 4, boxShadow: v.pressed }}
        whileTap={disabled ? undefined : { y: 5, boxShadow: `0 0px 0 ${v.pressed.split(" ").at(-1)}` }}
        transition={{ type: "spring", stiffness: 600, damping: 30 }}
        className={`relative flex w-full items-center justify-center gap-2 rounded-chunky border-none font-extrabold tracking-wide ${
          disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer"
        } ${className}`}
        style={{ background: v.background, color: v.color, boxShadow: v.shadow }}
        {...props}
      >
        {children}
      </motion.button>
    </span>
  );
}

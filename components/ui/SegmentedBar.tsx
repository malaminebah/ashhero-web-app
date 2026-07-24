"use client";

import { motion, type MotionValue } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

/**
 * Barre de vie segmentée — .bar + .seg de la référence : piste
 * #1d0b2b bordée de blanc translucide, remplissage en gradient,
 * segments de 20px via repeating-linear-gradient par-dessus.
 * `width` accepte une string ("62%") ou une MotionValue pour les
 * animations scroll-driven.
 */
export function SegmentedBar({
  width,
  gradient,
  className = "",
  label,
}: {
  width: string | MotionValue<string>;
  gradient: string;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`relative flex h-3.5 overflow-hidden rounded-[7px] bg-game-card-deep ${className}`}
      style={{ border: "1.5px solid var(--game-border-strong)" }}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <motion.i className="block h-full" style={{ width, background: gradient }} />
      <span aria-hidden className="bar-segments absolute inset-0 rounded-md" />
    </div>
  );
}

/** Barre XP fine — .bar-xp de la référence (gradient orange → or). */
export function XpBar({ width, className = "" }: { width: string; className?: string }) {
  return (
    <div
      className={`h-[9px] overflow-hidden rounded-[5px] bg-game-card-deep ${className}`}
      style={{ border: "1px solid var(--game-border-strong)" }}
    >
      <motion.i
        initial={{ width: 0 }}
        whileInView={{ width }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
        className="block h-full rounded-[5px]"
        style={{ background: "linear-gradient(90deg,#f59e0b,#fbbf24)" }}
      />
    </div>
  );
}

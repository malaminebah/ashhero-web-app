"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Décor de fond des arènes — s'installe DERRIÈRE la scène de combat, sans
 * jamais la toucher : aurores violettes/vertes qui dérivent lentement +
 * sol en perspective qui s'efface vers le haut + vignette. Purement
 * décoratif (aria-hidden, pointer-events-none), figé sous reduced-motion.
 */
const blobs = [
  {
    className: "-left-[15%] top-[-10%] h-[70vh] w-[70vh]",
    color: "rgba(168,85,247,0.30)",
    move: { x: [0, 60, 0], y: [0, 30, 0] },
    duration: 19,
  },
  {
    className: "right-[-15%] top-[8%] h-[55vh] w-[55vh]",
    color: "rgba(34,197,94,0.16)",
    move: { x: [0, -50, 0], y: [0, 40, 0] },
    duration: 23,
  },
  {
    className: "bottom-[-12%] left-[30%] h-[48vh] w-[48vh]",
    color: "rgba(251,191,36,0.12)",
    move: { x: [0, 42, 0], y: [0, -28, 0] },
    duration: 21,
  },
];

export function ArenaBackdrop({ vignette = true }: { vignette?: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${b.className}`}
          style={{ background: `radial-gradient(circle, ${b.color}, transparent 65%)` }}
          animate={reduceMotion ? undefined : b.move}
          transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Sol d'arène en perspective */}
      <div
        className="absolute inset-x-0 bottom-0 h-[42%] opacity-50"
        style={{
          background:
            "repeating-linear-gradient(90deg, rgba(168,85,247,.12) 0 1px, transparent 1px 58px), repeating-linear-gradient(0deg, rgba(168,85,247,.12) 0 1px, transparent 1px 58px)",
          transform: "perspective(440px) rotateX(64deg)",
          transformOrigin: "bottom",
          maskImage: "linear-gradient(to top, black, transparent)",
          WebkitMaskImage: "linear-gradient(to top, black, transparent)",
        }}
      />

      {vignette && (
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 50% 42%, transparent 45%, rgba(0,0,0,.55))" }}
        />
      )}
    </div>
  );
}

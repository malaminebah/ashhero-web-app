"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Card avec tilt 3D léger au mouvement de souris (perspective CSS +
 * springs Framer Motion). Sans effet au toucher : le tilt ne se
 * déclenche qu'aux événements souris.
 */
export function TiltCard({
  className = "",
  children,
  intensity = 4,
  lift = false,
}: {
  className?: string;
  children: ReactNode;
  /** Amplitude de rotation en degrés (plus haut = tilt plus prononcé). */
  intensity?: number;
  /** Avancée en Z + ombre dynamique au survol, pour une profondeur plus marquée (phone showcase). */
  lift?: boolean;
}) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [intensity, -intensity]), { stiffness: 250, damping: 22 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-intensity, intensity]), { stiffness: 250, damping: 22 });
  const z = useSpring(0, { stiffness: 250, damping: 22 });

  const shadowX = useSpring(useTransform(x, [0, 1], [18, -18]), { stiffness: 250, damping: 22 });
  const shadowY = useSpring(useTransform(y, [0, 1], [-14, 14]), { stiffness: 250, damping: 22 });
  const boxShadow = useMotionTemplate`${shadowX}px ${shadowY}px 44px rgba(8,0,15,0.45)`;

  return (
    <motion.div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width);
        y.set((e.clientY - rect.top) / rect.height);
      }}
      onMouseEnter={() => lift && z.set(28)}
      onMouseLeave={() => {
        x.set(0.5);
        y.set(0.5);
        if (lift) z.set(0);
      }}
      style={{
        rotateX,
        rotateY,
        z,
        transformPerspective: 900,
        boxShadow: lift ? boxShadow : undefined,
      }}
      className={`transform-gpu ${className}`}
    >
      {children}
    </motion.div>
  );
}

"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useI18n } from "@/lib/lang-context";

export function BossBar() {
  const reduceMotion = useReducedMotion();
  const { t } = useI18n();
  const toasts = [
    { min: 92, text: t.bossBar.toasts[0] },
    { min: 68, text: t.bossBar.toasts[1] },
    { min: 40, text: t.bossBar.toasts[2] },
    { min: 12, text: t.bossBar.toasts[3] },
    { min: 0, text: t.bossBar.toasts[4] },
  ];
  function stepFor(remaining: number) {
    return toasts.find((s) => remaining >= s.min) ?? toasts[toasts.length - 1];
  }
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 300, damping: 40, restDelta: 0.001 });
  const progress = reduceMotion ? scrollYProgress : smooth;

  const width = useTransform(progress, (v) => `${Math.max(0, (1 - v) * 100)}%`);
  const [label, setLabel] = useState(100);
  const [toastText, setToastText] = useState<string>(toasts[0].text);
  const [toastVisible, setToastVisible] = useState(false);
  const lastToast = useRef<string | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(progress, "change", (v) => {
    const remaining = Math.max(0, Math.round((1 - v) * 100));
    setLabel(remaining);

    if (reduceMotion) return;
    const step = stepFor(remaining);
    if (step.text !== lastToast.current) {
      lastToast.current = step.text;
      setToastText(step.text);
      setToastVisible(true);
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => setToastVisible(false), 2400);
    }
  });

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Track + fill lavande : lisible aussi bien sur les sections claires
          que sombres (le violet garde du contraste sur blanc ET noir). */}
      <div className="h-1.5 w-full" style={{ background: "rgba(139,92,246,0.16)" }}>
        <motion.div
          className="h-full"
          style={{ width, background: "linear-gradient(90deg,#7c3aed,#c4b5fd)" }}
        />
      </div>
      {/* Chip translucide → le label reste lisible quel que soit le fond. */}
      <span className="absolute right-3 top-2 rounded-full bg-black/25 px-2 py-0.5 text-[11px] font-extrabold tracking-[.5px] text-boss-pale backdrop-blur-sm">
        {t.bossBar.label} — {label}%
      </span>
      {!reduceMotion && (
        <span
          className={`absolute left-3 top-2 max-w-[55%] rounded-full bg-black/25 px-2 py-0.5 text-[11px] font-extrabold text-boss-pale backdrop-blur-sm transition-opacity duration-300 ${
            toastVisible ? "opacity-90" : "opacity-0"
          }`}
        >
          {toastText}
        </span>
      )}
    </div>
  );
}

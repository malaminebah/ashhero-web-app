"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { TiltCard } from "@/components/ui/TiltCard";
import { ArenaBackdrop } from "@/components/ui/ArenaBackdrop";
import { useI18n } from "@/lib/lang-context";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Beat = {
  screen: string;
  message: string;
};

const screens = [
  "/screens/combat-lobby.png",
  "/screens/combat.png",
  "/screens/combat.png",
  "/screens/combat.png",
  "/screens/victory.png",
] as const;

function beatIndex(progress: number): number {
  if (progress < 0.18) return 0;
  if (progress < 0.42) return 1;
  if (progress < 0.62) return 2;
  if (progress < 0.85) return 3;
  return 4;
}

export function CombatDemo() {
  const reduceMotion = useReducedMotion();
  const { t } = useI18n();
  const cd = t.combatDemo;

  const beats: Beat[] = [
    { screen: screens[0], message: cd.messages[0] },
    { screen: screens[1], message: cd.messages[1] },
    { screen: screens[2], message: cd.messages[2] },
    { screen: screens[3], message: cd.messages[3] },
    { screen: screens[4], message: cd.messages[4] },
  ];

  const wrapRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const beatRef = useRef(0);

  const [beat, setBeat] = useState(0);
  const effectiveBeat = reduceMotion ? 4 : beat;
  const b = beats[effectiveBeat];

  useEffect(() => {
    if (reduceMotion || !wrapRef.current || !pinRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrapRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: pinRef.current,
        pinSpacing: false,
        scrub: 1,
        onUpdate: (self) => {
          const idx = beatIndex(self.progress);
          if (idx !== beatRef.current) {
            beatRef.current = idx;
            setBeat(idx);
          }
        },
      });
    }, wrapRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <div ref={wrapRef} className="relative bg-game-bg" style={{ height: reduceMotion ? undefined : "400vh" }}>
      <div
        ref={pinRef}
        className="flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 py-6"
      >
        <ArenaBackdrop vignette={false} />

        <div className="relative flex w-full max-w-sm flex-col gap-5">
          <p className="text-center text-[11px] font-extrabold uppercase tracking-[2px] text-ink-2 opacity-80">
            {cd.scrollHint}
          </p>

          <TiltCard intensity={5} className="mx-auto rounded-[32px]">
            <PhoneFrame hideStatusBar className="h-[480px] w-[228px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={b.screen + effectiveBeat}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={b.screen}
                    alt={cd.screenAlts[effectiveBeat]}
                    fill
                    sizes="228px"
                    className="object-cover object-top"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </PhoneFrame>
          </TiltCard>

          <AnimatePresence mode="wait">
            <motion.p
              key={effectiveBeat}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="rounded-msg bg-game-msg px-4 py-3 text-center text-sm font-bold leading-snug text-ink"
              style={{ border: "1.5px solid rgba(124,58,237,.3)" }}
            >
              {b.message}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

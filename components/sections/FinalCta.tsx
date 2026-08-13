"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Hero } from "@/components/sprites/Sprite";
import { SplitText } from "@/components/ui/SplitText";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { ArenaBackdrop } from "@/components/ui/ArenaBackdrop";
import { useI18n } from "@/lib/lang-context";
import { EASE_IN_OUT } from "@/lib/motion";
import { WaitlistForm } from "./WaitlistForm";

export function FinalCta() {
  const reduceMotion = useReducedMotion();
  const { t } = useI18n();
  const c = t.finalCta;

  return (
    <section id="waitlist" className="relative overflow-hidden bg-section-cream px-6 py-16 text-ink md:py-24">
      <ArenaBackdrop vignette={false} />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: EASE_IN_OUT }}
        >
          <Hero pose="victory" width={140} height={175} label={c.heroLabel} />
        </motion.div>
        <SplitText
          text={c.title}
          className="mt-8 w-full text-center text-3xl font-extrabold leading-tight tracking-tight text-heading-plum sm:text-4xl lg:text-5xl"
        />
        <p className="mx-auto mt-4 max-w-lg text-base font-normal leading-relaxed text-ink-2">
          {c.body}
        </p>
        <div className="mt-9 flex w-full justify-center">
          <WaitlistForm />
        </div>
        <div className="mt-8">
          <StoreBadges />
        </div>
      </div>
    </section>
  );
}

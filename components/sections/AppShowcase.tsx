"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AppScreenshot } from "@/components/ui/AppScreenshot";
import { SplitText } from "@/components/ui/SplitText";
import { TiltCard } from "@/components/ui/TiltCard";
import { useI18n } from "@/lib/lang-context";
import { EASE_OUT } from "@/lib/motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

function Float({
  children,
  duration = 5,
  delay = 0,
  distance = 10,
}: {
  children: ReactNode;
  duration?: number;
  delay?: number;
  distance?: number;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <>{children}</>;
  return (
    <motion.div
      animate={{ y: [0, -distance, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export function AppShowcase() {
  const { t } = useI18n();
  const a = t.appShowcase;

  const phones = [
    { src: "/screens/home.png", alt: a.captions[0], tilt: "md:translate-y-6 md:-rotate-[7deg]", delay: 0, priority: false },
    { src: "/screens/combat.png", alt: a.captions[1], tilt: "z-10 md:scale-[1.12]", delay: 0.1, priority: true },
    { src: "/screens/victory.png", alt: a.captions[2], tilt: "md:translate-y-6 md:rotate-[7deg]", delay: 0.2, priority: false },
  ];

  return (
    <section className="bg-section-cream px-6 py-24 text-fg md:py-32">
      <div className="mx-auto max-w-6xl">
        <SplitText
          text={a.title}
          className="text-balance text-center text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
        />
        <p className="mx-auto mt-5 max-w-xl text-center text-lg leading-relaxed text-game-label">
          {a.subtitle}
        </p>

        <div
          className="mt-14 flex flex-wrap items-center justify-center gap-10 md:gap-4"
          style={{ perspective: 1600 }}
        >
          {phones.map((p, i) => (
            <motion.div
              key={p.src}
              {...fadeUp}
              transition={{ duration: 0.5, delay: p.delay, ease: EASE_OUT }}
              className={p.tilt}
            >
              <Float duration={4.6 + i * 0.4} delay={i * 0.2}>
                <TiltCard intensity={10} lift className="rounded-[32px]">
                  <AppScreenshot src={p.src} alt={p.alt} priority={p.priority} />
                </TiltCard>
              </Float>
              <p className="mt-4 max-w-[200px] text-center text-[13px] font-bold text-game-label">
                {p.alt}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

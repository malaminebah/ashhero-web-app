"use client";

import { motion } from "framer-motion";
import { SplitText } from "@/components/ui/SplitText";
import { useI18n } from "@/lib/lang-context";
import { EASE_OUT } from "@/lib/motion";

/** Les trois étapes de la boucle de jeu, entre le manifesto et la démo de combat. */
export function HowItWorks() {
  const { t } = useI18n();
  const h = t.howItWorks;
  return (
    <section className="bg-game-bg px-6 py-14 text-fg md:py-20">
      <div className="mx-auto max-w-6xl">
        <SplitText
          text={h.title}
          className="text-balance text-center text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
        />
        <p className="mx-auto mt-4 max-w-xl text-center text-base font-normal leading-relaxed text-game-label">
          {h.subtitle}
        </p>

        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {h.steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: EASE_OUT }}
              className="rounded-card bg-game-card p-5"
              style={{ border: "1px solid var(--game-border)" }}
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[12px] bg-game-card-deep text-sm font-extrabold text-primary">
                {s.num}
              </div>
              <h3 className="text-base font-extrabold">{s.title}</h3>
              <p className="mt-2 text-[13.5px] font-normal leading-relaxed text-game-label">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

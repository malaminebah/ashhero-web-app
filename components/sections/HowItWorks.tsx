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
    <section className="bg-game-bg px-6 py-24 text-fg md:py-32">
      <div className="mx-auto max-w-6xl">
        <SplitText
          text={h.title}
          className="text-balance text-center text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
        />
        <p className="mx-auto mt-5 max-w-xl text-center text-lg leading-relaxed text-game-label">
          {h.subtitle}
        </p>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {h.steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: EASE_OUT }}
              className="rounded-card bg-game-card p-7"
              style={{ border: "1px solid var(--game-border)" }}
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[14px] bg-game-card-deep text-sm font-extrabold text-primary">
                {s.num}
              </div>
              <h3 className="text-lg font-extrabold">{s.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-game-label">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

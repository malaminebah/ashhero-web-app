"use client";

import { motion } from "framer-motion";
import { Boss } from "@/components/sprites/Sprite";
import { SplitText } from "@/components/ui/SplitText";
import { useI18n } from "@/lib/lang-context";
import { EASE_OUT } from "@/lib/motion";

export function ManifestoV2() {
  const { t } = useI18n();
  const m = t.manifesto;
  return (
    <section className="relative overflow-hidden bg-section-cream px-6 py-16 text-fg md:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="relative mb-10 flex h-[180px] w-full items-center justify-center">
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
            className="absolute h-[300px] w-[300px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(168,85,247,.35), transparent 70%)" }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 12 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
          >
            <Boss pose="idle" width={190} height={190} label={m.bossLabel} />
          </motion.div>
        </div>

        <SplitText
          text={m.title}
          className="font-display text-balance text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-4xl lg:text-5xl"
        />
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.2, duration: 0.6, ease: EASE_OUT }}
          className="mt-6 max-w-xl text-base font-normal leading-relaxed text-game-label"
        >
          {m.bodyPre}
          <strong className="font-extrabold text-primary">{m.bossName}</strong>
          {m.bodyPost}
        </motion.p>
      </div>
    </section>
  );
}

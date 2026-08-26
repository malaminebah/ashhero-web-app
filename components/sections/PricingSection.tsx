"use client";

import { motion } from "framer-motion";
import { Icon } from "@/components/sprites/Sprite";
import { SplitText } from "@/components/ui/SplitText";
import { TiltCard } from "@/components/ui/TiltCard";
import { useI18n } from "@/lib/lang-context";
import { EASE_OUT } from "@/lib/motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.5, ease: EASE_OUT },
};

export function PricingSection() {
  const { t } = useI18n();
  const p = t.pricing;
  return (
    <section className="bg-game-bg px-6 py-24 text-fg md:py-32">
      <div className="mx-auto max-w-5xl">
        <SplitText
          text={p.title}
          className="text-balance text-center text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
        />
        <p className="mx-auto mt-5 max-w-xl text-center text-lg leading-relaxed text-game-label">
          {p.subtitle}
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <motion.div {...fadeUp}>
            <TiltCard className="h-full">
              <div
                className="flex h-full flex-col gap-5 rounded-card bg-game-card p-7"
                style={{ border: "1px solid var(--game-border)" }}
              >
                <Icon name="shield" size={32} className="text-game-label" label={p.free.name} />
                <div>
                  <h3 className="text-xl font-extrabold">{p.free.name}</h3>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-extrabold text-fg">{p.free.price}</span>
                    <span className="text-sm font-bold text-game-label">{p.free.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-game-label">{p.free.desc}</p>
                </div>
                <ul className="flex flex-1 flex-col gap-2.5 text-sm font-bold">
                  {p.free.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-hp">✓</span>
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}>
            <TiltCard intensity={7} lift className="h-full rounded-card">
              <div
                className="flex h-full flex-col gap-5 rounded-card p-7"
                style={{
                  background: "linear-gradient(160deg,#fffaed,#ffffff)",
                  border: "1px solid rgba(251,191,36,.4)",
                }}
              >
                <Icon name="crown" size={32} className="text-gold-shadow" label={p.premium.name} />
                <div>
                  <h3 className="text-xl font-extrabold text-heading-plum">
                    Wisp <span className="text-gold-shadow">Premium</span>
                  </h3>
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-lg font-bold text-game-label line-through">{p.premium.priceWas}</span>
                    <span className="font-display text-4xl font-extrabold text-gold-shadow">{p.premium.price}</span>
                    <span className="text-sm font-bold text-ink-2">{p.premium.period}</span>
                  </div>
                  <p className="mt-2 text-sm text-ink-2">
                    {p.premium.desc}{" "}
                    <span className="text-game-label line-through">{p.premium.annualPriceWas}</span>{" "}
                    <span className="font-bold text-gold-shadow">{p.premium.annualPrice}</span>
                    <span className="text-game-label"> — {p.premium.descDetail}</span>
                  </p>
                </div>
                <ul className="flex flex-1 flex-col gap-2.5 text-sm font-bold text-ink">
                  {p.premium.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-gold-shadow">✓</span>
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

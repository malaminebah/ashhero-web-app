"use client";

import type { ReactNode } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { Boss, Hero, Icon, type IconName } from "@/components/sprites/Sprite";
import { SplitText } from "@/components/ui/SplitText";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { TiltCard } from "@/components/ui/TiltCard";
import { useI18n } from "@/lib/lang-context";
import { EASE_OUT } from "@/lib/motion";

const onboardingOptions = [
  { label: "Après le café", selected: true },
  { label: "Sous le stress", selected: false },
  { label: "En soirée", selected: false },
  { label: "En voiture", selected: false },
] as const;

const moves: { label: string; icon: IconName; color: string; badge?: string }[] = [
  { label: "Respirer", icon: "lungs", color: "#22c55e" },
  { label: "Eau", icon: "drop", color: "#3b82f6" },
  { label: "Distraire", icon: "pad", color: "#64748b" },
  { label: "Spécial", icon: "lock", color: "#fbbf24", badge: "7 j" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

/** Flottement continu, décalé d'un téléphone à l'autre (device mockup vivant). */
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

/** Compteur qui s'incrémente quand l'écran victoire entre dans le viewport. */
function CountUp({ to, className }: { to: number; className?: string }) {
  const reduceMotion = useReducedMotion();
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => Math.round(v).toString());
  return (
    <motion.span
      className={className}
      viewport={{ once: true, amount: 0.6 }}
      onViewportEnter={() => {
        if (!reduceMotion) animate(value, to, { duration: 1.1, ease: EASE_OUT });
      }}
    >
      {reduceMotion ? to : text}
    </motion.span>
  );
}

export function AppShowcase() {
  const reduceMotion = useReducedMotion();
  const { t } = useI18n();
  const a = t.appShowcase;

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
          {/* Onboarding */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="md:translate-y-6 md:-rotate-[7deg]"
          >
            <Float duration={5.5} delay={0.2}>
              <TiltCard intensity={10} lift className="rounded-[32px]">
                <PhoneFrame statusColor="#2b1a55">
                  <div className="flex h-full flex-col bg-gradient-to-b from-white to-primary-soft px-4 pb-4 pt-10">
                    <div className="mb-6 text-center text-sm font-extrabold text-brand">ASHHERO</div>
                    <p className="mb-5 text-center text-[13px] font-extrabold leading-snug text-heading-plum">
                      Quand est-ce que l&apos;envie frappe le plus fort ?
                    </p>
                    <div className="flex flex-col gap-2">
                      {onboardingOptions.map((o) => (
                        <div
                          key={o.label}
                          className={`rounded-input border-[1.5px] px-3 py-2.5 text-[11px] font-bold ${
                            o.selected
                              ? "border-primary bg-primary-tint text-primary-deep"
                              : "border-border-light text-ink"
                          }`}
                        >
                          {o.label}
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto rounded-pill bg-primary py-2.5 text-center text-[12px] font-extrabold text-white">
                      Continuer
                    </div>
                  </div>
                </PhoneFrame>
              </TiltCard>
            </Float>
            <p className="mt-4 max-w-[200px] text-center text-[13px] font-bold text-game-label">
              {a.captions[0]}
            </p>
          </motion.div>

          {/* Combat */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
            className="z-10 md:scale-[1.12]"
          >
            <Float duration={4.6}>
              <TiltCard intensity={10} lift className="rounded-[32px]">
                <PhoneFrame>
                  <div className="arena-gradient flex h-full flex-col px-4 pb-4 pt-10">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <div className="mb-1 text-[9px] font-extrabold text-hp-light">ASH · Nv 7</div>
                        <div className="flex h-[7px] w-16 gap-[2px]">
                          {[0, 1, 2, 3].map((i) => (
                            <span key={i} className="flex-1 rounded-sm bg-hp" />
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="mb-1 text-[9px] font-extrabold text-boss-pale">L&apos;ENVIE</div>
                        <div className="flex h-[7px] w-16 justify-end gap-[2px]">
                          <motion.span
                            className="flex-1 rounded-sm bg-danger"
                            animate={reduceMotion ? undefined : { opacity: [1, 0.55, 1] }}
                            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                          />
                          <span className="flex-1 rounded-sm bg-danger" />
                          <span className="flex-1 rounded-sm bg-game-card-deep" />
                          <span className="flex-1 rounded-sm bg-game-card-deep" />
                        </div>
                      </div>
                    </div>

                    <div className="relative mb-3 flex flex-1 items-end justify-around">
                      <Hero pose="attack" width={58} height={70} label="Ash attaque" />
                      <Boss pose="hurt" width={62} height={62} label="L'Envie encaisse" />
                      {/* Chip de dégâts qui remonte en boucle — l'écran "joue" tout seul */}
                      {!reduceMotion && (
                        <motion.span
                          aria-hidden
                          className="absolute right-5 top-1 rounded-pill bg-water px-2 py-0.5 text-[10px] font-black text-white"
                          animate={{ opacity: [0, 1, 1, 0], y: [8, -6, -12, -18] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            repeatDelay: 1.8,
                            ease: "easeOut",
                          }}
                        >
                          -13
                        </motion.span>
                      )}
                    </div>

                    <p className="mb-3 rounded-msg bg-game-msg px-2.5 py-2 text-[9.5px] font-bold leading-snug text-boss-dark">
                      Ash a bu un grand verre d&apos;eau. Dégâts infligés à L&apos;Envie.
                    </p>

                    <div className="grid grid-cols-2 gap-1.5">
                      {moves.map((m) => (
                        <div
                          key={m.label}
                          className="relative flex flex-col items-center justify-center gap-0.5 rounded-chunky bg-game-card-deep py-2 text-[8.5px] font-extrabold"
                          style={{ color: m.color, border: "1px solid var(--game-border)" }}
                        >
                          {m.badge && (
                            <span className="absolute -top-1.5 right-0.5 rounded-pill bg-game-bg px-1 py-0.5 text-[7px] text-boss-pale">
                              {m.badge}
                            </span>
                          )}
                          <Icon name={m.icon} size={14} />
                          {m.label}
                        </div>
                      ))}
                    </div>
                  </div>
                </PhoneFrame>
              </TiltCard>
            </Float>
            <p className="mt-4 max-w-[200px] text-center text-[13px] font-bold text-game-label">
              {a.captions[1]}
            </p>
          </motion.div>

          {/* Victoire */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT }}
            className="md:translate-y-6 md:rotate-[7deg]"
          >
            <Float duration={5.2} delay={0.5}>
              <TiltCard intensity={10} lift className="rounded-[32px]">
                <PhoneFrame>
                  <div className="mesh-dark flex h-full flex-col items-center px-4 pb-4 pt-14 text-center">
                    <Hero pose="victory" width={90} height={112} label="Ash célèbre sa victoire" />
                    <CountUp
                      to={12}
                      className="mt-3 font-display text-4xl font-black leading-none text-white"
                    />
                    <div className="mt-1 text-[10px] font-extrabold uppercase tracking-[.5px] text-game-label">
                      {a.daysLabel}
                    </div>
                    <div className="mt-auto w-full rounded-card bg-game-card px-3 py-2.5 text-[11px] font-bold text-gold">
                      {a.xpBadge}
                    </div>
                  </div>
                </PhoneFrame>
              </TiltCard>
            </Float>
            <p className="mt-4 max-w-[200px] text-center text-[13px] font-bold text-game-label">
              {a.captions[2]}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

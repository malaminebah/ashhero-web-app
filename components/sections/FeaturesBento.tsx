"use client";

import { motion } from "framer-motion";
import { Boss, Icon } from "@/components/sprites/Sprite";
import { SplitText } from "@/components/ui/SplitText";
import { TiltCard } from "@/components/ui/TiltCard";
import { XpBar } from "@/components/ui/SegmentedBar";
import { useI18n } from "@/lib/lang-context";
import { EASE_OUT } from "@/lib/motion";

/** Contenus repris des frames 9, 10, 17, 18 et 20 de la référence. */
const moodWeek = [
  { height: 60, color: "#4ade80" },
  { height: 96, color: "#34d399" },
  { height: 46, color: "#f87171" },
  { height: 76, color: "#a78bfa" },
  { height: 110, color: "#4ade80" },
  { height: 126, color: "#2dd4bf" },
] as const;

const defenseIcons = [
  { icon: "shield" as const, color: "#3b82f6" },
  { icon: "lungs" as const, color: "#22c55e" },
  { icon: "lock" as const, color: "#8b7aa8", locked: true },
];

const cardBorder = { border: "1px solid var(--game-border)" };

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.5, ease: EASE_OUT },
};

export function FeaturesBento() {
  const { t } = useI18n();
  const f = t.featuresBento;
  return (
    <section className="bg-section-cream px-6 py-24 text-fg md:py-32">
      <div className="mx-auto max-w-6xl">
        <SplitText
          text={f.title}
          className="text-balance text-center text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
        />
        <p className="mx-auto mt-5 max-w-xl text-center text-lg leading-relaxed text-game-label">
          {f.subtitle}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Stats */}
          <motion.div {...fadeUp} className="md:col-span-7">
            <TiltCard className="h-full">
              <div
                className="flex h-full flex-col rounded-card p-7"
                style={{ ...cardBorder, background: "linear-gradient(180deg,#ede6f7,#fdfaf5)" }}
              >
                <span className="text-[11px] font-bold uppercase tracking-[.6px] text-game-label">
                  {f.stats.label}
                </span>
                <div className="mt-4 flex items-end gap-3">
                  <span className="text-7xl font-black leading-none tracking-[-2px] text-hp-dark">12</span>
                  <span className="pb-1 text-[15px] font-bold">{f.stats.unit}</span>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[.6px] text-game-label">{f.stats.level}</span>
                  <span className="text-[11px] font-bold uppercase tracking-[.6px] text-gold-shadow">{f.stats.xp}</span>
                </div>
                <XpBar width="57%" className="mt-2" />
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-card bg-game-card p-4" style={cardBorder}>
                    <Icon name="coin" size={18} className="text-gold-shadow" />
                    <div className="mt-2 text-[22px] font-extrabold">47 €</div>
                    <div className="text-[11px] font-bold uppercase tracking-[.6px] text-game-label">{f.stats.savedLabel}</div>
                  </div>
                  <div className="rounded-card bg-game-card p-4" style={cardBorder}>
                    <Icon name="lungs" size={18} className="text-hp-dark" />
                    <div className="mt-2 text-[22px] font-extrabold">1 240</div>
                    <div className="text-[11px] font-bold uppercase tracking-[.6px] text-game-label">
                      {f.stats.puffsLabel}
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Mood tracker */}
          <motion.div {...fadeUp} className="md:col-span-5">
            <TiltCard className="h-full">
              <div className="flex h-full flex-col rounded-card bg-game-card p-7" style={cardBorder}>
                <span className="text-[11px] font-bold uppercase tracking-[.6px] text-game-label">
                  {f.mood.label}
                </span>
                <h3 className="mt-2 text-xl font-extrabold">{f.mood.title}</h3>
                <p className="mt-1 text-sm text-game-label">{f.mood.desc}</p>
                <div className="mt-6 flex flex-1 items-end justify-between gap-2">
                  {moodWeek.map((m, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: m.height }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.6, delay: i * 0.07, ease: EASE_OUT }}
                        className="w-[26px] rounded-pill"
                        style={{ background: m.color }}
                      />
                      <span className="text-[11px] font-bold uppercase text-game-label">{f.mood.days[i]}</span>
                    </div>
                  ))}
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className="h-[34px] w-[26px] rounded-pill"
                      style={{ background: "#f3eeff", border: "1.5px dashed #c9b8ea" }}
                    />
                    <span className="text-[11px] font-bold uppercase text-fg">{f.mood.days[6]}</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Défenses */}
          <motion.div {...fadeUp} className="md:col-span-5">
            <TiltCard className="h-full">
              <div className="flex h-full flex-col gap-3 rounded-card bg-game-card p-7" style={cardBorder}>
                <span className="text-[11px] font-bold uppercase tracking-[.6px] text-game-label">
                  {f.defenses.label}
                </span>
                <h3 className="text-xl font-extrabold">{f.defenses.title}</h3>
                {f.defenses.items.map((d, i) => {
                  const meta = defenseIcons[i];
                  return (
                    <div
                      key={d.name}
                      className={`flex items-center justify-between rounded-card bg-game-card-deep px-4 py-3 ${meta.locked ? "opacity-55" : ""}`}
                      style={cardBorder}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-[12px]"
                          style={{ background: `color-mix(in srgb, ${meta.color} 15%, transparent)`, color: meta.color }}
                        >
                          <Icon name={meta.icon} size={20} className="shrink-0" />
                        </div>
                        <div>
                          <div className="text-sm font-extrabold">{d.name}</div>
                          <div className="text-[11px] font-bold uppercase tracking-[.6px] text-game-label">
                            {d.detail}
                          </div>
                        </div>
                      </div>
                      <b className="text-sm" style={{ color: meta.color }}>{d.stat}</b>
                    </div>
                  );
                })}
              </div>
            </TiltCard>
          </motion.div>

          {/* Arènes */}
          <motion.div {...fadeUp} className="md:col-span-7">
            <TiltCard className="h-full">
              <div className="flex h-full flex-col overflow-hidden rounded-card bg-game-card" style={cardBorder}>
                <div className="arena-gradient relative min-h-[180px] flex-1">
                  <span className="arena-stars" aria-hidden />
                  <div className="arena-ground absolute inset-x-0 bottom-0 h-16" aria-hidden />
                  <div className="absolute bottom-5 right-8">
                    <Boss pose="idle" width={110} height={110} label={f.arenas.arenaLabel} />
                  </div>
                  <div className="absolute left-6 top-5 text-[12px] font-extrabold uppercase tracking-[2px] text-boss-pale opacity-80">
                    {f.arenas.arenaLabel}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-extrabold">{f.arenas.title}</h3>
                  <p className="mt-1 text-sm text-game-label">{f.arenas.desc}</p>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Jalons */}
          <motion.div {...fadeUp} className="md:col-span-12">
            <TiltCard className="h-full">
              <div
                className="flex flex-col gap-6 rounded-card bg-game-card p-7 sm:flex-row sm:items-center sm:justify-between"
                style={cardBorder}
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[.6px] text-game-label">
                    {f.milestones.label}
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold">{f.milestones.title}</h3>
                  <p className="mt-1 text-sm text-game-label">{f.milestones.desc}</p>
                </div>
                <div className="flex gap-2">
                  {f.milestones.items.map((m) => (
                    <div
                      key={m}
                      className="rounded-[14px] bg-game-card px-4 py-2.5 text-center text-xs font-extrabold text-hp-dark"
                      style={{ border: "1px solid #22c55e" }}
                    >
                      {m}
                    </div>
                  ))}
                  <div
                    className="rounded-[14px] bg-game-card-deep px-4 py-2.5 text-center text-xs font-extrabold text-gold-shadow shadow-glow-gold"
                    style={{ border: "1.5px solid #fbbf24" }}
                  >
                    {f.milestones.next}
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

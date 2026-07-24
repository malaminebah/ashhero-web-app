"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Boss, Hero, Icon, type IconName } from "@/components/sprites/Sprite";
import { SegmentedBar } from "@/components/ui/SegmentedBar";
import { TiltCard } from "@/components/ui/TiltCard";
import { ArenaBackdrop } from "@/components/ui/ArenaBackdrop";
import { useI18n } from "@/lib/lang-context";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Démo Combat scroll-driven : la section est épinglée pendant ~4 écrans de
 * scroll via GSAP ScrollTrigger (pin natif, plus robuste que `position:
 * sticky` + `100vh` sur mobile Safari où la barre d'adresse dynamique fait
 * bouger le viewport). Les « beats » du combat s'enchaînent avec la
 * progression, et la barre de vie de L'Envie + le hit-shake sont pilotés
 * par GSAP (tween impératif sur refs, pas de re-render par frame).
 * Les transitions d'entrée/sortie des sprites restent en Framer Motion
 * (déclenchées par changement d'état discret `beat`, pas par la valeur de
 * scroll continue) : les deux moteurs n'animent jamais le même noeud DOM.
 */
type Beat = {
  heroPose: "idle" | "attack" | "hurt" | "breathe" | "victory";
  bossPose: "idle" | "hurt" | "attack";
  message: React.ReactNode;
  activeMove: number | null;
  heroHp: string;
  bossHp: number;
  dmg?: { text: string; on: "boss" | "hero"; color: string };
};

const beats: Beat[] = [
  {
    heroPose: "idle",
    bossPose: "idle",
    message: <>Que vas-tu faire ?</>,
    activeMove: null,
    heroHp: "85%",
    bossHp: 62,
  },
  {
    heroPose: "attack",
    bossPose: "hurt",
    message: (
      <>
        Tu utilises <span className="text-water">Eau</span> ! L&apos;Envie subit{" "}
        <b className="text-water">13 dégâts</b> !
      </>
    ),
    activeMove: 1,
    heroHp: "85%",
    bossHp: 49,
    dmg: { text: "−13", on: "boss", color: "#3b82f6" },
  },
  {
    heroPose: "hurt",
    bossPose: "attack",
    message: (
      <>
        L&apos;Envie utilise <span className="text-boss-dark">Nuage de doute</span> ! Tu subis{" "}
        <b className="text-danger">11 dégâts</b> !
      </>
    ),
    activeMove: null,
    heroHp: "71%",
    bossHp: 49,
    dmg: { text: "−11", on: "hero", color: "#ef4444" },
  },
  {
    heroPose: "breathe",
    bossPose: "idle",
    message: (
      <>
        Inspire… expire. <span className="text-hp-dark">Tiens bon, l&apos;Envie faiblit.</span>
      </>
    ),
    activeMove: 0,
    heroHp: "71%",
    bossHp: 49,
  },
  {
    heroPose: "victory",
    bossPose: "hurt",
    message: <>L&apos;Envie bat en retraite. Tu es plus fort qu&apos;elle.</>,
    activeMove: null,
    heroHp: "71%",
    bossHp: 0,
  },
];

const moves: { label: string; icon: IconName; badge?: string; variant: string; shadow: string; locked?: boolean }[] = [];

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

  const localMoves = [
    { label: cd.moves[0], icon: "lungs" as IconName, badge: "60 s", variant: "#22c55e", shadow: "#15803d" },
    { label: cd.moves[1], icon: "drop" as IconName, variant: "#3b82f6", shadow: "#1d4ed8" },
    { label: cd.moves[2], icon: "pad" as IconName, variant: "#64748b", shadow: "#334155" },
    { label: cd.moves[3], icon: "lock" as IconName, badge: "7 jours", variant: "#fbbf24", shadow: "#b45309", locked: true },
  ];
  const wrapRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const shakeRef = useRef<HTMLDivElement>(null);
  const beatRef = useRef(0);
  const hpValueRef = useRef(beats[0].bossHp);

  const [beat, setBeat] = useState(0);
  const [hpText, setHpText] = useState(beats[0].bossHp);

  // Pin + scrub : la progression du scroll pilote quel beat est actif.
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

  // Sous reduced-motion, pas de scroll-hijack : on fige sur l'issue du
  // combat (valeur dérivée au rendu, pas d'effet nécessaire).
  const effectiveBeat = reduceMotion ? 4 : beat;

  // Barre de vie du boss : tween impératif à chaque changement de beat
  // (pas de re-render par frame de scroll, seulement aux ~5 transitions).
  // setHpText n'est appelé que depuis le callback du tween GSAP, jamais
  // en synchrone dans le corps de l'effet.
  useEffect(() => {
    if (reduceMotion) return;
    const target = beats[beat].bossHp;
    const obj = { v: hpValueRef.current };
    const tween = gsap.to(obj, {
      v: target,
      duration: 0.5,
      ease: "power2.out",
      onUpdate: () => {
        hpValueRef.current = obj.v;
        setHpText(Math.round(obj.v));
      },
    });
    return () => {
      tween.kill();
    };
  }, [beat, reduceMotion]);

  // Hit-shake : feedback d'impact quand un coup part, sur un wrapper dédié
  // (jamais le noeud du TiltCard, pour ne pas entrer en conflit avec son
  // propre transform Framer).
  useEffect(() => {
    if (reduceMotion || !shakeRef.current) return;
    const dmg = beats[beat].dmg;
    if (!dmg) return;
    const dir = dmg.on === "boss" ? -1 : 1;
    gsap.fromTo(
      shakeRef.current,
      { x: 0 },
      { x: 6 * dir, duration: 0.05, repeat: 5, yoyo: true, ease: "power1.inOut", clearProps: "x" }
    );
  }, [beat, reduceMotion]);

  const b = beats[effectiveBeat];
  const victory = effectiveBeat === 4;
  const displayedHp = reduceMotion ? beats[4].bossHp : hpText;
  const bossHpWidth = `${Math.max(0, Math.round((displayedHp / 80) * 100))}%`;

  return (
    <div ref={wrapRef} className="relative bg-game-bg" style={{ height: reduceMotion ? undefined : "400vh" }}>
      <div
        ref={pinRef}
        className="flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 py-6"
      >
        <ArenaBackdrop vignette={false} />

        <div className="relative flex w-full max-w-xl flex-col gap-3">
          <p className="text-center text-[11px] font-extrabold uppercase tracking-[2px] text-ink-2 opacity-80">
            {cd.scrollHint}
          </p>

          {/* Barre du boss */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <b className="text-sm text-boss-dark">{cd.bossLabel}</b>
              <span className="text-[11px] font-bold uppercase tracking-[.6px] text-ink-2">
                {displayedHp} / 80
              </span>
            </div>
            <SegmentedBar
              width={bossHpWidth}
              gradient="linear-gradient(90deg,#7e22ce,#a855f7)"
              label={`Barre de vie de L'Envie : ${displayedHp} points sur 80`}
            />
          </div>

          {/* Arène — profondeur 3D : la caméra suit légèrement la souris */}
          <TiltCard intensity={5} className="rounded-card">
            <div ref={shakeRef} className="rounded-card">
              <div
                className="arena-gradient relative h-[300px] overflow-hidden rounded-card sm:h-[340px]"
                style={{ border: "1px solid var(--game-border)" }}
              >
                <div className="arena-stars" aria-hidden />
                <div className="arena-ground absolute inset-x-0 bottom-0 h-[86px]" aria-hidden />
                <div aria-hidden className="absolute bottom-6 left-[8%] h-6 w-[120px] rounded-[50%] bg-black/25" />
                <div aria-hidden className="absolute bottom-7 right-[6%] h-6 w-[132px] rounded-[50%] bg-black/25" />

                {/* Héros */}
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={`hero-${b.heroPose}`}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{
                      opacity: 1,
                      x: b.heroPose === "hurt" ? [-6, 6, -3, 0] : 0,
                      rotateY: b.heroPose === "attack" ? -18 : 0,
                      rotateX: b.heroPose === "hurt" ? [0, 10, -5, 0] : 0,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ transformPerspective: 700 }}
                    className="absolute bottom-8 left-[6%]"
                  >
                    <Hero pose={b.heroPose} width={116} height={141} label={`Ash en pose ${b.heroPose}`} />
                  </motion.div>
                </AnimatePresence>

                {/* Anneaux de respiration (beat 3) */}
                {effectiveBeat === 3 && (
                  <>
                    {[210, 170, 130].map((size, i) => (
                      <motion.div
                        key={size}
                        aria-hidden
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: [0.6 - i * 0.15, 0.2, 0.6 - i * 0.15], scale: [0.95, 1.05, 0.95] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                        className="absolute rounded-full border-[2.5px]"
                        style={{
                          width: size,
                          height: size,
                          left: `calc(6% + ${(210 - size) / 2}px)`,
                          bottom: 8 + (210 - size) / 2,
                          borderColor: `rgba(34,197,94,${0.6 - i * 0.17})`,
                        }}
                      />
                    ))}
                  </>
                )}

                {/* Boss */}
                <AnimatePresence mode="popLayout">
                  {victory ? (
                    <motion.div
                      key="boss-gone"
                      aria-hidden
                      initial={{ opacity: 0.8, scale: 1 }}
                      animate={{ opacity: 0, scale: 0.6, y: -20 }}
                      transition={{ duration: 0.8 }}
                      className="absolute bottom-10 right-[4%]"
                    >
                      <Boss pose="hurt" width={130} height={130} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`boss-${b.bossPose}`}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{
                        opacity: 1,
                        x: b.bossPose === "hurt" ? [6, -6, 3, 0] : 0,
                        rotateY: b.bossPose === "attack" ? 18 : 0,
                        rotateX: b.bossPose === "hurt" ? [0, -10, 5, 0] : 0,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ transformPerspective: 700 }}
                      className="absolute bottom-10 right-[4%]"
                    >
                      <Boss
                        pose={b.bossPose}
                        width={b.bossPose === "attack" ? 152 : 130}
                        height={130}
                        label={`L'Envie en pose ${b.bossPose}`}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Impacts — hitglow + chip dégâts (cf. .hitglow / .dmg) */}
                <AnimatePresence>
                  {b.dmg && (
                    <motion.div
                      key={`dmg-${effectiveBeat}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div
                        aria-hidden
                        className="pointer-events-none absolute bottom-6 h-[150px] w-[165px] rounded-full"
                        style={{
                          [b.dmg.on === "boss" ? "right" : "left"]: "2%",
                          background: `radial-gradient(circle, ${
                            b.dmg.on === "boss" ? "rgba(96,165,250,.55)" : "rgba(239,68,68,.5)"
                          }, transparent 70%)`,
                        }}
                      />
                      <motion.div
                        initial={{ y: 14, scale: 0.7 }}
                        animate={{ y: 0, scale: 1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 18 }}
                        className="absolute top-5 rounded-pill px-3 py-1 text-base font-black text-white shadow-lg"
                        style={{ [b.dmg.on === "boss" ? "right" : "left"]: "14%", background: b.dmg.color }}
                      >
                        {b.dmg.text}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bannière victoire (cf. frame 16) */}
                <AnimatePresence>
                  {victory && (
                    <motion.div
                      key="victory"
                      initial={{ opacity: 0, y: -18, scale: 0.85 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="absolute left-1/2 top-8 -translate-x-1/2 rounded-pill px-8 py-2.5 text-2xl font-black tracking-wide text-gold-ink"
                      style={{
                        background: "linear-gradient(180deg,#fcd34d,#fbbf24)",
                        boxShadow: "0 8px 24px rgba(251,191,36,.4)",
                      }}
                    >
                      {cd.victory}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </TiltCard>

          {/* Barre du héros */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <b className="text-sm text-hp-dark">{cd.heroLabel}</b>
              <span className="text-[11px] font-bold uppercase tracking-[.6px] text-ink-2">
              PV {b.heroHp === "85%" ? "68" : "57"} / 80
              </span>
            </div>
            <SegmentedBar
              width={b.heroHp}
              gradient="linear-gradient(90deg,#16a34a,#22c55e)"
              label={`Barre de vie d'Ash`}
            />
          </div>

          {/* Message de combat — .msg */}
          <AnimatePresence mode="wait">
            <motion.p
              key={effectiveBeat}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="rounded-msg bg-game-msg px-4 py-3 text-sm font-bold leading-snug text-ink"
              style={{ border: "1.5px solid rgba(124,58,237,.3)" }}
            >
              {b.message}
            </motion.p>
          </AnimatePresence>

          {/* Récompenses de victoire */}
          <AnimatePresence>
            {victory && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-between rounded-card bg-game-card px-5 py-3.5"
                style={{ border: "1px solid rgba(251,191,36,.35)" }}
              >
                <span className="flex items-center gap-2 text-[17px] font-bold text-gold-shadow">
                  <Icon name="gem" size={18} /> {cd.rewardXp}
                </span>
                <span className="flex items-center gap-2 text-[17px] font-bold text-gold-shadow">
                  <Icon name="coin" size={18} /> {cd.rewardGold}
                </span>
                <b className="text-[13px] text-hp-dark">{cd.streak}</b>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Moves — boutons chunky de l'app (état piloté par le scroll) */}
          {!victory && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {localMoves.map((m, i) => {
                const active = b.activeMove === i;
                const locked = !!m.locked;
                return (
                  <div
                    key={m.label}
                    className={`relative flex h-16 flex-col items-center justify-center gap-1 rounded-chunky text-sm font-extrabold text-white transition-[filter,box-shadow,transform] duration-200 ease-out ${
                      !active && b.activeMove !== null ? "brightness-[.55] grayscale-[.55]" : ""
                    } ${locked ? "brightness-[.55] grayscale-[.55]" : ""}`}
                    style={{
                      background: locked ? "linear-gradient(180deg,#fcd34d,#fbbf24)" : m.variant,
                      color: locked ? "#3b2000" : "#fff",
                      boxShadow: active ? `0 1px 0 ${m.shadow}` : `0 5px 0 ${m.shadow}`,
                      transform: active ? "translateY(4px)" : undefined,
                    }}
                  >
                    {m.badge && (
                      <span
                        className="absolute -top-2 right-0 rounded-pill bg-game-card-alt px-2 py-0.5 text-[9px] font-extrabold text-ink-2"
                        style={{ border: "1.5px solid var(--game-border-strong)" }}
                      >
                        {m.badge}
                      </span>
                    )}
                    <Icon name={m.icon} size={20} />
                    {m.label}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

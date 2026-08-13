"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Hero } from "@/components/sprites/Sprite";
import { PillButton } from "@/components/ui/PillButton";
import { Magnetic } from "@/components/ui/Magnetic";
import { ArenaBackdrop } from "@/components/ui/ArenaBackdrop";
import { useI18n } from "@/lib/lang-context";
import { EASE_OUT } from "@/lib/motion";

function scrollToWaitlist() {
  document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
}

export function HeroV2() {
  const reduceMotion = useReducedMotion();
  const { lang, setLang, t } = useI18n();
  const { hero } = t;

  const renderLine = (line: typeof hero.line1, offset: number) =>
    line.map((w, idx) => {
      const i = offset + idx;
      return (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className={`inline-block ${w.accent ? "text-primary" : ""}`}
              initial={reduceMotion ? false : { y: "110%" }}
              animate={{ y: 0 }}
              transition={{
                delay: 0.2 + i * 0.06,
                type: "spring",
                stiffness: 320,
                damping: 26,
              }}
            >
              {w.t}
            </motion.span>
          </span>
          {" "}
        </Fragment>
      );
    });

  return (
    <section className="relative overflow-hidden bg-flow-bg px-6 pb-16 pt-6">
      <ArenaBackdrop vignette={false} />

      {/* Nav */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="Wisp"
            width={40}
            height={40}
            priority
            className="size-[40px] rounded-full object-cover"
          />
          <span className="text-[26px] font-extrabold tracking-tight text-brand">wisp</span>
        </div>
        <button
          onClick={() => setLang(lang === "fr" ? "en" : "fr")}
          aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
          className="rounded-full cursor-pointer border border-primary/30 bg-primary-soft px-3 py-1 text-[13px] font-extrabold text-primary-deep transition-colors hover:bg-primary hover:text-white"
        >
          {lang === "fr" ? "EN" : "FR"}
        </button>
      </header>

      {/* Contenu — texte gauche / perso droite */}
      <div className="relative z-10 mx-auto mt-12 flex w-full max-w-6xl flex-col items-center gap-12 md:mt-16 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="flex max-w-xl flex-col items-center text-center md:items-start md:text-left">
          <h1 className="font-display text-[clamp(38px,5.5vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-heading-plum">
            <span className="block">{renderLine(hero.line1, 0)}</span>
            <span className="block">{renderLine(hero.line2, hero.line1.length)}</span>
          </h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6, ease: EASE_OUT }}
            className="mt-6 max-w-lg text-lg font-semibold leading-relaxed text-ink-2"
          >
            {hero.body}
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.6, ease: EASE_OUT }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Magnetic>
              <PillButton halo onClick={scrollToWaitlist}>
                {hero.cta}
              </PillButton>
            </Magnetic>
            <span className="flex h-13 items-center justify-center rounded-pill bg-primary-soft px-8 text-[15px] font-semibold text-primary-deep">
              {hero.soon}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: EASE_OUT }}
          className="relative flex h-[280px] w-[280px] shrink-0 items-center justify-center sm:h-[340px] sm:w-[340px]"
        >
          <span
            aria-hidden
            className="absolute h-full w-full rounded-full"
            style={{ background: "radial-gradient(circle, rgba(124,58,237,.22), transparent 70%)" }}
          />
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Hero pose="victory" width={300} height={380} label={t.finalCta.heroLabel} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

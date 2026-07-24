import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/sections/Footer";

/**
 * Habillage commun aux pages utilitaires (mentions légales, CGU,
 * confidentialité, FAQ) : zone Flow claire pour la lisibilité d'un
 * texte long, header minimal avec retour à l'accueil.
 */
export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-flow-bg">
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 pt-10">
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-brand">
          ashhero
        </Link>
        <Link href="/" className="text-sm font-bold text-primary hover:underline">
          ← Retour à l&apos;accueil
        </Link>
      </header>

      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <h1 className="text-balance text-3xl font-extrabold tracking-tight text-heading-plum sm:text-4xl">
          {title}
        </h1>
        <div className="mt-8 flex flex-col gap-6 text-[15px] leading-relaxed text-ink-2">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}

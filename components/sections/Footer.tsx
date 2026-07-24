"use client";

import Link from "next/link";
import { useI18n } from "@/lib/lang-context";

export function Footer() {
  const { t } = useI18n();
  const f = t.footer;
  return (
    <footer className="bg-game-bg px-6 py-10 text-fg" style={{ borderTop: "1px solid var(--game-border)" }}>
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <span className="text-xl font-extrabold tracking-tight text-brand">ashhero</span>
        <nav aria-label={f.navLabel} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {f.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-bold text-game-label transition-colors hover:text-fg"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-[13px] text-game-label">
          © {new Date().getFullYear()} AshHero — {f.copyright}
        </p>
      </div>
    </footer>
  );
}

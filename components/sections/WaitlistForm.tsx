"use client";

import { useState } from "react";
import { ChunkyButton } from "@/components/ui/ChunkyButton";
import { useI18n } from "@/lib/lang-context";

type Status = "idle" | "sending" | "success" | "error";

const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const { t } = useI18n();
  const w = t.waitlist;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setFieldError(w.emailError);
      return;
    }
    setFieldError(null);

    if (!formspreeId) {
      setStatus("error");
      return;
    }

    const gotcha = new FormData(e.currentTarget).get("_gotcha");
    if (typeof gotcha === "string" && gotcha.length > 0) {
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p
        className="rounded-msg bg-flow-surface px-5 py-4 text-center text-[15px] font-bold text-hp-dark"
        style={{ border: "1.5px solid rgba(34,197,94,.4)" }}
        role="status"
      >
        {w.success}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full max-w-md flex-col items-center gap-3">
      <div className="flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <label className="sr-only" htmlFor="waitlist-email">
          {w.label}
        </label>
        <input
          id="waitlist-email"
          type="email"
          name="email"
          autoComplete="email"
          required
          placeholder={w.placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={fieldError ? true : undefined}
          aria-describedby={fieldError ? "waitlist-error" : undefined}
          className="h-13 w-full max-w-sm shrink-0 rounded-input border-[1.5px] border-border-light bg-flow-surface px-4 text-base text-ink outline-none placeholder:text-ink-3 focus:border-boss sm:w-[280px] sm:max-w-none"
        />
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <div className="w-full max-w-sm sm:w-auto">
          <ChunkyButton type="submit" variant="hp" halo className="h-13 w-full sm:!w-52" disabled={status === "sending"}>
            {status === "sending" ? w.sending : w.button}
          </ChunkyButton>
        </div>
      </div>
      {fieldError && (
        <p id="waitlist-error" className="text-center text-sm font-bold text-danger" role="alert">
          {fieldError}
        </p>
      )}
      {status === "error" && (
        <p className="text-center text-sm font-bold text-danger" role="alert">
          {formspreeId ? w.sendError : w.notReady}
        </p>
      )}
    </form>
  );
}

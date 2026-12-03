"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { translations } from "@/infrastructure/i18n/translations";

type LoginScreenProps = {
  onSignIn: () => void;
  notice?: string;
};

export function LoginScreen({ onSignIn, notice }: LoginScreenProps) {
  const copy = translations.auth;
  const [attempt, setAttempt] = useState<"idle" | "redirecting" | "incomplete">("idle");
  const isRedirecting = attempt === "redirecting";
  const visibleNotice = attempt === "incomplete" ? copy.incomplete : notice;

  useEffect(() => {
    function restoreAttempt(event: PageTransitionEvent) {
      if (event.persisted && isRedirecting) setAttempt("incomplete");
    }
    window.addEventListener("pageshow", restoreAttempt);
    return () => window.removeEventListener("pageshow", restoreAttempt);
  }, [isRedirecting]);

  function startSignIn() {
    if (isRedirecting) return;
    setAttempt("redirecting");
    onSignIn();
  }

  return (
    <main className="grid min-h-svh grid-rows-[auto_1fr] bg-brand-neutral text-brand-primary lg:grid-cols-[1fr_1.05fr] lg:grid-rows-1">
      <section className="relative isolate flex flex-col overflow-hidden bg-brand-primary px-6 py-8 text-brand-neutral sm:px-12 lg:min-h-svh lg:p-16">
        <div className="flex items-center gap-3">
          <Image src="/brand/logo-mark.png" alt="" width={38} height={34} className="h-9 w-auto shrink-0 rounded-md bg-brand-neutral p-1" priority />
          <p className="font-heading text-xl font-semibold tracking-tight">{copy.brand}</p>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-40 -z-10 hidden size-[32rem] rounded-full border border-white/10 lg:block">
          <div className="absolute inset-12 rounded-full border border-white/10" />
          <div className="absolute inset-24 rounded-full border border-white/10" />
        </div>
      </section>

      <section aria-labelledby="login-heading" className="flex min-w-0 flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 xl:px-24">
        <div className="mx-auto w-full max-w-md">
          <p className="text-sm font-semibold text-brand-secondary">{copy.area}</p>
          <h1 id="login-heading" className="mt-2 font-heading text-3xl font-semibold tracking-tight text-brand-primary">{copy.heading}</h1>
          <p className="mt-5 text-base leading-relaxed text-brand-muted">{copy.description}</p>
          {visibleNotice && <p role="alert" className="mt-6 rounded-lg border border-brand-primary/15 bg-white p-4 text-sm leading-relaxed text-brand-primary">{visibleNotice}</p>}
          <button
            type="button"
            onClick={startSignIn}
            disabled={isRedirecting}
            aria-busy={isRedirecting}
            className="mt-10 flex min-h-14 w-full items-center justify-between gap-4 rounded-lg bg-brand-secondary px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-brand-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-secondary motion-reduce:transition-none disabled:cursor-wait disabled:opacity-75"
          >
            {copy.signIn}
            <span aria-hidden="true" className="text-xl">→</span>
          </button>
          {isRedirecting && <p role="status" className="mt-4 text-sm text-brand-muted">{copy.redirecting}</p>}
          <p className="mt-8 border-t border-brand-primary/15 pt-6 text-sm leading-relaxed text-brand-muted">{copy.accessNotice}</p>
        </div>
      </section>
    </main>
  );
}

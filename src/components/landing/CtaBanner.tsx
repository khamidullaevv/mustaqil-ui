"use client";

import { useRouter, usePathname } from "next/navigation";
import { useT } from "@/components/useT";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { localeFromPathname, withLocale } from "@/lib/locale-path";

const symbols = ["%", "∫", "A+", "Σ", "π", "✓", "100%"];

export function CtaBanner() {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);

  return (
    <section className="relative z-10 overflow-hidden py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-border bg-accent/5 p-8 md:p-12">
          {/* Static concentric ripples (cheap, no animation) */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="absolute left-1/2 top-1/2 rounded-full border border-accent/10"
                style={{
                  width: 320 + i * 180,
                  height: 320 + i * 180,
                  transform: "translate(-50%, -50%)",
                }}
              />
            ))}
          </div>

          {/* Static floating study symbols */}
          {symbols.map((sym, i) => (
            <span
              key={sym}
              aria-hidden="true"
              className="pointer-events-none absolute select-none text-[32px] font-bold text-accent/10 sm:text-[40px]"
              style={{
                top: `${14 + (i % 4) * 22}%`,
                left: `${6 + i * 13}%`,
              }}
            >
              {sym}
            </span>
          ))}

          <div className="relative z-10 flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="max-w-xl">
              <span className="inline-block rounded-full border border-border bg-card px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                {t("app.appName")}
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {t("ctaBanner.title")}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">{t("ctaBanner.subtitle")}</p>
            </div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="hidden h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-accent sm:inline-flex"
              >
                🎯
              </span>
              <Button
                variant="accent"
                size="lg"
                className="group shadow-[0_8px_24px_-10px_rgba(255,77,46,0.6)]"
                onClick={() => router.push(withLocale(locale, "/register"))}
              >
                {t("ctaBanner.cta")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

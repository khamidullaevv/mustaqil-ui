"use client";

import Link from "next/link";
import { useT } from "@/components/useT";

export function Footer() {
  const t = useT();

  return (
    <footer className="border-y border-border bg-background mt-auto">
      <div className="border-t border-border bg-background/50">
        <div className="mx-auto flex max-w-7xl flex-col justify-between px-4 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="flex items-center gap-2 mb-4 sm:mb-0">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-[10px] font-mono font-bold shadow-[0_0_12px_rgba(255,77,46,0.4)]">
              M
            </div>
            <span className="text-sm font-bold tracking-tight">Mustaqil</span>
          </div>
          <nav className="flex flex-col items-center gap-2 mb-6 sm:mb-0 sm:flex-row sm:gap-6">
            {[
              { key: "nav.test", href: "/test" },
              { key: "nav.subjects", href: "/subjects" },
              { key: "nav.howItWorks", href: "/how-it-works" },
              { key: "nav.faq", href: "/faq" },
            ].map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-accent"
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-muted-foreground">
            {t("appName")} &bull; Milliy sertifikatga tayyarlanish
          </p>
        </div>
      </div>
    </footer>
  );
}

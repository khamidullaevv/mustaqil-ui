"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/components/useT";
import { Logo } from "@/components/ui/Logo";
import { localeFromPathname, withLocale } from "@/lib/locale-path";

export function Footer() {
  const t = useT();
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const hrefFor = (href: string) => withLocale(locale, href);

  return (
    <footer className="relative z-10 mt-auto border-t border-border bg-background/80">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="flex flex-col gap-3">
          <Link href={hrefFor("/")} aria-label={t("app.appName")} className="w-fit">
            <Logo />
          </Link>
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
            Mustaqil &bull; {t("hero.eyebrow")}
          </p>
        </div>

        <nav
          className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2"
          aria-label="Footer"
        >
          {[
            { key: "nav.test", href: "/test" },
            { key: "nav.subjects", href: "/subjects" },
            { key: "nav.howItWorks", href: "/how-it-works" },
            { key: "nav.faq", href: "/faq" },
          ].map((item) => (
            <Link
              key={item.key}
              href={hrefFor(item.href)}
              className="group relative w-fit text-sm text-muted-foreground transition-colors hover:text-accent"
            >
              {t(item.key)}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <p className="text-xs text-muted-foreground md:text-right">
          © Mustaqil
        </p>
      </div>
    </footer>
  );
}

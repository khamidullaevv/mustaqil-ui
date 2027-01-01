"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useT } from "@/components/useT";
import { AnimatePresence, motion } from "framer-motion";
import { Sun, Moon, Globe, Menu, X, Check } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { localeFromPathname, stripLocale, withLocale } from "@/lib/locale-path";

const links = [
  { key: "test", labelKey: "nav.test", href: "/test" },
  { key: "subjects", labelKey: "nav.subjects", href: "/subjects" },
  { key: "howItWorks", labelKey: "nav.howItWorks", href: "/how-it-works" },
  { key: "faq", labelKey: "nav.faq", href: "/faq" },
];

const langs: { code: "en" | "ru" | "uz"; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
  { code: "uz", label: "UZ" },
];

export function Header() {
  const t = useT();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const locale = localeFromPathname(pathname);
  const restPath = stripLocale(pathname);
  const hrefFor = (href: string) => withLocale(locale, href);
  const isActive = (href: string) =>
    href === "/" ? restPath === "/" : restPath === href;

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 8));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const switchLocale = (code: string) => {
    setLangOpen(false);
    setMenuOpen(false);
    router.push(withLocale(code, restPath));
  };

  const go = (href: string) => {
    setMenuOpen(false);
    router.push(hrefFor(href));
  };

  return (
    <header className="pointer-events-none sticky top-0 z-40 w-full px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={[
          "pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-full border py-2 pl-3 pr-2 transition-[background-color,box-shadow,border-color] duration-300 sm:pl-4 sm:pr-2.5",
          scrolled
            ? "border-border bg-background/95 shadow-[0_12px_40px_-14px_rgba(11,11,11,0.35)]"
            : "border-border/70 bg-background/75 shadow-[0_6px_28px_-14px_rgba(11,11,11,0.28)]",
        ].join(" ")}
      >
        <Link
          href={hrefFor("/")}
          className="flex min-w-0 items-center gap-2 rounded-full"
          aria-label={t("app.appName")}
        >
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex lg:gap-2" aria-label="Primary">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.key}
                href={hrefFor(link.href)}
                aria-current={active ? "page" : undefined}
                className={[
                  "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-accent"
                    : "text-muted-foreground hover:text-foreground",
                ].join(" ")}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent/10"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{t(link.labelKey)}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t("app.theme")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent/10 hover:text-accent focus-visible:outline-accent md:h-9 md:w-9"
          >
            {theme === "dark" ? (
              <Sun className="h-[18px] w-[18px]" />
            ) : (
              <Moon className="h-[18px] w-[18px]" />
            )}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((p) => !p)}
              aria-label={t("app.language")}
              aria-expanded={langOpen}
              aria-haspopup="menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:border-accent hover:text-accent focus-visible:outline-accent md:h-9 md:w-9"
            >
              <Globe className="h-[18px] w-[18px]" />
            </button>
            <AnimatePresence>
              {langOpen && (
                <>
                  <button
                    type="button"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="fixed inset-0 z-30 cursor-default"
                    onClick={() => setLangOpen(false)}
                  />
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 480, damping: 32 }}
                    className="absolute right-0 z-40 mt-2 w-24 overflow-hidden rounded-2xl border border-border bg-card p-1.5 shadow-[0_18px_50px_-16px_rgba(11,11,11,0.45)]"
                  >
                    {langs.map((lang) => {
                      const active = lang.code === locale;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          role="menuitem"
                          onClick={() => switchLocale(lang.code)}
                          className={[
                            "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors",
                            active
                              ? "bg-accent/10 text-accent"
                              : "text-muted-foreground hover:bg-muted-foreground/10 hover:text-foreground",
                          ].join(" ")}
                        >
                          {lang.label}
                          {active && <Check className="h-3.5 w-3.5" />}
                        </button>
                      );
                    })}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <Button
              variant="ghost"
              size="sm"
              className="px-4"
              onClick={() => router.push(hrefFor("/login"))}
            >
              {t("app.login")}
            </Button>
            <Button
              variant="accent"
              size="sm"
              className="px-5"
              onClick={() => router.push(hrefFor("/register"))}
            >
              {t("app.register")}
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent/10 hover:text-accent focus-visible:outline-accent md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label={t("app.menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto fixed inset-0 z-50 flex flex-col bg-background/98"
            role="dialog"
            aria-modal="true"
            aria-label={t("app.menu")}
          >
            <div
              className="absolute inset-0 bg-background"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-center justify-between px-5 pt-5">
              <Logo />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={t("app.close")}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="relative z-10 mt-8 flex flex-col gap-1 px-5" aria-label="Mobile">
              {links.map((link, i) => {
                const active = isActive(link.href);
                return (
                  <motion.button
                    key={link.key}
                    type="button"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + i * 0.06, type: "spring", stiffness: 320, damping: 26 }}
                    onClick={() => go(link.href)}
                    className={[
                      "flex min-h-[52px] items-center justify-between rounded-2xl border px-5 text-left text-base font-semibold transition-colors",
                      active
                        ? "border-accent/40 bg-accent/10 text-accent"
                        : "border-border bg-card text-foreground hover:border-accent/40",
                    ].join(" ")}
                  >
                    {t(link.labelKey)}
                    <span className="font-mono text-xs text-muted-foreground">
                      0{i + 1}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32 }}
              className="relative z-10 mt-auto flex flex-col gap-4 px-5 pb-10 pt-6"
            >
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-border bg-card p-2">
                {langs.map((lang) => {
                  const active = lang.code === locale;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => switchLocale(lang.code)}
                      aria-pressed={active}
                      className={[
                        "min-h-[44px] flex-1 rounded-xl text-sm font-bold transition-all",
                        active
                          ? "bg-accent text-accent-foreground shadow-sm"
                          : "text-muted-foreground hover:bg-muted-foreground/10 hover:text-foreground",
                      ].join(" ")}
                    >
                      {lang.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border bg-card text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {t("app.theme")}
              </button>

              <div className="flex flex-col gap-2.5">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full"
                  onClick={() => go("/login")}
                >
                  {t("app.login")}
                </Button>
                <Button
                  variant="accent"
                  size="lg"
                  className="w-full"
                  onClick={() => go("/register")}
                >
                  {t("app.register")}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useT } from "@/components/useT";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import { Sun, Moon, Globe, Menu, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

const links = [
  { key: "test", labelKey: "nav.test", href: "/test" },
  { key: "subjects", labelKey: "nav.subjects", href: "/subjects" },
  { key: "howItWorks", labelKey: "nav.howItWorks", href: "/how-it-works" },
  { key: "faq", labelKey: "nav.faq", href: "/faq" },
];

const langs: { code: string; label: string }[] = [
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

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-40 w-full">
      <div
        className={[
          "border-y border-border px-4 py-3 sm:px-6 lg:px-8",
          theme === "dark"
            ? "bg-dark/80 border-dark/40"
            : "bg-background/80 border-background/60",
        ].join(" ")}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => {
              if (typeof window !== "undefined") window.scrollTo(0, 0);
            }}
          >
            <Logo className="text-accent" />
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <AnimatePresence>
              {links.map((link) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.key}
                    initial={false}
                    animate={{ scale: active ? 1 : 1 }}
                  >
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
                    >
                      {t(link.labelKey)}
                    </Link>
                    {active && (
                      <motion.div
                        className="mt-1 w-4 h-0.5 rounded-full bg-accent mx-auto"
                        layoutId="nav-indicator"
                      />
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleTheme()}
              aria-label={t("app.theme")}
              className="p-2 text-muted-foreground hover:text-accent transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <div className="relative inline-block z-20">
              <button
                onClick={() => setLangOpen((p) => !p)}
                aria-label={t("app.language")}
                aria-expanded={langOpen}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground text-[10px] uppercase font-mono transition-all hover:bg-accent hover:text-accent-foreground hover:border-accent"
              >
                <Globe className="w-3 h-3" />
              </button>
              <AnimatePresence mode="wait">
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="absolute z-30 mt-1.5 right-0 w-20 rounded-xl border border-border bg-card shadow-lg p-1 text-left"
                  >
                    {langs.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLangOpen(false);
                          router.push(`/${lang.code}${pathname}`);
                        }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-xs text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      >
                        {lang.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="px-3"
              onClick={() => router.push("/login")}
            >
              {t("app.login")}
            </Button>
            <Button
              variant="accent"
              size="sm"
              className="px-4"
              onClick={() => router.push("/register")}
            >
              {t("app.register")}
            </Button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-50 flex flex-col"
          >
            <div className="absolute inset-0 bg-background/95" />
            <div className="relative z-10 flex flex-col px-6 pt-16 pb-10 sm:px-8 lg:max-w-lg lg:mx-auto">
              <button
                onClick={() => setMenuOpen(false)}
                aria-label={t("app.close")}
                className="absolute right-6 top-6 p-2 text-muted-foreground hover:text-accent"
              >
                <X className="w-5 h-5" />
              </button>
              <nav className="mt-6 space-y-4">
                {links.map((link, i) => {
                  const active = isActive(link.href);
                  return (
                    <motion.div
                      key={link.key}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                    >
                      <button
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                          active
                            ? "bg-accent text-accent-foreground"
                            : "text-muted-foreground hover:bg-muted-foreground/5 hover:text-foreground"
                        }`}
                      >
                        <span className="text-sm font-medium">{t(link.labelKey)}</span>
                        {active && <span className="ml-auto text-[10px] font-mono">→</span>}
                      </button>
                    </motion.div>
                  );
                })}
              </nav>
              <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6">
                <button
                  onClick={() => toggleTheme()}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-accent"
                >
                  {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  {t("app.theme")}
                </button>
                <div className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground">
                  <Globe className="w-4 h-4" />
                  {t("app.language")}
                </div>
                <Link href="/login" className="text-center px-4 py-2 text-sm text-accent hover:underline">
                  {t("app.login")}
                </Link>
                <Link href="/register" className="text-center px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium">
                  {t("app.register")}
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      <button
        className="md:hidden p-2 text-muted-foreground hover:text-accent transition-colors"
        onClick={() => setMenuOpen(true)}
        aria-label="Menu"
      >
        <Menu className="w-5 h-5" />
      </button>
    </header>
  );
}

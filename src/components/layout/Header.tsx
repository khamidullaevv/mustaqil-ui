"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useT } from "@/components/useT";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import { Sun, Moon, Globe } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { Button } from "@/components/ui/Button";

const links = [
  { key: "test", labelKey: "nav.test", href: "/test" },
  { key: "subjects", labelKey: "nav.subjects", href: "/subjects" },
  { key: "howItWorks", labelKey: "nav.howItWorks", href: "/how-it-works" },
  { key: "faq", labelKey: "nav.faq", href: "/faq" },
];

export function Header() {
  const t = useT();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  const langs: { code: string; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "ru", label: "RU" },
    { code: "uz", label: "UZ" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="backdrop-blur-md border-y border-border bg-background/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => {
              if (typeof window !== "undefined") window.scrollTo(0, 0);
            }}
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-mono font-bold shadow-[0_0_12px_rgba(255,77,46,0.4)]">
              M
            </div>
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-xl font-bold tracking-tight"
            >
              Mustaqil
            </motion.span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <AnimatePresence mode="wait">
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
              aria-label={theme === "dark" ? t("app.theme") : t("app.theme")}
              className="p-2 text-muted-foreground hover:text-accent transition-colors"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <div className="relative inline-block">
              <button
                aria-label="Language"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground text-[10px] uppercase font-mono transition-all hover:bg-accent hover:text-accent-foreground hover:border-accent"
              >
                <Globe className="w-3 h-3" />
              </button>
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="absolute z-20 mt-1.5 left-1/2 -translate-x-1/2 w-20 rounded-xl border border-border bg-card shadow-lg p-1 text-left"
                >
                  {langs.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => router.push(`/${lang.code}${pathname}`)}
                      className="flex w-full items-center gap-2 px-3 py-2 text-xs text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    >
                      {lang.label}
                    </button>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
            <Link href="/login">
              <Button variant="ghost" size="sm" className="px-3">
                {t("app.login")}
              </Button>
            </Link>
            <Link href="/register">
              <Button variant="accent" size="sm" className="px-4">
                {t("app.register")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

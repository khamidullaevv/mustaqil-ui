"use client";

import { useState } from "react";
import Link from "next/link";
import { useT } from "@/components/useT";
import { useRouter, usePathname } from "next/navigation";
import { useAppToast } from "@/components/ui/Toaster";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { Mail, Lock, AlertCircle } from "lucide-react";
import { api, setToken } from "@/lib/api";
import { localeFromPathname, withLocale } from "@/lib/locale-path";

export default function LoginPage() {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const toast = useAppToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError(t("login.invalidCredentials"));
      toast.error(t("login.invalidCredentials"));
      return;
    }
    setLoading(true);
    try {
      const res = await api.login(email, password);
      setToken(res.token);
      toast.success(t("notifications.loginSuccess"));
      router.push(withLocale(locale, "/dashboard"));
    } catch {
      setError(t("login.invalidCredentials"));
      toast.error(t("login.invalidCredentials"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mx-auto max-w-xs mb-8">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground text-[11px] font-mono font-bold shadow-[0_0_12px_rgba(255,77,46,0.4)]">
            M
          </div>
          <span className="ml-2 text-xl font-bold tracking-tight text-foreground">Mustaqil</span>
        </div>
        <SectionHeader
          eyebrow={t("app.login")}
          title={t("login.title")}
          subtitle={t("login.subtitle")}
        />
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">{t("login.email")}</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("login.emailPlaceholder")}
                className="w-full h-11 rounded-xl border border-border bg-background pl-10 pr-4 text-sm text-foreground focus:border-accent focus:outline-accent focus:outline-2 transition-colors disabled:opacity-50"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">{t("login.password")}</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t("login.passwordPlaceholder")}
                className="w-full h-11 rounded-xl border border-border bg-background pl-10 pr-4 text-sm text-foreground focus:border-accent focus:outline-accent focus:outline-2 transition-colors disabled:opacity-50"
              />
            </div>
          </div>
          <Button type="submit" variant="accent" className="w-full" isLoading={loading} disabled={loading}>
            {t("login.cta")}
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            {t("login.noAccount")}{" "}
            <Link href={withLocale(locale, "/register")} className="text-accent font-medium hover:underline">
              {t("login.registerLink")}
            </Link>
          </p>
        </form>
        <p className="mt-8 text-xs text-muted-foreground text-center">
          {t("app.back")}{" "}
          <Link href={withLocale(locale, "/")} className="text-accent font-medium hover:underline">
            {t("app.home")}
          </Link>
        </p>
      </div>
    </section>
  );
}

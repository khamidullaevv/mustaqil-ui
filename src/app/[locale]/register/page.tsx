"use client";

import { useState } from "react";
import Link from "next/link";
import { useT } from "@/components/useT";
import { useRouter, usePathname } from "next/navigation";
import { useAppToast } from "@/components/ui/Toaster";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { Mail, Lock, User, AlertCircle } from "lucide-react";
import { api, setToken } from "@/lib/api";
import { localeFromPathname, withLocale } from "@/lib/locale-path";

export default function RegisterPage() {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const toast = useAppToast();
  const [data, setData] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (data.password !== data.confirm) {
      setError(t("register.passwordsDontMatch"));
      toast.error(t("register.passwordsDontMatch"));
      return;
    }
    if (!data.name || !data.email || !data.password) {
      setError(t("app.fillAllFields"));
      toast.error(t("app.fillAllFields"));
      return;
    }
    setLoading(true);
    try {
      const res = await api.register(data.name, data.password, data.email);
      setToken(res.token);
      toast.success(t("notifications.registerSuccess"));
      router.push(withLocale(locale, "/dashboard"));
    } catch {
      setError(t("register.emailExists"));
      toast.error(t("register.emailExists"));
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
          eyebrow={t("app.register")}
          title={t("register.title")}
          subtitle={t("register.subtitle")}
        />
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">{t("register.fullName")}</label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <input
                id="name"
                type="text"
                value={data.name}
                onChange={(e) => setData({ ...data, name: e.target.value })}
                placeholder={t("register.fullNamePlaceholder")}
                className="w-full h-11 rounded-xl border border-border bg-background pl-10 pr-4 text-sm text-foreground focus:border-accent focus:outline-accent focus:outline-2 transition-colors disabled:opacity-50"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">{t("register.email")}</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <input
                id="email"
                type="email"
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
                placeholder={t("register.emailPlaceholder")}
                className="w-full h-11 rounded-xl border border-border bg-background pl-10 pr-4 text-sm text-foreground focus:border-accent focus:outline-accent focus:outline-2 transition-colors disabled:opacity-50"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">{t("register.password")}</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <input
                id="password"
                type="password"
                value={data.password}
                onChange={(e) => setData({ ...data, password: e.target.value })}
                placeholder={t("register.passwordPlaceholder")}
                className="w-full h-11 rounded-xl border border-border bg-background pl-10 pr-4 text-sm text-foreground focus:border-accent focus:outline-accent focus:outline-2 transition-colors disabled:opacity-50"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">{t("register.confirmPassword")}</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <input
                id="confirm"
                type="password"
                value={data.confirm}
                onChange={(e) => setData({ ...data, confirm: e.target.value })}
                placeholder={t("register.confirmPasswordPlaceholder")}
                className="w-full h-11 rounded-xl border border-border bg-background pl-10 pr-4 text-sm text-foreground focus:border-accent focus:outline-accent focus:outline-2 transition-colors disabled:opacity-50"
              />
            </div>
          </div>
          <Button type="submit" variant="accent" className="w-full" isLoading={loading} disabled={loading}>
            {t("register.cta")}
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            {t("register.hasAccount")}{" "}
            <Link href={withLocale(locale, "/login")} className="text-accent font-medium hover:underline">
              {t("register.loginLink")}
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}

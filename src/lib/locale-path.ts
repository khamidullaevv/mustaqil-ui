import { locales, type Locale } from "@/i18n";

const LOCALE_CODES = locales as readonly string[];

/** Extract the active locale from a Next.js pathname (e.g. "/ru/test" -> "ru"). */
export function localeFromPathname(pathname: string | null | undefined): Locale {
  const segment = pathname?.split("/")[1] ?? "";
  return (LOCALE_CODES as readonly string[]).includes(segment)
    ? (segment as Locale)
    : "en";
}

/** Remove the leading locale segment: "/ru/test" -> "/test", "/en" -> "/". */
export function stripLocale(pathname: string | null | undefined): string {
  if (!pathname) return "/";
  const parts = pathname.split("/");
  if (LOCALE_CODES.includes(parts[1] ?? "")) {
    const rest = "/" + parts.slice(2).join("/");
    if (rest === "/") return "/";
    return rest.endsWith("/") ? rest.slice(0, -1) : rest;
  }
  return pathname || "/";
}

/** Prefix an in-app path with the locale: ("ru", "/test") -> "/ru/test". */
export function withLocale(locale: string, path: string): string {
  if (!path || path === "/") return `/${locale}`;
  return `/${locale}${path.startsWith("/") ? path : `/${path}`}`;
}

import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n";
import { Providers } from "@/components/Providers";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthProvider } from "@/components/AuthProvider";
import { Preloader } from "@/components/Preloader";

import en from "@/messages/en.json";
import ru from "@/messages/ru.json";
import uz from "@/messages/uz.json";

const messagesByLocale: Record<string, Record<string, unknown>> = {
  en,
  ru,
  uz,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const instant = false;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  if (!locales.includes(resolvedLocale)) {
    notFound();
  }

  return (
    <ThemeProvider>
      <Providers locale={resolvedLocale} messages={messagesByLocale[resolvedLocale]}>
        <AuthProvider>
          <Preloader />
          <Header />
          <main className="flex-1 relative z-10 min-h-[calc(100vh-4rem)]">{children}</main>
          <Footer />
        </AuthProvider>
      </Providers>
    </ThemeProvider>
  );
}

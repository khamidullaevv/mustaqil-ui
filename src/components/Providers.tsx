"use client";

import { NextIntlClientProvider } from "next-intl";
import { Toaster } from "@/components/ui/Toaster";
import { type Locale } from "@/i18n";

export function Providers({
  children,
  locale,
  messages,
}: Readonly<{
  children: React.ReactNode;
  locale: Locale;
  messages: Record<string, unknown>;
}>) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
      <Toaster />
    </NextIntlClientProvider>
  );
}

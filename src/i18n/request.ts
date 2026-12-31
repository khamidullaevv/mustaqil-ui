import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales, type Locale } from "./index";

import en from "../messages/en.json";
import ru from "../messages/ru.json";
import uz from "../messages/uz.json";

const messagesByLocale: Record<string, Record<string, unknown>> = {
  en,
  ru,
  uz,
};

export default getRequestConfig(async ({ locale }: { locale?: string }) => {
  const resolvedLocale = (locale as Locale) ?? "en";
  if (!locales.includes(resolvedLocale)) {
    notFound();
  }

  const messages = messagesByLocale[resolvedLocale];

  return {
    locale: resolvedLocale,
    messages,
  };
});

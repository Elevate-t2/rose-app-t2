import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;
  const locale = hasLocale(routing.locales, requestedLocale)
    ? requestedLocale
    : routing.defaultLocale;

  const messages = (await import(`./messages/${locale}.json`)).default;
  console.log("[i18n request]", { locale, messageKeys: Object.keys(messages) });

  return { locale, messages };
});

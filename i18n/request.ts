import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ locale }) => {
  // locale puede venir undefined en build/SSR, así que lo normalizamos
  const safeLocale = routing.locales.includes(locale as any)
    ? (locale as string)
    : routing.defaultLocale;

  return {
    locale: safeLocale,
    messages: (await import(`../messages/${safeLocale}.json`)).default
  };
});

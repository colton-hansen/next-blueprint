import { getRequestConfig } from "next-intl/server";
import { cookies, headers } from "next/headers";

export default getRequestConfig(async () => {
  const preferred = (await cookies()).get("NEXT_LOCALE")?.value;
  const language = (await headers()).get("accept-language")?.split(",")[0] ?? "";
  const locale = preferred === "ru" || preferred === "en" ? preferred : language.startsWith("ru") ? "ru" : "en";
  return { locale, messages: (await import(`../../messages/${locale}.json`)).default };
});

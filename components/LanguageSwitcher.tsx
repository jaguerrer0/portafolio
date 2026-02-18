"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { locales, type Locale } from "@/i18n/config";

function switchLocalePath(pathname: string, nextLocale: Locale) {
  const parts = pathname.split("/").filter(Boolean);

  // Si ya viene /es/... o /en/...
  if (parts.length > 0 && locales.includes(parts[0] as Locale)) {
    parts[0] = nextLocale;
    return "/" + parts.join("/");
  }

  // Si por alguna razón no trae locale (raro con localePrefix always)
  return `/${nextLocale}${pathname.startsWith("/") ? "" : "/"}${pathname}`;
}

export default function LanguageSwitcher({ label }: { label: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const current = useLocale() as Locale;

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-slate-600">{label}</span>

      <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-white">
        {locales.map((l) => {
          const active = l === current;

          return (
            <button
              key={l}
              type="button"
              onClick={() => router.push(switchLocalePath(pathname, l))}
              className={[
                "px-3 py-1.5 text-sm font-medium",
                active ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
              ].join(" ")}
            >
              {l.toUpperCase()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

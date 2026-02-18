import { useTranslations } from "next-intl";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/75 backdrop-blur">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between gap-4">
        <Link href="./" className="flex items-baseline gap-2">
          <span className="font-semibold tracking-tight text-neutral-900">José Agustín Guerrero Romero</span>
          <span className="text-xs font-medium tracking-wide text-neutral-500">Angular · .NET · Azure</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link className="text-neutral-800 hover:text-neutral-950 hover:underline" href="./projects">
            {t("projects")}
          </Link>
          <Link className="text-neutral-800 hover:text-neutral-950 hover:underline" href="./experience">
            {t("experience")}
          </Link>
          <Link className="text-neutral-800 hover:text-neutral-950 hover:underline" href="./contact">
            {t("contact")}
          </Link>
        </nav>

        <LanguageSwitcher label={t("language")} />
      </div>
    </header>
  );
}

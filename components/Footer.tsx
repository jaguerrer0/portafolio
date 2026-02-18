import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-neutral-200/80 bg-white/40">
      <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-neutral-500 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <p>{t("line1")}</p>
        {/* <p>{t("line2")}</p> */}
      </div>
    </footer>
  );
}

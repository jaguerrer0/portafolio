import { useTranslations } from "next-intl";
import Section from "@/components/Section";

export default function ContactPage() {
  const t = useTranslations("contact");

  return (
    <Section title={t("title")} subtitle={t("subtitle")}>
      <div className="rounded-2xl border border-neutral-200 bg-white p-6">
        <p className="text-neutral-700">{t("line1")}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            className="rounded-xl bg-neutral-900 text-white px-5 py-2.5 text-sm font-semibold hover:opacity-95"
            href={t("linkedinHref")}
            target="_blank"
            rel="noreferrer"
          >
            {t("ctaLinkedIn")}
          </a>
          <a
            className="rounded-xl border border-neutral-200 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
            href={t("cvHref")}
          >
            {t("ctaCV")}
          </a>
        </div>

        <div className="mt-6 text-sm text-neutral-500">
          {/* <p>{t("salaryNote")}</p> */}
        </div>
      </div>
    </Section>
  );
}

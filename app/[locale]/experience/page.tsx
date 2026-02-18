import { useTranslations } from "next-intl";
import Section from "@/components/Section";

export default function ExperiencePage() {
  const t = useTranslations("experience");

  return (
    <Section title={t("title")} subtitle={t("subtitle")}>
      <div className="grid gap-6">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <p className="font-semibold text-neutral-900">{t("role1.title")}</p>
          <p className="mt-2 text-sm text-neutral-600">{t("role1.desc")}</p>
          <ul className="mt-3 list-disc pl-5 text-neutral-700 space-y-1">
            <li>{t("role1.a")}</li>
            <li>{t("role1.b")}</li>
            <li>{t("role1.c")}</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <p className="font-semibold text-neutral-900">{t("role2.title")}</p>
          <p className="mt-2 text-sm text-neutral-600">{t("role2.desc")}</p>
          <ul className="mt-3 list-disc pl-5 text-neutral-700 space-y-1">
            <li>{t("role2.a")}</li>
            <li>{t("role2.b")}</li>
            <li>{t("role2.c")}</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

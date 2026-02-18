import { useTranslations } from "next-intl";
import Section from "@/components/Section";

export default function ProjectsPage() {
  const t = useTranslations("projects");

  return (
    <Section title={t("title")} subtitle={t("subtitle")}>
      <div className="rounded-2xl border border-neutral-200 bg-white p-6">
        <p className="text-neutral-600">{t("note")}</p>
        <ul className="mt-4 list-disc pl-5 text-neutral-700 space-y-1">
          <li>{t("b1")}</li>
          <li>{t("b2")}</li>
          <li>{t("b3")}</li>
        </ul>
      </div>
    </Section>
  );
}

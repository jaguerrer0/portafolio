import Link from "next/link";
import { useTranslations } from "next-intl";

import Badge from "@/components/Badge";
import ProjectCard, { Project } from "@/components/ProjectCard";
import Section from "@/components/Section";
import ProfileCard from "@/components/ProfileCard";

export default function HomePage() {
  const t = useTranslations("home");

  const projects: Project[] = [
    {
      title: t("p1.title"),
      tagline: t("p1.tagline"),
      stack: ["Next.js", "TypeScript", "AI", "Vercel"],
      highlights: [t("p1.h1"), t("p1.h2"), t("p1.h3")],
      architecture: [t("p1.a1"), t("p1.a2"), t("p1.a3")]
    },
    {
      title: t("p2.title"),
      tagline: t("p2.tagline"),
      stack: ["Angular", ".NET", "SQL Server", "Azure DevOps"],
      highlights: [t("p2.h1"), t("p2.h2"), t("p2.h3")],
      architecture: [t("p2.a1"), t("p2.a2"), t("p2.a3")]
    },
    {
      title: t("p3.title"),
      tagline: t("p3.tagline"),
      stack: [".NET", "ETL", "Dynamics 365", "Data Quality"],
      highlights: [t("p3.h1"), t("p3.h2"), t("p3.h3")],
      architecture: [t("p3.a1"), t("p3.a2"), t("p3.a3")]
    }
  ];

  return (
    <div>
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 pt-14 pb-4">
        <div className="grid lg:grid-cols-[1fr_440px] gap-10 items-start">
          {/* LEFT */}
          <div className="lg:rounded-3xl lg:border lg:border-neutral-200 lg:bg-white/70 lg:backdrop-blur lg:p-8">
            <div className="flex flex-wrap gap-2">
              <Badge>{t("pill1")}</Badge>
              <Badge>{t("pill2")}</Badge>
              <Badge>{t("pill3")}</Badge>
            </div>

            <h1 className="mt-5 text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950">
              {t("headline")}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-neutral-600 max-w-3xl">
              {t("summary")}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="./projects"
                className="rounded-xl bg-neutral-900 text-white px-5 py-2.5 text-sm font-semibold hover:opacity-95"
              >
                {t("ctaProjects")}
              </Link>

              <a
                href={t("cvHref")}
                className="rounded-xl border border-neutral-200 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
              >
                {t("ctaCV")}
              </a>

              <a
                href={t("linkedinHref")}
                className="rounded-xl border border-neutral-200 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
                target="_blank"
                rel="noreferrer"
              >
                {t("ctaLinkedIn")}
              </a>
            </div>

            {/* STATS */}
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                <p className="text-xs font-semibold tracking-wide text-neutral-500">
                  {t("stat1.k")}
                </p>
                <p className="mt-2 text-sm font-semibold text-neutral-900">{t("stat1.v")}</p>
              </div>
              <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                <p className="text-xs font-semibold tracking-wide text-neutral-500">
                  {t("stat2.k")}
                </p>
                <p className="mt-2 text-sm font-semibold text-neutral-900">{t("stat2.v")}</p>
              </div>
              {/* <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                <p className="text-xs font-semibold tracking-wide text-neutral-500">
                  {t("stat3.k")}
                </p>
                <p className="mt-2 text-sm font-semibold text-neutral-900">{t("stat3.v")}</p>
              </div> */}
            </div>
          </div>

          {/* RIGHT */}
          <aside className="lg:sticky lg:top-24">
            <ProfileCard
              name={t("name")}
              title={t("title")}
              location={t("location")}
              focusTitle={t("focusTitle")}
              focus={[t("focus1"), t("focus2"), t("focus3")]}
              ctaEmail={t("ctaEmail")}
              emailHref={t("emailHref")}
              ctaGitHub={t("ctaGitHub")}
              githubHref={t("githubHref")}
            />
          </aside>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <Section title={t("projectsTitle")} subtitle={t("projectsSubtitle")} tight>
        <div className="grid gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>

        <div className="mt-8">
          <Link className="text-sm font-semibold text-neutral-900 hover:underline" href="./projects">
            {t("seeAll")}
          </Link>
        </div>
      </Section>

      {/* SKILLS */}
      <Section title={t("skillsTitle")} subtitle={t("skillsSubtitle")}>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6">
            <p className="font-semibold text-neutral-900">{t("skillsFrontend")}</p>
            <p className="mt-2 text-neutral-600 text-sm">{t("skillsFrontendList")}</p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-6">
            <p className="font-semibold text-neutral-900">{t("skillsBackend")}</p>
            <p className="mt-2 text-neutral-600 text-sm">{t("skillsBackendList")}</p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-6">
            <p className="font-semibold text-neutral-900">{t("skillsCloud")}</p>
            <p className="mt-2 text-neutral-600 text-sm">{t("skillsCloudList")}</p>
          </div>
        </div>
      </Section>
    </div>
  );
}

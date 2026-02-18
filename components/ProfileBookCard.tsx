"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type Props = {
  name: string;
  title: string;
  location: string;
  focusTitle: string;
  focus: string[];
  ctaEmail: string;
  emailHref: string;
  ctaGitHub: string;
  githubHref: string;
  /* salaryNote: string; */
};

/**
 * “Book” style profile card:
 * - Right panel (cover): large photo + basic identity.
 * - Left panel (page): details that “open” to the left on hover/click.
 * - Click works for mobile; hover for desktop.
 */
export default function ProfileBookCard(props: Props) {
  const [open, setOpen] = useState(false);
  const focusItems = useMemo(() => props.focus.filter(Boolean).slice(0, 3), [props.focus]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* LEFT PAGE (opens to the left) */}
      <div
        className={[
          "absolute right-[18rem] top-0 hidden lg:block",
          "w-[22rem]",
          "origin-right transition-transform duration-300 ease-out",
          open ? "scale-x-100" : "scale-x-0"
        ].join(" ")}
        aria-hidden={!open}
      >
        <div className="h-full rounded-3xl border border-neutral-200 bg-white p-5 shadow-soft">
          <p className="text-xs font-semibold tracking-wide text-neutral-500">{props.focusTitle}</p>
          <ul className="mt-2 list-disc pl-5 text-sm text-neutral-700 space-y-1">
            {focusItems.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>

          <div className="mt-5 grid gap-2">
            <a
              className="rounded-xl bg-neutral-900 text-white px-4 py-2 text-sm font-semibold text-center hover:opacity-95"
              href={props.emailHref}
            >
              {props.ctaEmail}
            </a>
            <a
              className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 text-center hover:bg-neutral-50"
              href={props.githubHref}
              target="_blank"
              rel="noreferrer"
            >
              {props.ctaGitHub}
            </a>
          </div>

          {/* <p className="mt-4 text-xs text-neutral-500">{props.salaryNote}</p> */}
        </div>
      </div>

      {/* COVER (always visible) */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left"
        aria-expanded={open}
      >
        <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-soft">
          <div className="flex items-center gap-4">
            <div className="relative h-24 w-24 overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100">
              <Image src="/me.jpg" alt="Profile" fill className="object-cover" priority />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-neutral-950 truncate">{props.name}</p>
              <p className="text-xs text-neutral-600 truncate">{props.title}</p>
              <p className="mt-1 text-xs text-neutral-500 truncate">{props.location}</p>
            </div>

            {/* Arrow affordance */}
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden lg:inline text-xs text-neutral-400">{open ? "←" : "←"}</span>
              <span
                className={[
                  "inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700",
                  "transition-transform duration-300",
                  open ? "-translate-x-0" : "translate-x-0"
                ].join(" ")}
                aria-hidden
              >
                ←
              </span>
            </div>
          </div>

          {/* MOBILE / TABLET: details collapse under the cover */}
          <div
            className={[
              "mt-5 lg:hidden",
              "overflow-hidden transition-[max-height,opacity] duration-300 ease-out",
              open ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
            ].join(" ")}
          >
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
              <p className="text-xs font-semibold tracking-wide text-neutral-500">{props.focusTitle}</p>
              <ul className="mt-2 list-disc pl-5 text-sm text-neutral-700 space-y-1">
                {focusItems.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 grid gap-2">
              <a
                className="rounded-xl bg-neutral-900 text-white px-4 py-2 text-sm font-semibold text-center hover:opacity-95"
                href={props.emailHref}
              >
                {props.ctaEmail}
              </a>
              <a
                className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 text-center hover:bg-neutral-50"
                href={props.githubHref}
                target="_blank"
                rel="noreferrer"
              >
                {props.ctaGitHub}
              </a>
            </div>

            {/* <p className="mt-4 text-xs text-neutral-500">{props.salaryNote}</p> */}
          </div>
        </div>
      </button>
    </div>
  );
}

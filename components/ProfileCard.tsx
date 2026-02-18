import Image from "next/image";

export default function ProfileCard({
  name,
  title,
  location,
  focusTitle,
  focus,
  ctaEmail,
  emailHref,
  ctaGitHub,
  githubHref
}: {
  name: string;
  title: string;
  location: string;
  focusTitle: string;
  focus: string[];
  ctaEmail: string;
  emailHref: string;
  ctaGitHub: string;
  githubHref: string;
}) {
  return (
    <div className="rounded-3xl border border-neutral-200 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.10)] overflow-hidden">
      {/* Cover (más compacto) */}
      <div className="relative w-full h-[300px] md:h-[340px] lg:h-[374px]">
        <Image
          src="/img/yo.jpg"
          alt={name}
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />

        <div className="absolute bottom-3 left-4 right-4">
          <p className="text-white font-semibold leading-tight">{name}</p>
          <p className="text-white/90 text-xs">{title}</p>
        </div>
      </div>

      {/* Body (más compacto) */}
      <div className="p-4">
        <p className="text-[11px] text-neutral-500">{location}</p>

        {/* Enfoque (menos padding/espacio) */}
        <div className="mt-3 rounded-2xl border border-neutral-200 bg-white p-4">
          <p className="text-sm font-semibold text-neutral-900">{focusTitle}</p>
          <ul className="mt-2 list-disc pl-5 text-sm text-neutral-700 space-y-1">
            {focus.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>

        {/* Botones en 2 columnas (más pequeños) */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <a
            href={emailHref}
            className="rounded-xl bg-neutral-900 text-white px-3 py-2 text-xs font-semibold text-center hover:opacity-95"
          >
            {ctaEmail}
          </a>

          <a
            href={githubHref}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-900 text-center hover:bg-neutral-50"
          >
            {ctaGitHub}
          </a>
        </div>
      </div>
    </div>
  );
}

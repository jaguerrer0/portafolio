import Badge from "./Badge";

export type Project = {
  title: string;
  tagline: string;
  stack: string[];
  highlights: string[];
  architecture: string[];
};

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="rounded-2xl border border-neutral-200 bg-white shadow-soft p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-neutral-900">{p.title}</h3>
          <p className="mt-2 text-neutral-600">{p.tagline}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <Badge key={s}>{s}</Badge>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-neutral-900">Highlights</p>
          <ul className="mt-2 list-disc pl-5 text-neutral-700 space-y-1">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-neutral-900">Architecture</p>
          <ul className="mt-2 list-disc pl-5 text-neutral-700 space-y-1">
            {p.architecture.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

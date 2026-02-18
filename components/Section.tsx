export default function Section({
  title,
  subtitle,
  children,
  tight
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  tight?: boolean;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6">
      <div className={tight ? "py-6" : "py-12"}>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">{title}</h2>
          {subtitle ? <p className="mt-2 text-neutral-600">{subtitle}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

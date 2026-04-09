export function TrustSection({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="rounded-[2rem] border bg-card p-8 shadow-sm">
      <div className="max-w-2xl space-y-4">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </div>
    </section>
  );
}

type FlowPageCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
  className?: string;
};

export function FlowPageCard({
  eyebrow,
  title,
  description,
  children,
  className,
}: FlowPageCardProps) {
  return (
    <section className={`rounded-[1.75rem] border border-border bg-card p-5 shadow-sm sm:p-8 ${className ?? ""}`}>
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h1 className="mt-3 text-balance text-2xl font-semibold tracking-tight sm:text-[1.75rem]">{title}</h1>
      <p className="mt-3 text-pretty text-sm leading-6 text-muted-foreground">{description}</p>
      {children}
    </section>
  );
}

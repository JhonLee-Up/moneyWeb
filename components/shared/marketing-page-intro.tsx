type MarketingPageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function MarketingPageIntro({
  eyebrow,
  title,
  description,
}: MarketingPageIntroProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="max-w-2xl text-pretty text-base text-muted-foreground">{description}</p>
    </div>
  );
}

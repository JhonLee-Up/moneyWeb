import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getLocalizedPath, type Locale } from "@/lib/i18n/config";

export function HeroSection({
  dictionary,
  locale,
}: {
  dictionary: Dictionary;
  locale: Locale;
}) {
  return (
    <section className="grid gap-10 rounded-[2rem] border border-border/80 bg-white/90 p-8 shadow-sm lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
      <div className="space-y-6">
        <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground">
          {dictionary.home.badge}
        </span>
        <div className="space-y-4">
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">{dictionary.home.title}</h1>
          <p className="max-w-xl text-base leading-7 text-muted-foreground">{dictionary.home.description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={getLocalizedPath(locale, "/login")}>{dictionary.home.primaryCta}</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={getLocalizedPath(locale, "/download")}>{dictionary.home.secondaryCta}</Link>
          </Button>
        </div>
      </div>
      <div className="rounded-[1.5rem] bg-[linear-gradient(180deg,#0f3e88_0%,#194e9f_55%,#d9894a_100%)] p-6 text-primary-foreground">
        <div className="rounded-[1.25rem] bg-white/10 p-5 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.2em] text-white/80">{dictionary.home.structureTitle}</p>
          <ul className="mt-5 space-y-3 text-sm">
            {dictionary.home.structureItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

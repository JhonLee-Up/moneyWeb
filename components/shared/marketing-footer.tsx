import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getLocalizedPath, type Locale } from "@/lib/i18n/config";

export function MarketingFooter({
  dictionary,
  locale,
}: {
  dictionary: Dictionary;
  locale: Locale;
}) {
  return (
    <footer className="border-t border-border/70 bg-background/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <p>{dictionary.footer.copyright}</p>
        <div className="flex gap-4">
          <Link href={getLocalizedPath(locale, "/privacy")}>{dictionary.nav.privacy}</Link>
          <Link href={getLocalizedPath(locale, "/terms")}>{dictionary.nav.terms}</Link>
          <Link href={getLocalizedPath(locale, "/download")}>{dictionary.nav.download}</Link>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { LocaleSwitcher } from "@/components/shared/locale-switcher";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getLocalizedPath, type Locale } from "@/lib/i18n/config";

export function MarketingHeader({
  dictionary,
  locale,
}: {
  dictionary: Dictionary;
  locale: Locale;
}) {
  return (
    <header className="border-b border-border/70 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link href={getLocalizedPath(locale, "/")} className="text-lg font-semibold tracking-tight">
          MoneyKZ
        </Link>
        <nav className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground md:order-2 md:w-auto md:justify-center md:gap-6">
          <Link href={getLocalizedPath(locale, "/products")}>{dictionary.nav.products}</Link>
          <Link href={getLocalizedPath(locale, "/faq")}>{dictionary.nav.faq}</Link>
          <Link href={getLocalizedPath(locale, "/privacy")}>{dictionary.nav.privacy}</Link>
          <Link href={getLocalizedPath(locale, "/terms")}>{dictionary.nav.terms}</Link>
        </nav>
        <div className="order-2 flex max-w-full items-center gap-2 md:order-3 md:gap-3">
          <LocaleSwitcher />
          <Button asChild className="max-w-[8rem] sm:max-w-none" size="sm">
            <Link href={getLocalizedPath(locale, "/login")}>{dictionary.nav.applyNow}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

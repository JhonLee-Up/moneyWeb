"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/components/providers/i18n-provider";
import { locales, replaceLocaleInPathname, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

export function LocaleSwitcher() {
  const pathname = usePathname();
  const { locale, dictionary } = useI18n();

  const labels: Record<Locale, string> = {
    zh: dictionary.language.zh,
    ru: dictionary.language.ru,
    kk: dictionary.language.kk,
  };

  return (
    <div className="flex max-w-full flex-wrap items-center gap-1 rounded-2xl border border-border/70 bg-background/90 p-1 text-xs shadow-sm">
      <span className="px-2 text-muted-foreground">{dictionary.language.label}</span>
      {locales.map((item) => (
        <Link
          key={item}
          href={replaceLocaleInPathname(pathname, item)}
          className={cn(
            "rounded-full px-2.5 py-1 font-medium leading-5 transition-colors",
            item === locale ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted",
          )}
        >
          {labels[item]}
        </Link>
      ))}
    </div>
  );
}

import { notFound } from "next/navigation";
import { MarketingFooter } from "@/components/shared/marketing-footer";
import { MarketingHeader } from "@/components/shared/marketing-header";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";

export default async function MarketingLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);

  return (
    <div className="min-h-screen bg-marketing-shell">
      <MarketingHeader dictionary={dictionary} locale={locale} />
      <main>{children}</main>
      <MarketingFooter dictionary={dictionary} locale={locale} />
    </div>
  );
}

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
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(227,194,126,0.18),transparent_30%),linear-gradient(180deg,#fffdf8_0%,#f6f1e8_100%)]">
      <MarketingHeader dictionary={dictionary} locale={locale} />
      <main>{children}</main>
      <MarketingFooter dictionary={dictionary} locale={locale} />
    </div>
  );
}

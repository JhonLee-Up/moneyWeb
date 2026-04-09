import { HeroSection } from "@/components/marketing/hero-section";
import { ProductHighlights } from "@/components/marketing/product-highlights";
import { TrustSection } from "@/components/marketing/trust-section";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";
import { notFound } from "next/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <HeroSection dictionary={dictionary} locale={locale} />
      <ProductHighlights items={dictionary.home.highlightItems} />
      <TrustSection
        description={dictionary.home.trustDescription}
        eyebrow={dictionary.home.trustEyebrow}
        title={dictionary.home.trustTitle}
      />
    </div>
  );
}

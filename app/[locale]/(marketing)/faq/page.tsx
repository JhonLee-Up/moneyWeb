import { notFound } from "next/navigation";
import { MarketingPageIntro } from "@/components/shared/marketing-page-intro";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";

export default async function FaqPage({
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
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <MarketingPageIntro
        description={dictionary.pages.faq.description}
        eyebrow={dictionary.pages.faq.eyebrow}
        title={dictionary.pages.faq.title}
      />
      <div className="mt-8 space-y-4">
        {dictionary.pages.faq.items.map((item) => (
          <div key={item} className="rounded-2xl border bg-card p-5">
            <h2 className="text-lg font-semibold">{item}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {dictionary.pages.faq.placeholderAnswer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

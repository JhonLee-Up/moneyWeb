import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketingPageIntro } from "@/components/shared/marketing-page-intro";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocalizedPath, isLocale } from "@/lib/i18n/config";

export default async function DownloadPage({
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
        description={dictionary.pages.download.description}
        eyebrow={dictionary.pages.download.eyebrow}
        title={dictionary.pages.download.title}
      />
      <div className="mt-8 flex gap-4">
        <Button asChild>
          <Link href={getLocalizedPath(locale, "/open-app")}>{dictionary.pages.download.openApp}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={getLocalizedPath(locale, "/login")}>{dictionary.pages.download.tryWebFlow}</Link>
        </Button>
      </div>
    </div>
  );
}

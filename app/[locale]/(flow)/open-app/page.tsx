import Link from "next/link";
import { notFound } from "next/navigation";
import { FlowPageCard } from "@/components/flow/flow-page-card";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocalizedPath, isLocale } from "@/lib/i18n/config";

export default async function OpenAppPage({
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
    <FlowPageCard
      description={dictionary.flow.openApp.description}
      eyebrow={dictionary.flow.openApp.eyebrow}
      title={dictionary.flow.openApp.title}
    >
      <div className="mt-6 flex gap-3">
        <Button asChild>
          <Link href={getLocalizedPath(locale, "/download")}>{dictionary.flow.openApp.downloadApp}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={getLocalizedPath(locale, "/")}>{dictionary.flow.openApp.returnHome}</Link>
        </Button>
      </div>
    </FlowPageCard>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { FlowPageCard } from "@/components/flow/flow-page-card";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocalizedPath, isLocale } from "@/lib/i18n/config";

export default async function ResultPage({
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
      description={dictionary.flow.result.description}
      eyebrow={dictionary.flow.result.eyebrow}
      title={dictionary.flow.result.title}
    >
      <div className="mt-6 flex gap-3">
        <Button asChild>
          <Link href={getLocalizedPath(locale, "/open-app")}>{dictionary.flow.result.continue}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={getLocalizedPath(locale, "/")}>{dictionary.flow.result.backToSite}</Link>
        </Button>
      </div>
    </FlowPageCard>
  );
}

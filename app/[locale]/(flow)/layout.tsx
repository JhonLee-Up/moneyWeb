import { notFound } from "next/navigation";
import { LocaleSwitcher } from "@/components/shared/locale-switcher";
import { isLocale } from "@/lib/i18n/config";

export default async function FlowLayout({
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

  return (
    <div className="min-h-dvh bg-[#f6f7fb]">
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-4 px-safe py-6 pt-safe sm:px-6 sm:py-10">
        <div className="mb-4 flex justify-end">
          <LocaleSwitcher />
        </div>
        {children}
      </main>
    </div>
  );
}

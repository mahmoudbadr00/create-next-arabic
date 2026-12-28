import { notFound } from "next/navigation";

import Link from "@/components/i18n/Link";
import { isLocale } from "@/lib/i18n/config";
import { getTranslate } from "@/lib/i18n/server";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getTranslate(locale);

  return (
    <div className="max-w-2xl py-12">
      <h1 className="text-4xl font-bold leading-tight">{t("Your app is ready.")}</h1>
      <p className="mt-4 text-lg text-muted">
        {t("Start by editing this page.")}{" "}
        <code dir="ltr" className="inline-block rounded bg-surface px-2 text-base text-ink">
          src/app/[locale]/page.tsx
        </code>
      </p>
      <Link href="/customers" className="mt-8 inline-block font-medium text-brand underline underline-offset-4">
        {t("Open the customers example")}
      </Link>
    </div>
  );
}

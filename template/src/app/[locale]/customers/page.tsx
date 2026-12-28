import type { Metadata } from "next";

import CustomersScreen from "@/features/customers/components/CustomersScreen";
import { defaultLocale, isLocale } from "@/lib/i18n/config";
import { getTranslate } from "@/lib/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: getTranslate(isLocale(locale) ? locale : defaultLocale)("Customers") };
}

export default function CustomersPage() {
  return <CustomersScreen />;
}

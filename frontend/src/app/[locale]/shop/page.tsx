import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/i18n";

// The store now lives on the home page. Old /shop links (and ?q= searches) keep working.
export default async function Shop({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const sp = await searchParams;
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) if (typeof v === "string") qs.set(k, v);
  redirect(`/${locale}${qs.toString() ? `?${qs}` : ""}`);
}

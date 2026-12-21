"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { SHOP_TEXT } from "./shop/text";

// Honest notice: the site only stores your cart and language in the browser. Both buttons have equal weight.
export default function CookieNotice({ locale }: { locale: Locale }) {
  const [show, setShow] = useState(false);
  const t = SHOP_TEXT[locale].cookie;
  useEffect(() => { try { if (!localStorage.getItem("luxora_cookie")) setShow(true); } catch { /* storage blocked */ } }, []);
  if (!show) return null;
  const close = (v: string) => { try { localStorage.setItem("luxora_cookie", v); } catch { /* ignore */ } setShow(false); };
  return (
    <div role="region" aria-label="Cookies" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-2xl border border-line bg-surface p-4 shadow-[var(--shadow)] sm:bottom-5">
      <p className="text-sm leading-6 text-fg">{t.text} <Link href={`/${locale}/about`} className="font-bold text-accent underline">{t.more}</Link></p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => close("essential")} className="btn-ghost !h-10 flex-1 justify-center !px-4 text-sm">{t.decline}</button>
        <button type="button" onClick={() => close("all")} className="btn-primary !h-10 flex-1 justify-center !px-4 text-sm">{t.accept}</button>
      </div>
    </div>
  );
}

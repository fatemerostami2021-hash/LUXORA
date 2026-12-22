"use client";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { Flag, LANG_NAMES } from "./Flags";

const ORDER: Locale[] = ["fa", "en", "ar"];

// Three flag buttons. Plain <a> (full page load) so <html lang/dir> and animations reset cleanly.
export default function LangFlags({ locale, size = 28, className = "" }: { locale: Locale; size?: number; className?: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const rest = pathname.replace(/^\/(en|fa|ar)(?=\/|$)/, "") || "";
  return (
    <div className={`flex items-center gap-1.5 ${className}`} role="group" aria-label="Language">
      {ORDER.map((l) => (
        <a key={l} href={`/${l}${rest}${typeof window !== "undefined" ? window.location.search : ""}`} hrefLang={l} lang={l} aria-label={LANG_NAMES[l]} title={LANG_NAMES[l]} aria-current={l === locale ? "true" : undefined}
          className={`grid place-items-center rounded-full p-0.5 transition-transform hover:-translate-y-0.5 hover:scale-110 ${l === locale ? "ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--bg)]" : "opacity-70 hover:opacity-100"}`}>
          <Flag locale={l} size={size} />
        </a>
      ))}
    </div>
  );
}

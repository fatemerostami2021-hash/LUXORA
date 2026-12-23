"use client";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { Flag, LANG_NAMES } from "./Flags";

const ORDER: Locale[] = ["fa", "en", "ar"];
const SUB: Record<Locale, string> = { fa: "Persian", en: "English (international)", ar: "Arabic" };

// Clear language chooser: big flag + the language written in its own script + a check on the current one.
export default function LangList({ locale, onPick }: { locale: Locale; onPick?: () => void }) {
  const pathname = usePathname() ?? `/${locale}`;
  const rest = pathname.replace(/^\/(en|fa|ar)(?=\/|$)/, "") || "";
  const search = typeof window !== "undefined" ? window.location.search + window.location.hash : "";
  return (
    <ul className="flex flex-col gap-2" role="listbox" aria-label="Language">
      {ORDER.map((l) => {
        const on = l === locale;
        return (
          <li key={l} role="option" aria-selected={on}>
            <a href={`/${l}${rest}${search}`} hrefLang={l} lang={l} onClick={onPick} dir={l === "en" ? "ltr" : "rtl"}
              className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 transition-colors ${on ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-line hover:bg-[var(--accent-soft)]"}`}>
              <Flag locale={l} size={40} />
              <span className="flex-1 text-start"><span className="block text-lg font-extrabold leading-6 text-fg">{LANG_NAMES[l]}</span><span className="block text-sm font-semibold leading-5 text-muted" dir="ltr">{SUB[l]}</span></span>
              {on && <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

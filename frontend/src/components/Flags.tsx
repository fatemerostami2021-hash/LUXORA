import { useId } from "react";
import type { Locale } from "@/lib/i18n";

// Inline SVG flags (emoji flags do not render on Windows). English = UK, Persian = Iran, Arabic = UAE.
export function Flag({ locale, size = 26 }: { locale: Locale; size?: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const cid = `c-${locale}-${uid}`;
  const common = { width: size, height: size, viewBox: "0 0 32 32", "aria-hidden": true as const };
  const clip = <clipPath id={cid}><circle cx="16" cy="16" r="15" /></clipPath>;
  if (locale === "fa")
    return (
      <svg {...common}>{clip}<g clipPath={`url(#${cid})`}>
        <rect width="32" height="11" y="0" fill="#239f40" /><rect width="32" height="10" y="11" fill="#fff" /><rect width="32" height="11" y="21" fill="#da0000" />
        <path d="M16 11.6c-2.5 0-4.4 1.9-4.4 4.4s1.9 4.4 4.4 4.4c.9 0 1.7-.3 2.4-.7-1.8-.1-3.4-1.6-3.4-3.700s1.500-3.600 3.400-3.700c-.7-.4-1.500-.7-2.400-.7Z" fill="#da0000" />
      </g><circle cx="16" cy="16" r="15" fill="none" stroke="rgba(0,0,0,.18)" /></svg>
    );
  if (locale === "ar")
    return (
      <svg {...common}>{clip}<g clipPath={`url(#${cid})`}>
        <rect width="32" height="11" y="0" fill="#00732f" /><rect width="32" height="10" y="11" fill="#fff" /><rect width="32" height="11" y="21" fill="#000" /><rect width="11" height="32" fill="#ff0000" />
      </g><circle cx="16" cy="16" r="15" fill="none" stroke="rgba(0,0,0,.18)" /></svg>
    );
  return (
    <svg {...common}>{clip}<g clipPath={`url(#${cid})`}>
      <rect width="32" height="32" fill="#012169" />
      <path d="M0 0 32 32M32 0 0 32" stroke="#fff" strokeWidth="6" /><path d="M0 0 32 32M32 0 0 32" stroke="#c8102e" strokeWidth="2.400" />
      <path d="M16 0v32M0 16h32" stroke="#fff" strokeWidth="10" /><path d="M16 0v32M0 16h32" stroke="#c8102e" strokeWidth="6" />
    </g><circle cx="16" cy="16" r="15" fill="none" stroke="rgba(0,0,0,.18)" /></svg>
  );
}

export const LANG_NAMES: Record<Locale, string> = { fa: "فارسی", en: "English", ar: "العربية" };

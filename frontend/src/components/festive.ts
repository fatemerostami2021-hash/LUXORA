"use client";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

// New Year 2027 campaign window. Outside these dates the splash, snow and top-bar greeting switch themselves off.
export const FESTIVE_FROM = new Date("2026-12-15T00:00:00");
export const FESTIVE_TO = new Date("2027-01-20T23:59:59");
export const isFestiveNow = () => { const n = new Date(); return n >= FESTIVE_FROM && n <= FESTIVE_TO; };

export function useFestive() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(isFestiveNow()), []);
  return on;
}

export const GREETING: Record<Locale, { top: string; title: string; year: string; sub: string; enter: string }> = {
  fa: { top: "سال نو مبارک ۲۰۲۷", title: "سال نو مبارک", year: "۲۰۲۷", sub: "سالی پر از زیبایی، شادی و درخشش برایتان آرزو می‌کنیم", enter: "ورود به فروشگاه" },
  en: { top: "Happy New Year 2027", title: "Happy New Year", year: "2027", sub: "Wishing you a year full of beauty, joy and glow", enter: "Enter the shop" },
  ar: { top: "كل عام وأنتم بخير 2027", title: "كل عام وأنتم بخير", year: "2027", sub: "نتمنى لكم عاماً مليئاً بالجمال والفرح والإشراق", enter: "ادخلي المتجر" },
};

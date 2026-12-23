import type { Locale } from "@/lib/i18n";
export const BAR_TEXT: Record<Locale, { shop: string; filters: string; language: string; pickLanguage: string; cart: string; top: string; inCart: string; addedToast: string; viewCart: string; items: (n: number) => string }> = {
  fa: { shop: "فروشگاه", filters: "فیلتر", language: "زبان", pickLanguage: "زبان سایت را انتخاب کن", cart: "سبد خرید", top: "بالا", inCart: "در سبد شما", addedToast: "به سبد خرید اضافه شد", viewCart: "مشاهده سبد", items: (n) => `${n.toLocaleString("fa-IR")} کالا` },
  en: { shop: "Shop", filters: "Filters", language: "Language", pickLanguage: "Choose your language", cart: "Cart", top: "Top", inCart: "In your cart", addedToast: "Added to your cart", viewCart: "View cart", items: (n) => `${n} item${n === 1 ? "" : "s"}` },
  ar: { shop: "المتجر", filters: "الفلاتر", language: "اللغة", pickLanguage: "اختاري لغة الموقع", cart: "السلة", top: "للأعلى", inCart: "في سلتك", addedToast: "أُضيف إلى السلة", viewCart: "عرض السلة", items: (n) => `${n} منتج` },
};

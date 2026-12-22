import type { Locale } from "@/lib/i18n";
import { shopCategories, shopProducts } from "@/data/shop";
import { nameOf } from "./lib";

export const SEO = {
  fa: {
    heroKeywords: "لوازم آرایشی، براش و مراقبت پوست", blockTitle: "خرید آنلاین لوازم آرایشی از لوکسورا",
    blockText: "لوکسورا یک فروشگاه آنلاین آرایشی و مراقبت پوست است: رژ لب و برق لب، ریمل و پالت سایه، محصولات ابرو، کرم‌پودر و کانسیلر، براش و پد آرایشی، لاک و عطر. هر محصول صفحه‌ی جدا، رنگ‌های موجود و محصولات مشابه دارد.",
    cats: "دسته‌بندی‌های فروشگاه", faqTitle: "سؤالات پرتکرار",
    faq: [
      ["در فروشگاه لوکسورا چه محصولاتی پیدا می‌کنم؟", "رژ لب و برق لب، ریمل و پالت سایه، محصولات ابرو، کرم‌پودر و کانسیلر، براش و پد آرایشی، محصولات مراقبت پوست، لاک و عطر."],
      ["چطور محصول مناسب را سریع پیدا کنم؟", "از جستجوی بزرگ بالای صفحه و فیلتر دسته‌بندی، برند، قیمت، رنگ و امتیاز استفاده کن و نتیجه را بر اساس پرفروش‌ترین، جدیدترین یا ارزان‌ترین مرتب کن."],
      ["به کجاها ارسال می‌کنید؟", "ارسال به عمان، امارات، آمریکا و ایران انجام می‌شود."],
    ],
    intro: (c: string, n: number, b: string) => `${c} در لوکسورا: ${n} محصول از برندهایی مثل ${b}. با فیلتر برند، قیمت و رنگ، سریع محصول مناسب را پیدا کن.`, all: "مشاهده در فروشگاه با فیلتر", title: (c: string) => `خرید آنلاین ${c}`,
  },
  en: {
    heroKeywords: "Makeup, brushes & skincare", blockTitle: "Shop makeup and skincare online at LUXORA",
    blockText: "LUXORA is an online beauty store: lipsticks and glosses, mascara and eyeshadow palettes, brow products, foundation and concealer, brushes and sponges, nail polish and perfume. Every product has its own page with shades and similar items.",
    cats: "Shop by category", faqTitle: "Frequently asked questions",
    faq: [
      ["What can I buy at LUXORA?", "Lipsticks and glosses, mascara and eyeshadow palettes, brow products, foundation and concealer, brushes and sponges, skincare, nail polish and perfume."],
      ["How do I find the right product quickly?", "Use the big search box and filter by category, brand, price, colour and rating, then sort by best selling, newest or lowest price."],
      ["Where do you ship?", "We ship to Oman, the UAE, the USA and Iran."],
    ],
    intro: (c: string, n: number, b: string) => `${c} at LUXORA: ${n} products from brands such as ${b}. Filter by brand, price and colour to find the right one fast.`, all: "Open in the shop with filters", title: (c: string) => `Buy ${c} online`,
  },
  ar: {
    heroKeywords: "المكياج والفرش والعناية بالبشرة", blockTitle: "تسوقي المكياج والعناية بالبشرة أونلاين من لوكسورا",
    blockText: "لوكسورا متجر إلكتروني للجمال: أحمر شفاه وملمّع، ماسكارا وباليت ظلال، منتجات الحواجب، كريم أساس وكونسيلر، فرش وإسفنجات، طلاء أظافر وعطور. لكل منتج صفحة خاصة بالألوان والمنتجات المشابهة.",
    cats: "تسوقي حسب الفئة", faqTitle: "الأسئلة الشائعة",
    faq: [
      ["ماذا يمكنني شراؤه من لوكسورا؟", "أحمر شفاه وملمّع، ماسكارا وباليت ظلال، منتجات الحواجب، كريم أساس وكونسيلر، فرش وإسفنجات، عناية بالبشرة، طلاء أظافر وعطور."],
      ["كيف أجد المنتج المناسب بسرعة؟", "استخدمي مربع البحث الكبير وصفّي حسب الفئة والعلامة والسعر واللون والتقييم، ثم رتّبي حسب الأكثر مبيعاً أو الأحدث أو الأقل سعراً."],
      ["إلى أين تشحنون؟", "نشحن إلى عُمان والإمارات وأمريكا وإيران."],
    ],
    intro: (c: string, n: number, b: string) => `${c} في لوكسورا: ${n} منتج من علامات مثل ${b}. صفّي حسب العلامة والسعر واللون لتجدي المناسب بسرعة.`, all: "افتحي في المتجر مع الفلاتر", title: (c: string) => `اشتري ${c} أونلاين`,
  },
} as const;

export function categoryIntro(id: string, locale: Locale) {
  const c = shopCategories.find((x) => x.id === id)!;
  const list = shopProducts.filter((p) => p.category === id);
  const brands = Array.from(new Set(list.map((p) => p.brand))).slice(0, 3).join(locale === "en" ? ", " : "، ");
  return { label: c[locale], count: list.length, text: SEO[locale].intro(c[locale], list.length, brands), top: list.slice(0, 3).map((p) => nameOf(p, locale)) };
}

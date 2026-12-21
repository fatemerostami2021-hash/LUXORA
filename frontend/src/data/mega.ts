import type { Locale } from "@/lib/i18n";

export type MegaGroup = { title: string; cat: string; items: string[] };
export type MegaFilter = { label: string; qs: string };
export type MegaData = {
  groups: MegaGroup[];
  filtersTitle: string;
  filters: MegaFilter[];
  featuredTitle: string;
  featuredText: string;
  featuredCta: string;
  searchPlaceholder: string;
  searchTitle: string;
  searchHint: string;
  noResults: string;
  popular: string;
};

// Items are search words that really appear in product names, so every link lands on results.
export const MEGA: Record<Locale, MegaData> = {
  en: {
    groups: [
      { title: "Lips", cat: "lips", items: ["Lipstick", "Gloss", "Lip oil", "Liquid matte", "Lip stain"] },
      { title: "Eyes & brows", cat: "eyes", items: ["Mascara", "Eyeliner", "Eyeshadow palette", "Brow gel", "Brow pencil"] },
      { title: "Face", cat: "face", items: ["Foundation", "Concealer", "Powder", "Blush", "Highlighter"] },
      { title: "Brushes & tools", cat: "tools", items: ["Brush", "Brush set", "Sponge"] },
      { title: "Skincare & scent", cat: "skincare", items: ["Serum", "Cream", "Sunscreen", "Perfume", "Nail polish"] },
    ],
    filtersTitle: "Quick filters",
    filters: [
      { label: "On sale", qs: "deal=1" }, { label: "New arrivals", qs: "new=1" }, { label: "Best sellers", qs: "sort=popular" },
      { label: "Gift sets", qs: "cat=sets" }, { label: "In stock", qs: "stock=1" }, { label: "Top rated", qs: "rating=4.5" },
    ],
    featuredTitle: "Find your shade",
    featuredText: "Makeup, skincare and tools in one place, with filters that get you to the right product fast.",
    featuredCta: "Shop everything",
    searchPlaceholder: "Search products, brands, categories…",
    searchTitle: "Search LUXORA",
    searchHint: "Press Enter to search the shop",
    noResults: "Nothing found. Try another word.",
    popular: "Popular searches",
  },
  fa: {
    groups: [
      { title: "لب", cat: "lips", items: ["رژ لب", "برق لب", "روغن لب", "مایع", "تینت"] },
      { title: "چشم و ابرو", cat: "eyes", items: ["ریمل", "مداد چشم", "پالت سایه", "ژل ابرو", "مداد ابرو"] },
      { title: "صورت", cat: "face", items: ["کرم پودر", "کانسیلر", "پودر", "رژگونه", "هایلایتر"] },
      { title: "براش و ابزار", cat: "tools", items: ["براش", "ست براش", "پد آرایشی"] },
      { title: "پوست و عطر", cat: "skincare", items: ["سرم", "کرم", "ضدآفتاب", "عطر", "لاک"] },
    ],
    filtersTitle: "فیلتر سریع",
    filters: [
      { label: "تخفیف‌دارها", qs: "deal=1" }, { label: "تازه‌ها", qs: "new=1" }, { label: "پرفروش‌ها", qs: "sort=popular" },
      { label: "ست و هدیه", qs: "cat=sets" }, { label: "فقط موجودها", qs: "stock=1" }, { label: "امتیاز بالا", qs: "rating=4.5" },
    ],
    featuredTitle: "رنگ مخصوص خودت را پیدا کن",
    featuredText: "آرایش، مراقبت پوست و ابزار در یک جا؛ با فیلترهایی که سریع به محصول درست می‌رسانند.",
    featuredCta: "مشاهده همه محصولات",
    searchPlaceholder: "جستجوی محصول، برند، دسته‌بندی…",
    searchTitle: "جستجو در LUXORA",
    searchHint: "برای جستجو در فروشگاه Enter بزن",
    noResults: "چیزی پیدا نشد. کلمه‌ی دیگری امتحان کن.",
    popular: "جستجوهای پرطرفدار",
  },
  ar: {
    groups: [
      { title: "الشفاه", cat: "lips", items: ["أحمر الشفاه", "ملمع الشفاه"] },
      { title: "العيون والحواجب", cat: "eyes", items: ["ماسكارا", "قلم العيون", "باليت"] },
      { title: "الوجه", cat: "face", items: ["كريم أساس", "كونسيلر", "بودرة", "بلاشر"] },
      { title: "الفرش والأدوات", cat: "tools", items: ["فرشاة", "إسفنجة"] },
      { title: "البشرة والعطور", cat: "skincare", items: ["سيروم", "كريم", "عطر"] },
    ],
    filtersTitle: "فلاتر سريعة",
    filters: [
      { label: "عروض", qs: "deal=1" }, { label: "وصل حديثاً", qs: "new=1" }, { label: "الأكثر مبيعاً", qs: "sort=popular" },
      { label: "مجموعات الهدايا", qs: "cat=sets" }, { label: "متوفر", qs: "stock=1" }, { label: "الأعلى تقييماً", qs: "rating=4.5" },
    ],
    featuredTitle: "اعثري على لونكِ", featuredText: "مكياج وعناية بالبشرة وأدوات في مكان واحد مع فلاتر تصل بكِ بسرعة.", featuredCta: "تسوقي كل المنتجات",
    searchPlaceholder: "ابحثي عن منتجات أو علامات أو فئات…", searchTitle: "البحث في LUXORA", searchHint: "اضغطي Enter للبحث في المتجر", noResults: "لم نجد شيئاً. جربي كلمة أخرى.", popular: "عمليات البحث الشائعة",
  },
};

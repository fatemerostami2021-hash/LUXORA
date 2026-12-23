import type { Locale } from "@/lib/i18n";

export type ShopText = {
  storeName: string; heroTitle: string; heroText: string; searchPlaceholder: string; searchBtn: string; trending: string; trendingItems: string[];
  suggestions: string; noSuggestions: string; categories: string; allCategories: string; deals: string; dealsAll: string; bestsellers: string; newest: string; viewAll: string;
  results: (n: number) => string; sortBy: string; sorts: Record<string, string>; filters: string; filtersTitle: string; clearAll: string; apply: (n: number) => string;
  category: string; brand: string; price: string; priceFrom: string; priceTo: string; color: string; only: string; onlyStock: string; onlyDeal: string; onlyNew: string; rating: string; ratingUp: (r: number) => string;
  empty: string; emptyText: string; showMore: string; addToCart: string; added: string; outOfStock: string; lastOnes: (n: number) => string; off: string; newBadge: string; reviews: string; sold: string; searchResultsFor: string;
  home: string; description: string; specs: string; reviewsTab: string; qty: string; shade: string; inStock: string; goCart: string; related: string; sampleNote: string; shipTo: string; returnsNote: string; code: string; shadesCount: string; status: string;
  sampleReview: string; ratingBased: (n: number) => string; zoomHint: string; free: string;
  banners: { alt: string[] };
  cookie: { text: string; accept: string; decline: string; more: string };
};

const nf = (loc: string) => (n: number) => n.toLocaleString(loc);

export const SHOP_TEXT: Record<Locale, ShopText> = {
  fa: {
    storeName: "فروشگاه", heroTitle: "فروشگاه", heroText: "رژ لب، آرایش چشم و ابرو، براش و مراقبت پوست؛ سریع پیدا کن و با فیلتر دقیق انتخاب کن.",
    searchPlaceholder: "کالای مورد نظر شما چیست؟ مثلاً رژ لب، ریمل، براش…", searchBtn: "جستجو", trending: "جستجوهای پرطرفدار", trendingItems: ["رژ لب", "ژل ابرو", "پالت سایه", "براش", "سرم", "ریمل"],
    suggestions: "پیشنهادها", noSuggestions: "محصولی با این نام پیدا نشد.", categories: "دسته‌بندی‌ها", allCategories: "همه", deals: "تخفیف‌های ویژه", dealsAll: "مشاهده همه تخفیف‌ها", bestsellers: "پرفروش‌ترین‌ها", newest: "تازه‌های فروشگاه", viewAll: "مشاهده همه",
    results: (n) => `${nf("fa-IR")(n)} کالا`, sortBy: "مرتب‌سازی", sorts: { relevant: "مرتبط‌ترین", popular: "پرفروش‌ترین", new: "جدیدترین", cheap: "ارزان‌ترین", expensive: "گران‌ترین", rating: "بالاترین امتیاز", discount: "بیشترین تخفیف" },
    filters: "فیلترها", filtersTitle: "فیلتر محصولات", clearAll: "حذف همه فیلترها", apply: (n) => `نمایش ${nf("fa-IR")(n)} کالا`,
    category: "دسته‌بندی", brand: "برند", price: "محدوده قیمت (دلار)", priceFrom: "از", priceTo: "تا", color: "رنگ", only: "نمایش", onlyStock: "فقط کالاهای موجود", onlyDeal: "فقط تخفیف‌دارها", onlyNew: "فقط کالاهای جدید", rating: "امتیاز", ratingUp: (r) => `${nf("fa-IR")(r)} به بالا`,
    empty: "کالایی با این فیلترها پیدا نشد.", emptyText: "فیلترها را کم کن یا عبارت دیگری جستجو کن.", showMore: "نمایش کالاهای بیشتر", addToCart: "افزودن به سبد", added: "به سبد اضافه شد", outOfStock: "ناموجود", lastOnes: (n) => `تنها ${nf("fa-IR")(n)} عدد باقی مانده`, off: "تخفیف", newBadge: "جدید", reviews: "دیدگاه", sold: "فروش", searchResultsFor: "نتایج جستجو برای",
    home: "خانه", description: "معرفی", specs: "مشخصات", reviewsTab: "دیدگاه‌ها", qty: "تعداد", shade: "رنگ", inStock: "موجود در انبار", goCart: "مشاهده سبد خرید", related: "کالاهای مشابه", sampleNote: "اطلاعات این کالا نمونه است و قیمت‌ها فقط برای نمایش‌اند.",
    shipTo: "ارسال به عمان، امارات، آمریکا و ایران", returnsNote: "شرایط بازگشت کالا در صفحه‌ی پشتیبانی توضیح داده می‌شود.", code: "کد کالا", shadesCount: "تعداد رنگ", status: "وضعیت",
    sampleReview: "دیدگاه نمونه", ratingBased: (n) => `بر اساس ${nf("fa-IR")(n)} دیدگاه`, zoomHint: "برای بزرگ‌نمایی، موس را روی عکس ببر", free: "",
    banners: { alt: ["هدیه‌ی دو اسفنج مینی با خرید از ایبرا", "رژ لب مایع وینیل اینک میبلین، کالکشن درخشان", "هدیه‌ی شگفت‌انگیز با خرید از میبلین و ان‌وای‌ایکس", "تخفیف تا ۲۵٪ آرایش مهرون", "ریمل مینی رایگان با خرید از گاش"] },
    cookie: { text: "این سایت برای نگه‌داشتن سبد خرید و زبان انتخابی‌ات از حافظه‌ی مرورگر استفاده می‌کند.", accept: "قبول", decline: "رد کردن موارد غیرضروری", more: "درباره‌ی ما" },
  },
  en: {
    storeName: "Shop", heroTitle: "Shop", heroText: "Lipstick, eye and brow makeup, brushes and skincare. Search fast and narrow it down with filters.",
    searchPlaceholder: "What are you shopping for? e.g. lipstick, mascara, brush…", searchBtn: "Search", trending: "Popular searches", trendingItems: ["Lipstick", "Brow gel", "Eyeshadow palette", "Brush", "Serum", "Mascara"],
    suggestions: "Suggestions", noSuggestions: "No product with that name.", categories: "Categories", allCategories: "All", deals: "Special offers", dealsAll: "See all offers", bestsellers: "Best sellers", newest: "New in the shop", viewAll: "View all",
    results: (n) => `${n} product${n === 1 ? "" : "s"}`, sortBy: "Sort by", sorts: { relevant: "Most relevant", popular: "Best selling", new: "Newest", cheap: "Price: low to high", expensive: "Price: high to low", rating: "Top rated", discount: "Biggest discount" },
    filters: "Filters", filtersTitle: "Filter products", clearAll: "Clear all filters", apply: (n) => `Show ${n} product${n === 1 ? "" : "s"}`,
    category: "Category", brand: "Brand", price: "Price range (USD)", priceFrom: "From", priceTo: "To", color: "Colour", only: "Show only", onlyStock: "In stock", onlyDeal: "On sale", onlyNew: "New arrivals", rating: "Rating", ratingUp: (r) => `${r} & up`,
    empty: "No products match these filters.", emptyText: "Remove a filter or try another search word.", showMore: "Show more products", addToCart: "Add to cart", added: "Added to cart", outOfStock: "Out of stock", lastOnes: (n) => `Only ${n} left`, off: "off", newBadge: "New", reviews: "reviews", sold: "sold", searchResultsFor: "Results for",
    home: "Home", description: "About", specs: "Details", reviewsTab: "Reviews", qty: "Quantity", shade: "Shade", inStock: "In stock", goCart: "View cart", related: "You may also like", sampleNote: "This product is sample data; prices are for display only.",
    shipTo: "Ships to Oman, UAE, USA and Iran", returnsNote: "Return terms are explained on the support page.", code: "Product code", shadesCount: "Shades", status: "Availability",
    sampleReview: "Sample review", ratingBased: (n) => `Based on ${n} reviews`, zoomHint: "Hover the photo to zoom", free: "",
    banners: { alt: ["Free set of 2 mini sponges with IBRA purchase", "Maybelline Vinyl Ink glimmer lipsticks, new in store", "Surprise gift with Maybelline and NYX purchases", "Mehron makeup up to 25% off", "Free mini mascara with any GOSH purchase"] },
    cookie: { text: "This site uses your browser’s storage to keep your cart and language choice.", accept: "OK", decline: "Decline non-essential", more: "About us" },
  },
  ar: {
    storeName: "المتجر", heroTitle: "المتجر", heroText: "أحمر شفاه ومكياج العيون والحواجب وفرش وعناية بالبشرة. ابحثي بسرعة وضيّقي النتائج بالفلاتر.",
    searchPlaceholder: "ما المنتج الذي تبحثين عنه؟ مثلاً أحمر شفاه، ماسكارا…", searchBtn: "بحث", trending: "عمليات البحث الشائعة", trendingItems: ["أحمر شفاه", "جل الحواجب", "باليت", "فرشاة", "سيروم", "ماسكارا"],
    suggestions: "اقتراحات", noSuggestions: "لا يوجد منتج بهذا الاسم.", categories: "الفئات", allCategories: "الكل", deals: "عروض خاصة", dealsAll: "عرض كل العروض", bestsellers: "الأكثر مبيعاً", newest: "جديد المتجر", viewAll: "عرض الكل",
    results: (n) => `${n} منتج`, sortBy: "ترتيب حسب", sorts: { relevant: "الأكثر صلة", popular: "الأكثر مبيعاً", new: "الأحدث", cheap: "السعر: من الأقل", expensive: "السعر: من الأعلى", rating: "الأعلى تقييماً", discount: "أكبر خصم" },
    filters: "الفلاتر", filtersTitle: "تصفية المنتجات", clearAll: "مسح كل الفلاتر", apply: (n) => `عرض ${n} منتج`,
    category: "الفئة", brand: "العلامة التجارية", price: "نطاق السعر (دولار)", priceFrom: "من", priceTo: "إلى", color: "اللون", only: "عرض فقط", onlyStock: "المتوفر", onlyDeal: "المخفّض", onlyNew: "الجديد", rating: "التقييم", ratingUp: (r) => `${r} فأكثر`,
    empty: "لا توجد منتجات بهذه الفلاتر.", emptyText: "أزيلي فلتراً أو جربي كلمة بحث أخرى.", showMore: "عرض المزيد", addToCart: "أضيفي إلى السلة", added: "أُضيف إلى السلة", outOfStock: "غير متوفر", lastOnes: (n) => `بقي ${n} فقط`, off: "خصم", newBadge: "جديد", reviews: "مراجعة", sold: "مبيع", searchResultsFor: "نتائج البحث عن",
    home: "الرئيسية", description: "الوصف", specs: "التفاصيل", reviewsTab: "المراجعات", qty: "الكمية", shade: "اللون", inStock: "متوفر", goCart: "عرض السلة", related: "منتجات مشابهة", sampleNote: "بيانات هذا المنتج تجريبية والأسعار للعرض فقط.",
    shipTo: "الشحن إلى عُمان والإمارات وأمريكا وإيران", returnsNote: "شروط الإرجاع موضحة في صفحة الدعم.", code: "رمز المنتج", shadesCount: "عدد الألوان", status: "التوفر",
    sampleReview: "مراجعة تجريبية", ratingBased: (n) => `بناءً على ${n} مراجعة`, zoomHint: "مرري المؤشر فوق الصورة للتكبير", free: "",
    banners: { alt: ["إسفنجتان صغيرتان هدية مع مشتريات IBRA", "أحمر شفاه Maybelline Vinyl Ink الجديد", "هدية مفاجأة مع مشتريات Maybelline وNYX", "خصم حتى 25٪ على مكياج Mehron", "ماسكارا صغيرة مجاناً مع أي منتج من GOSH"] },
    cookie: { text: "يستخدم هذا الموقع تخزين المتصفح لحفظ السلة واللغة.", accept: "موافق", decline: "رفض غير الضروري", more: "من نحن" },
  },
};

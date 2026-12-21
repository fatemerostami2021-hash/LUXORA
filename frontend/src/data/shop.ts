// Generated demo catalog. Prices are placeholders (USD). Edit freely.
export type Colour = { fa: string; en: string; hex: string };
export type ShopProduct = { id: string; category: string; brand: string; price: number; oldPrice: number | null; rating: number; ratingCount: number; sold: number; stock: number; name: { fa: string; en: string }; description: { fa: string; en: string }; colors: Colour[]; isNew: boolean; tags: string[] };
export const shopCategories = [
 {
  "id": "lips",
  "fa": "لب",
  "en": "Lips",
  "ar": "الشفاه"
 },
 {
  "id": "eyes",
  "fa": "چشم",
  "en": "Eyes",
  "ar": "العيون"
 },
 {
  "id": "brows",
  "fa": "ابرو",
  "en": "Brows",
  "ar": "الحواجب"
 },
 {
  "id": "face",
  "fa": "صورت",
  "en": "Face",
  "ar": "الوجه"
 },
 {
  "id": "tools",
  "fa": "براش و ابزار",
  "en": "Brushes & tools",
  "ar": "الفرش والأدوات"
 },
 {
  "id": "skincare",
  "fa": "مراقبت پوست",
  "en": "Skincare",
  "ar": "العناية بالبشرة"
 },
 {
  "id": "nails",
  "fa": "ناخن",
  "en": "Nails",
  "ar": "الأظافر"
 },
 {
  "id": "fragrance",
  "fa": "عطر",
  "en": "Fragrance",
  "ar": "العطور"
 },
 {
  "id": "sets",
  "fa": "ست و هدیه",
  "en": "Sets & gifts",
  "ar": "المجموعات والهدايا"
 }
] as const;
export const shopProducts: ShopProduct[] = [
 {
  "id": "eveline-celebrity-nudes-lipstick",
  "category": "lips",
  "brand": "Eveline",
  "price": 9,
  "oldPrice": null,
  "rating": 4.6,
  "ratingCount": 214,
  "sold": 980,
  "stock": 40,
  "name": {
   "fa": "رژ لب مات سلبریتی نیودز اولاین",
   "en": "Eveline Celebrity Nudes Lipstick"
  },
  "description": {
   "fa": "رژ لب با رنگ‌های نود و پوشش یکدست و بافت نرم؛ مناسب استفاده روزانه.",
   "en": "Creamy lipstick in wearable nude shades with an even, comfortable finish."
  },
  "colors": [
   {
    "fa": "نود صورتی",
    "en": "Pink nude",
    "hex": "#d9958f"
   },
   {
    "fa": "نود قهوه‌ای",
    "en": "Brown nude",
    "hex": "#b8736a"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "glam-beauty-gift-set",
  "category": "sets",
  "brand": "Glam",
  "price": 34,
  "oldPrice": 42,
  "rating": 4.5,
  "ratingCount": 87,
  "sold": 310,
  "stock": 12,
  "name": {
   "fa": "ست هدیه آرایشی گلم با کیف",
   "en": "Glam Beauty Gift Set with Pouch"
  },
  "description": {
   "fa": "ست آرایشی شامل ریمل، رژگونه و پودر در کیف مخمل؛ گزینه‌ی آماده برای هدیه.",
   "en": "A makeup gift set with mascara, blush and powder in a velvet pouch, ready to give."
  },
  "colors": [],
  "isNew": false,
  "tags": [
   "gift"
  ]
 },
 {
  "id": "dessi-lip-gloss",
  "category": "lips",
  "brand": "Dessi",
  "price": 5,
  "oldPrice": null,
  "rating": 4.2,
  "ratingCount": 143,
  "sold": 640,
  "stock": 60,
  "name": {
   "fa": "برق لب دسی",
   "en": "Dessi Lip Gloss"
  },
  "description": {
   "fa": "برق لب صورتی با درخشش بالا و حس سبک روی لب.",
   "en": "A glossy pink lip gloss with high shine and a light feel."
  },
  "colors": [
   {
    "fa": "صورتی",
    "en": "Pink",
    "hex": "#f08aa8"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "nyx-lip-lingerie-liquid-lipstick",
  "category": "lips",
  "brand": "NYX Professional Makeup",
  "price": 11,
  "oldPrice": 13,
  "rating": 4.7,
  "ratingCount": 402,
  "sold": 1530,
  "stock": 25,
  "name": {
   "fa": "رژ لب مایع لیپ لنژری ان‌وای‌ایکس",
   "en": "NYX Lip Lingerie Liquid Lipstick"
  },
  "description": {
   "fa": "رژ لب مایع مات با ماندگاری بالا و رنگ‌دهی کامل در یک بار کشیدن.",
   "en": "A matte liquid lipstick with high pigment and long wear in one swipe."
  },
  "colors": [
   {
    "fa": "قهوه‌ای کاراملی",
    "en": "Caramel brown",
    "hex": "#9b5f46"
   },
   {
    "fa": "رز",
    "en": "Rose",
    "hex": "#c4607a"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "maybelline-superstay-peel-off",
  "category": "lips",
  "brand": "Maybelline New York",
  "price": 10,
  "oldPrice": null,
  "rating": 4.4,
  "ratingCount": 176,
  "sold": 720,
  "stock": 18,
  "name": {
   "fa": "تینت لب لایه‌برداشتنی میبلین",
   "en": "Maybelline Peel Off Lip Stain"
  },
  "description": {
   "fa": "تینت لب مایع که روی لب خشک می‌شود و مانند لایه‌ای نازک برداشته می‌شود؛ رنگ می‌ماند.",
   "en": "A liquid lip stain that dries and peels off, leaving the colour behind."
  },
  "colors": [
   {
    "fa": "رز",
    "en": "Rose",
    "hex": "#c45a85"
   }
  ],
  "isNew": true,
  "tags": []
 },
 {
  "id": "diamond-lip-oil-melon",
  "category": "lips",
  "brand": "Diamond",
  "price": 8,
  "oldPrice": 10,
  "rating": 4.3,
  "ratingCount": 95,
  "sold": 410,
  "stock": 30,
  "name": {
   "fa": "روغن لب الماسی طعم خربزه",
   "en": "Diamond Lip Oil – Melon"
  },
  "description": {
   "fa": "روغن لب مرطوب‌کننده با براقیت آینه‌ای و رنگ ملایم هلویی.",
   "en": "A nourishing lip oil with mirror shine and a soft peach tint."
  },
  "colors": [
   {
    "fa": "خربزه",
    "en": "Melon",
    "hex": "#f2917f"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "miyo-brow-must-go-on-wax",
  "category": "brows",
  "brand": "Miyo",
  "price": 6,
  "oldPrice": null,
  "rating": 4.4,
  "ratingCount": 121,
  "sold": 530,
  "stock": 35,
  "name": {
   "fa": "واکس فیکس ابرو میو",
   "en": "Miyo Brow Must Go On Shaping Wax"
  },
  "description": {
   "fa": "واکس ابرو صورتی برای حالت‌دهی و تثبیت تارها در طول روز.",
   "en": "A pink shaping wax that keeps brow hairs groomed all day."
  },
  "colors": [
   {
    "fa": "بی‌رنگ",
    "en": "Clear",
    "hex": "#f3b4c6"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "golden-rose-eyebrow-powder",
  "category": "brows",
  "brand": "Golden Rose",
  "price": 5,
  "oldPrice": null,
  "rating": 4.3,
  "ratingCount": 88,
  "sold": 390,
  "stock": 44,
  "name": {
   "fa": "پودر ابرو گلدن رز",
   "en": "Golden Rose Eyebrow Powder"
  },
  "description": {
   "fa": "پودر ابروی فشرده با رنگ قهوه‌ای طبیعی و پخش آسان.",
   "en": "A pressed brow powder in a natural brown that blends easily."
  },
  "colors": [
   {
    "fa": "قهوه‌ای",
    "en": "Brown",
    "hex": "#8d6a4a"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "apollca-eyebrow-soap",
  "category": "brows",
  "brand": "Apollca",
  "price": 7,
  "oldPrice": 9,
  "rating": 4.5,
  "ratingCount": 64,
  "sold": 260,
  "stock": 22,
  "name": {
   "fa": "صابون ابرو آپولکا ۱۵ گرمی",
   "en": "Apollca Eyebrow Styling Soap 15 g"
  },
  "description": {
   "fa": "صابون حالت‌دهنده ابرو؛ ابرو را بالا و حجیم نگه می‌دارد.",
   "en": "A styling soap that keeps brows brushed up and full."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 },
 {
  "id": "nyx-the-brow-glue",
  "category": "brows",
  "brand": "NYX Professional Makeup",
  "price": 9,
  "oldPrice": null,
  "rating": 4.8,
  "ratingCount": 533,
  "sold": 2210,
  "stock": 50,
  "name": {
   "fa": "ژل فیکس ابرو بروگلو ان‌وای‌ایکس",
   "en": "NYX The Brow Glue Instant Brow Styler"
  },
  "description": {
   "fa": "ژل ابروی رنگی با ماندگاری بالا؛ تارها را همان لحظه حالت می‌دهد.",
   "en": "A tinted brow gel that styles and holds hairs instantly."
  },
  "colors": [
   {
    "fa": "مشکی",
    "en": "Black",
    "hex": "#2a1f1d"
   },
   {
    "fa": "قهوه‌ای",
    "en": "Brown",
    "hex": "#5b3d2e"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "maybelline-super-lock-brow-glue",
  "category": "brows",
  "brand": "Maybelline New York",
  "price": 10,
  "oldPrice": 12,
  "rating": 4.6,
  "ratingCount": 298,
  "sold": 1190,
  "stock": 0,
  "name": {
   "fa": "ژل فیکس ابرو سوپر لاک میبلین",
   "en": "Maybelline Super Lock Brow Glue"
  },
  "description": {
   "fa": "ژل شفاف ابرو برای حالت مشخص و ماندگار تا پایان روز.",
   "en": "A clear brow gel for defined brows that last through the day."
  },
  "colors": [
   {
    "fa": "شفاف",
    "en": "Clear",
    "hex": "#e8dff0"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "maybelline-quick-shaper-brow-pencil",
  "category": "brows",
  "brand": "Maybelline New York",
  "price": 7,
  "oldPrice": null,
  "rating": 4.5,
  "ratingCount": 187,
  "sold": 860,
  "stock": 28,
  "name": {
   "fa": "مداد ابرو کوئیک شیپر میبلین",
   "en": "Maybelline Quick Shaper Brow Pencil"
  },
  "description": {
   "fa": "مداد ابروی نرم با برسک؛ رنگ‌دهی دقیق و حالت طبیعی.",
   "en": "A soft brow pencil with a spoolie for precise, natural definition."
  },
  "colors": [
   {
    "fa": "قهوه‌ای روشن",
    "en": "Soft brown",
    "hex": "#7d6a4f"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "dermacol-eyebrow-24h-fixing-gel",
  "category": "brows",
  "brand": "Dermacol",
  "price": 8,
  "oldPrice": null,
  "rating": 4.4,
  "ratingCount": 102,
  "sold": 470,
  "stock": 19,
  "name": {
   "fa": "ژل فیکس ابرو ۲۴ ساعته درماکل",
   "en": "Dermacol Eyebrow 24H Fixing Gel"
  },
  "description": {
   "fa": "ژل فیکس ابرو با ماندگاری بالا و برسک دقیق.",
   "en": "A long-wear brow fixing gel with a precise brush."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-velvet-lipstick-rose",
  "category": "lips",
  "brand": "LUXORA",
  "price": 14,
  "oldPrice": 18,
  "rating": 4.7,
  "ratingCount": 256,
  "sold": 1340,
  "stock": 38,
  "name": {
   "fa": "رژ لب مخملی لوکسورا – رز",
   "en": "LUXORA Velvet Lipstick – Rose"
  },
  "description": {
   "fa": "رژ لب با بافت مخملی و رنگ‌دهی بالا در قاب طلایی.",
   "en": "Velvet-finish lipstick with rich colour in a gold case."
  },
  "colors": [
   {
    "fa": "رز",
    "en": "Rose",
    "hex": "#c8456f"
   },
   {
    "fa": "نود",
    "en": "Nude",
    "hex": "#c98b80"
   },
   {
    "fa": "قرمز",
    "en": "Red",
    "hex": "#b3202f"
   },
   {
    "fa": "توت‌فرنگی",
    "en": "Berry",
    "hex": "#8a2c55"
   }
  ],
  "isNew": true,
  "tags": []
 },
 {
  "id": "luxora-satin-lipstick-nude",
  "category": "lips",
  "brand": "LUXORA",
  "price": 13,
  "oldPrice": null,
  "rating": 4.5,
  "ratingCount": 141,
  "sold": 780,
  "stock": 26,
  "name": {
   "fa": "رژ لب ساتن لوکسورا – نود",
   "en": "LUXORA Satin Lipstick – Nude"
  },
  "description": {
   "fa": "رژ لب ساتن با پوشش متوسط و حس نرم؛ مناسب هر روز.",
   "en": "A satin lipstick with medium coverage and a soft feel for every day."
  },
  "colors": [
   {
    "fa": "نود",
    "en": "Nude",
    "hex": "#c4877b"
   },
   {
    "fa": "هلویی",
    "en": "Peach",
    "hex": "#e39a86"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-liquid-matte-berry",
  "category": "lips",
  "brand": "LUXORA",
  "price": 12,
  "oldPrice": 15,
  "rating": 4.6,
  "ratingCount": 208,
  "sold": 990,
  "stock": 31,
  "name": {
   "fa": "رژ لب مایع مات لوکسورا – توت",
   "en": "LUXORA Liquid Matte – Berry"
  },
  "description": {
   "fa": "رژ لب مایع مات و سبک که خشک نمی‌شود.",
   "en": "A light liquid matte that stays comfortable and doesn’t dry out."
  },
  "colors": [
   {
    "fa": "توت",
    "en": "Berry",
    "hex": "#9d2e5a"
   },
   {
    "fa": "رز",
    "en": "Rose",
    "hex": "#c4607a"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-liquid-matte-coral",
  "category": "lips",
  "brand": "LUXORA",
  "price": 12,
  "oldPrice": null,
  "rating": 4.3,
  "ratingCount": 77,
  "sold": 320,
  "stock": 22,
  "name": {
   "fa": "رژ لب مایع مات لوکسورا – کورال",
   "en": "LUXORA Liquid Matte – Coral"
  },
  "description": {
   "fa": "رنگ کورال شاداب با ماندگاری بالا.",
   "en": "A fresh coral shade with long wear."
  },
  "colors": [
   {
    "fa": "کورال",
    "en": "Coral",
    "hex": "#e2705f"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-shine-gloss-pink",
  "category": "lips",
  "brand": "LUXORA",
  "price": 8,
  "oldPrice": null,
  "rating": 4.4,
  "ratingCount": 164,
  "sold": 720,
  "stock": 45,
  "name": {
   "fa": "برق لب شاین لوکسورا – صورتی",
   "en": "LUXORA Shine Gloss – Pink"
  },
  "description": {
   "fa": "برق لب صورتی با درخشش بالا و بدون چسبندگی.",
   "en": "A pink gloss with high shine and no stickiness."
  },
  "colors": [
   {
    "fa": "صورتی",
    "en": "Pink",
    "hex": "#ff8fb8"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-shine-gloss-clear",
  "category": "lips",
  "brand": "LUXORA",
  "price": 8,
  "oldPrice": 10,
  "rating": 4.2,
  "ratingCount": 99,
  "sold": 410,
  "stock": 0,
  "name": {
   "fa": "برق لب شاین لوکسورا – شفاف",
   "en": "LUXORA Shine Gloss – Clear"
  },
  "description": {
   "fa": "برق لب شفاف برای لب‌هایی پر و درخشان.",
   "en": "A clear gloss for fuller, glossier lips."
  },
  "colors": [
   {
    "fa": "شفاف",
    "en": "Clear",
    "hex": "#ffd9e6"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-volume-mascara-black",
  "category": "eyes",
  "brand": "LUXORA",
  "price": 11,
  "oldPrice": null,
  "rating": 4.7,
  "ratingCount": 311,
  "sold": 1480,
  "stock": 42,
  "name": {
   "fa": "ریمل حجم‌دهنده لوکسورا – مشکی",
   "en": "LUXORA Volume Mascara – Black"
  },
  "description": {
   "fa": "ریمل حجم‌دهنده با برس انحنادار؛ مژه‌های پرتر بدون گلوله شدن.",
   "en": "A volumising mascara with a curved brush for fuller lashes without clumps."
  },
  "colors": [
   {
    "fa": "مشکی",
    "en": "Black",
    "hex": "#1a1415"
   }
  ],
  "isNew": true,
  "tags": []
 },
 {
  "id": "luxora-length-mascara-brown",
  "category": "eyes",
  "brand": "LUXORA",
  "price": 11,
  "oldPrice": 13,
  "rating": 4.4,
  "ratingCount": 118,
  "sold": 560,
  "stock": 17,
  "name": {
   "fa": "ریمل بلندکننده لوکسورا – قهوه‌ای",
   "en": "LUXORA Length Mascara – Brown"
  },
  "description": {
   "fa": "ریمل بلندکننده با رنگ قهوه‌ای نرم برای نگاهی طبیعی.",
   "en": "A lengthening mascara in soft brown for a natural look."
  },
  "colors": [
   {
    "fa": "قهوه‌ای",
    "en": "Brown",
    "hex": "#4a3028"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-gel-eyeliner-pencil-black",
  "category": "eyes",
  "brand": "LUXORA",
  "price": 6,
  "oldPrice": null,
  "rating": 4.5,
  "ratingCount": 176,
  "sold": 930,
  "stock": 55,
  "name": {
   "fa": "مداد چشم ژله‌ای لوکسورا – مشکی",
   "en": "LUXORA Gel Eyeliner Pencil – Black"
  },
  "description": {
   "fa": "مداد چشم نرم با خط مشکی غلیظ و ضدلک.",
   "en": "A soft gel eyeliner pencil with a deep, smudge-resistant line."
  },
  "colors": [
   {
    "fa": "مشکی",
    "en": "Black",
    "hex": "#1d1517"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-eyeliner-pencil-brown",
  "category": "eyes",
  "brand": "LUXORA",
  "price": 6,
  "oldPrice": null,
  "rating": 4.2,
  "ratingCount": 64,
  "sold": 250,
  "stock": 33,
  "name": {
   "fa": "مداد چشم لوکسورا – قهوه‌ای",
   "en": "LUXORA Eyeliner Pencil – Brown"
  },
  "description": {
   "fa": "مداد چشم قهوه‌ای برای خط ملایم روزانه.",
   "en": "A brown pencil for a soft everyday line."
  },
  "colors": [
   {
    "fa": "قهوه‌ای",
    "en": "Brown",
    "hex": "#6b4636"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-nude-eyeshadow-palette",
  "category": "eyes",
  "brand": "LUXORA",
  "price": 22,
  "oldPrice": 28,
  "rating": 4.8,
  "ratingCount": 389,
  "sold": 1710,
  "stock": 20,
  "name": {
   "fa": "پالت سایه نود لوکسورا ۱۲ رنگ",
   "en": "LUXORA Nude Eyeshadow Palette – 12 shades"
  },
  "description": {
   "fa": "۱۲ رنگ مات و شیمر نود برای آرایش روز تا شب.",
   "en": "Twelve matte and shimmer neutrals for day-to-night looks."
  },
  "colors": [],
  "isNew": true,
  "tags": []
 },
 {
  "id": "luxora-rosy-eyeshadow-palette",
  "category": "eyes",
  "brand": "LUXORA",
  "price": 20,
  "oldPrice": null,
  "rating": 4.6,
  "ratingCount": 201,
  "sold": 880,
  "stock": 14,
  "name": {
   "fa": "پالت سایه رزی لوکسورا ۹ رنگ",
   "en": "LUXORA Rosy Eyeshadow Palette – 9 shades"
  },
  "description": {
   "fa": "رنگ‌های صورتی و رزگلد برای چشم‌هایی شاد و درخشان.",
   "en": "Pink and rose-gold tones for bright, glowing eyes."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-liquid-foundation-ivory",
  "category": "face",
  "brand": "LUXORA",
  "price": 19,
  "oldPrice": null,
  "rating": 4.5,
  "ratingCount": 230,
  "sold": 1010,
  "stock": 29,
  "name": {
   "fa": "کرم پودر مایع لوکسورا – آیوری",
   "en": "LUXORA Liquid Foundation – Ivory"
  },
  "description": {
   "fa": "کرم پودر با پوشش متوسط تا زیاد و پایان طبیعی.",
   "en": "A medium-to-full coverage foundation with a natural finish."
  },
  "colors": [
   {
    "fa": "آیوری",
    "en": "Ivory",
    "hex": "#f6d5bf"
   },
   {
    "fa": "بژ",
    "en": "Beige",
    "hex": "#e8b896"
   },
   {
    "fa": "کارامل",
    "en": "Caramel",
    "hex": "#c48b63"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-liquid-foundation-beige",
  "category": "face",
  "brand": "LUXORA",
  "price": 19,
  "oldPrice": 24,
  "rating": 4.4,
  "ratingCount": 132,
  "sold": 590,
  "stock": 15,
  "name": {
   "fa": "کرم پودر مایع لوکسورا – بژ",
   "en": "LUXORA Liquid Foundation – Beige"
  },
  "description": {
   "fa": "کرم پودر سبک که روی پوست راحت می‌نشیند.",
   "en": "A light foundation that sits comfortably on skin."
  },
  "colors": [
   {
    "fa": "بژ",
    "en": "Beige",
    "hex": "#e8b896"
   },
   {
    "fa": "کارامل",
    "en": "Caramel",
    "hex": "#c48b63"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-full-cover-concealer",
  "category": "face",
  "brand": "LUXORA",
  "price": 9,
  "oldPrice": null,
  "rating": 4.6,
  "ratingCount": 274,
  "sold": 1250,
  "stock": 48,
  "name": {
   "fa": "کانسیلر فول‌کاور لوکسورا",
   "en": "LUXORA Full Cover Concealer"
  },
  "description": {
   "fa": "کانسیلر با پوشش کامل برای لکه‌ها و گودی زیر چشم.",
   "en": "A full-coverage concealer for blemishes and dark circles."
  },
  "colors": [
   {
    "fa": "روشن",
    "en": "Light",
    "hex": "#f4d6c0"
   },
   {
    "fa": "متوسط",
    "en": "Medium",
    "hex": "#e2b392"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-translucent-powder",
  "category": "face",
  "brand": "LUXORA",
  "price": 13,
  "oldPrice": null,
  "rating": 4.3,
  "ratingCount": 96,
  "sold": 430,
  "stock": 21,
  "name": {
   "fa": "پودر فشرده شفاف لوکسورا",
   "en": "LUXORA Translucent Pressed Powder"
  },
  "description": {
   "fa": "پودر فشرده برای تثبیت آرایش و کنترل براقی.",
   "en": "A pressed powder that sets makeup and controls shine."
  },
  "colors": [
   {
    "fa": "شفاف",
    "en": "Translucent",
    "hex": "#f7dfcf"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-silk-blush-peach",
  "category": "face",
  "brand": "LUXORA",
  "price": 10,
  "oldPrice": null,
  "rating": 4.7,
  "ratingCount": 288,
  "sold": 1420,
  "stock": 36,
  "name": {
   "fa": "رژگونه ابریشمی لوکسورا – هلویی",
   "en": "LUXORA Silk Blush – Peach"
  },
  "description": {
   "fa": "رژگونه پودری با رنگ هلویی و پخش یکنواخت.",
   "en": "A powder blush in peach that blends evenly."
  },
  "colors": [
   {
    "fa": "هلویی",
    "en": "Peach",
    "hex": "#f2907e"
   },
   {
    "fa": "صورتی",
    "en": "Pink",
    "hex": "#ee7fa4"
   }
  ],
  "isNew": true,
  "tags": []
 },
 {
  "id": "luxora-silk-blush-rose",
  "category": "face",
  "brand": "LUXORA",
  "price": 10,
  "oldPrice": 12,
  "rating": 4.5,
  "ratingCount": 150,
  "sold": 640,
  "stock": 27,
  "name": {
   "fa": "رژگونه ابریشمی لوکسورا – رز",
   "en": "LUXORA Silk Blush – Rose"
  },
  "description": {
   "fa": "رژگونه رز برای گونه‌هایی شاداب.",
   "en": "A rose blush for fresh, healthy cheeks."
  },
  "colors": [
   {
    "fa": "رز",
    "en": "Rose",
    "hex": "#e0668f"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-glow-highlighter",
  "category": "face",
  "brand": "LUXORA",
  "price": 12,
  "oldPrice": null,
  "rating": 4.6,
  "ratingCount": 177,
  "sold": 760,
  "stock": 24,
  "name": {
   "fa": "هایلایتر گلو لوکسورا",
   "en": "LUXORA Glow Highlighter"
  },
  "description": {
   "fa": "هایلایتر شیمر ظریف برای درخششی نرم روی گونه و بینی.",
   "en": "A fine shimmer highlighter for a soft glow on cheeks and nose."
  },
  "colors": [
   {
    "fa": "شامپاین",
    "en": "Champagne",
    "hex": "#f6d9a8"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-face-powder-brush",
  "category": "tools",
  "brand": "LUXORA Pro",
  "price": 11,
  "oldPrice": null,
  "rating": 4.6,
  "ratingCount": 119,
  "sold": 540,
  "stock": 32,
  "name": {
   "fa": "براش پودر صورت لوکسورا",
   "en": "LUXORA Face Powder Brush"
  },
  "description": {
   "fa": "براش پرپشت و نرم برای پخش یکدست پودر.",
   "en": "A full, soft brush for even powder application."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-blush-brush",
  "category": "tools",
  "brand": "LUXORA Pro",
  "price": 9,
  "oldPrice": null,
  "rating": 4.5,
  "ratingCount": 86,
  "sold": 380,
  "stock": 40,
  "name": {
   "fa": "براش رژگونه لوکسورا",
   "en": "LUXORA Blush Brush"
  },
  "description": {
   "fa": "براش گرد و نرم مخصوص رژگونه.",
   "en": "A round, soft brush made for blush."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-angled-contour-brush",
  "category": "tools",
  "brand": "LUXORA Pro",
  "price": 9,
  "oldPrice": 11,
  "rating": 4.4,
  "ratingCount": 73,
  "sold": 300,
  "stock": 26,
  "name": {
   "fa": "براش کانتور اریب لوکسورا",
   "en": "LUXORA Angled Contour Brush"
  },
  "description": {
   "fa": "براش اریب برای کانتور و مدل‌دهی صورت.",
   "en": "An angled brush for contouring and shaping."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-brush-set-5",
  "category": "tools",
  "brand": "LUXORA Pro",
  "price": 28,
  "oldPrice": 35,
  "rating": 4.8,
  "ratingCount": 342,
  "sold": 1640,
  "stock": 19,
  "name": {
   "fa": "ست براش آرایشی ۵ عددی لوکسورا",
   "en": "LUXORA 5-Piece Makeup Brush Set"
  },
  "description": {
   "fa": "ست ۵ تکه شامل براش پودر، رژگونه، سایه و ابرو.",
   "en": "Five brushes for powder, blush, shadow and brows."
  },
  "colors": [
   {
    "fa": "صورتی",
    "en": "Pink",
    "hex": "#ff7bad"
   },
   {
    "fa": "رزگلد",
    "en": "Rose gold",
    "hex": "#d8957f"
   }
  ],
  "isNew": false,
  "tags": [
   "gift"
  ]
 },
 {
  "id": "luxora-beauty-sponge-duo",
  "category": "tools",
  "brand": "LUXORA Pro",
  "price": 6,
  "oldPrice": null,
  "rating": 4.6,
  "ratingCount": 298,
  "sold": 1820,
  "stock": 70,
  "name": {
   "fa": "پد آرایشی دوتایی لوکسورا",
   "en": "LUXORA Beauty Sponge Duo"
  },
  "description": {
   "fa": "دو اسفنج قطره‌ای نرم برای کرم پودر و کانسیلر.",
   "en": "Two soft teardrop sponges for foundation and concealer."
  },
  "colors": [
   {
    "fa": "صورتی",
    "en": "Pink",
    "hex": "#ff8fb8"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-beauty-sponge-trio",
  "category": "tools",
  "brand": "LUXORA Pro",
  "price": 8,
  "oldPrice": 10,
  "rating": 4.5,
  "ratingCount": 121,
  "sold": 640,
  "stock": 41,
  "name": {
   "fa": "پد آرایشی سه‌تایی لوکسورا",
   "en": "LUXORA Beauty Sponge Trio"
  },
  "description": {
   "fa": "سه اسفنج رنگی؛ آبی‌دوست و سبک.",
   "en": "A colourful trio of lightweight sponges."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-hydra-face-cream",
  "category": "skincare",
  "brand": "LUXORA",
  "price": 24,
  "oldPrice": 29,
  "rating": 4.6,
  "ratingCount": 205,
  "sold": 870,
  "stock": 23,
  "name": {
   "fa": "کرم آبرسان صورت لوکسورا",
   "en": "LUXORA Hydra Face Cream"
  },
  "description": {
   "fa": "کرم آبرسان سبک برای پوست نرم و شاداب.",
   "en": "A light hydrating cream for soft, fresh skin."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-night-repair-cream",
  "category": "skincare",
  "brand": "LUXORA",
  "price": 32,
  "oldPrice": null,
  "rating": 4.7,
  "ratingCount": 142,
  "sold": 520,
  "stock": 16,
  "name": {
   "fa": "کرم شب ترمیم‌کننده لوکسورا",
   "en": "LUXORA Night Repair Cream"
  },
  "description": {
   "fa": "کرم شب غنی برای مراقبت هنگام خواب.",
   "en": "A rich night cream for overnight care."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-glow-vitamin-c-serum",
  "category": "skincare",
  "brand": "LUXORA",
  "price": 27,
  "oldPrice": null,
  "rating": 4.8,
  "ratingCount": 390,
  "sold": 1650,
  "stock": 34,
  "name": {
   "fa": "سرم ویتامین سی لوکسورا",
   "en": "LUXORA Glow Vitamin C Serum"
  },
  "description": {
   "fa": "سرم روشن‌کننده برای پوستی با درخشش بیشتر.",
   "en": "A brightening serum for a more radiant complexion."
  },
  "colors": [],
  "isNew": true,
  "tags": []
 },
 {
  "id": "luxora-hyaluronic-serum",
  "category": "skincare",
  "brand": "LUXORA",
  "price": 26,
  "oldPrice": 31,
  "rating": 4.6,
  "ratingCount": 177,
  "sold": 740,
  "stock": 21,
  "name": {
   "fa": "سرم هیالورونیک لوکسورا",
   "en": "LUXORA Hyaluronic Serum"
  },
  "description": {
   "fa": "سرم آبرسان با لایه‌ی سبک.",
   "en": "A lightweight hydrating serum."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-daily-sunscreen-spf50",
  "category": "skincare",
  "brand": "LUXORA",
  "price": 16,
  "oldPrice": null,
  "rating": 4.5,
  "ratingCount": 263,
  "sold": 1330,
  "stock": 52,
  "name": {
   "fa": "ضدآفتاب روزانه لوکسورا SPF50",
   "en": "LUXORA Daily Sunscreen SPF50"
  },
  "description": {
   "fa": "ضدآفتاب سبک بدون جای سفیدی.",
   "en": "A light sunscreen with no white cast."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-gentle-cleanser",
  "category": "skincare",
  "brand": "LUXORA",
  "price": 14,
  "oldPrice": null,
  "rating": 4.4,
  "ratingCount": 112,
  "sold": 480,
  "stock": 37,
  "name": {
   "fa": "ژل شستشوی ملایم لوکسورا",
   "en": "LUXORA Gentle Cleanser"
  },
  "description": {
   "fa": "ژل شستشوی صورت با فرمول ملایم.",
   "en": "A face cleanser with a gentle formula."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-gel-nail-polish-pink",
  "category": "nails",
  "brand": "LUXORA",
  "price": 6,
  "oldPrice": null,
  "rating": 4.4,
  "ratingCount": 134,
  "sold": 610,
  "stock": 60,
  "name": {
   "fa": "لاک ژله‌ای لوکسورا – صورتی",
   "en": "LUXORA Gel Nail Polish – Pink"
  },
  "description": {
   "fa": "لاک با براقیت ژله‌ای و ماندگاری بالا.",
   "en": "A gel-effect polish with high shine and long wear."
  },
  "colors": [
   {
    "fa": "صورتی",
    "en": "Pink",
    "hex": "#ee5f96"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-gel-nail-polish-red",
  "category": "nails",
  "brand": "LUXORA",
  "price": 6,
  "oldPrice": 7,
  "rating": 4.5,
  "ratingCount": 187,
  "sold": 760,
  "stock": 48,
  "name": {
   "fa": "لاک ژله‌ای لوکسورا – قرمز",
   "en": "LUXORA Gel Nail Polish – Red"
  },
  "description": {
   "fa": "قرمز کلاسیک با پوشش کامل.",
   "en": "Classic red with full coverage."
  },
  "colors": [
   {
    "fa": "قرمز",
    "en": "Red",
    "hex": "#c0232f"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-gel-nail-polish-nude",
  "category": "nails",
  "brand": "LUXORA",
  "price": 6,
  "oldPrice": null,
  "rating": 4.2,
  "ratingCount": 69,
  "sold": 260,
  "stock": 29,
  "name": {
   "fa": "لاک ژله‌ای لوکسورا – نود",
   "en": "LUXORA Gel Nail Polish – Nude"
  },
  "description": {
   "fa": "نود لطیف برای ناخن‌های مرتب.",
   "en": "A soft nude for tidy, polished nails."
  },
  "colors": [
   {
    "fa": "نود",
    "en": "Nude",
    "hex": "#d9a79a"
   }
  ],
  "isNew": false,
  "tags": []
 },
 {
  "id": "luxora-eau-de-parfum-rose",
  "category": "fragrance",
  "brand": "LUXORA",
  "price": 58,
  "oldPrice": 70,
  "rating": 4.7,
  "ratingCount": 160,
  "sold": 430,
  "stock": 13,
  "name": {
   "fa": "عطر ادوپرفیوم رز لوکسورا",
   "en": "LUXORA Eau de Parfum – Rose"
  },
  "description": {
   "fa": "رایحه‌ی گلی و گرم با ته‌مایه‌ی وانیل.",
   "en": "A floral, warm scent with a vanilla base."
  },
  "colors": [],
  "isNew": true,
  "tags": []
 },
 {
  "id": "luxora-eau-de-parfum-blush",
  "category": "fragrance",
  "brand": "LUXORA",
  "price": 52,
  "oldPrice": null,
  "rating": 4.5,
  "ratingCount": 98,
  "sold": 290,
  "stock": 9,
  "name": {
   "fa": "عطر ادوپرفیوم بلاش لوکسورا",
   "en": "LUXORA Eau de Parfum – Blush"
  },
  "description": {
   "fa": "رایحه‌ی میوه‌ای و ملایم برای هر روز.",
   "en": "A soft fruity scent for everyday wear."
  },
  "colors": [],
  "isNew": false,
  "tags": []
 }
];

import type { LocaleText } from "@/lib/products";

export type Block = {
  id: string;
  title: LocaleText;
  body: LocaleText;
  image: string;
  imageAlt: LocaleText;
  href: string;
};

/** The sections already on the site. They show the shape of a block: picture, title, text, and the page it opens. */
export const defaultBlocks: Block[] = [
  {
    id: "the-group",
    title: { en: "The group", ar: "المجموعة" },
    body: {
      en: "Master Printing Plate Industry is part of Master Group, headquartered in Thailand. The group started in Bangkok in 2009 and the UAE company was established in Umm Al Quwain in September 2023.",
      ar: "ماستر برينتنغ بليت إندستري جزء من مجموعة ماستر، ومقرها تايلاند. بدأت المجموعة في بانكوك عام 2009، وتأسست الشركة في أم القيوين في سبتمبر 2023.",
    },
    image: "/images/hero-line.jpg",
    imageAlt: { en: "Master Roller headquarters in Thailand", ar: "مقر ماستر رولر في تايلاند" },
    href: "/about",
  },
  {
    id: "cylinders",
    title: { en: "Cylinders", ar: "الأسطوانات" },
    body: {
      en: "Flexible, pharmaceutical and tobacco packaging cylinders are engraved in Umm Al Quwain, with laser gravure, anti-counterfeit cylinders and embossing rollers when the job needs them.",
      ar: "تُحفر أسطوانات التغليف المرن والدوائي والتبغ في أم القيوين، مع حفر الليزر وأسطوانات مكافحة التقليد والنقش البارز حين يطلبه العمل.",
    },
    image: "/images/uae/k5.webp",
    imageAlt: { en: "A HELL K5 Smart engraving a copper cylinder.", ar: "آلة HELL K5 Smart تحفر أسطوانة نحاسية." },
    href: "/product",
  },
  {
    id: "process",
    title: { en: "Process", ar: "طريقة العمل" },
    body: {
      en: "From artwork and the CNC base, through copper, engraving, chrome and quality control, to the ink proof and dispatch.",
      ar: "من الملف وقاعدة الخراطة، مروراً بالنحاس والحفر والكروم وفحص الجودة، حتى بروفة الحبر والتسليم.",
    },
    image: "/images/uae/proofing.webp",
    imageAlt: { en: "Finished cylinders in the proofing area in Umm Al Quwain", ar: "أسطوانات جاهزة في منطقة البروفة في أم القيوين" },
    href: "/process",
  },
  {
    id: "brands",
    title: { en: "Brands", ar: "العلامات" },
    body: {
      en: "Packaging engraved in Umm Al Quwain, including Almarai, Nada, P&G, Carrefour, Clorox, Americana, Falcon Pack, Unikai and Al Ain Farms.",
      ar: "عبوات حُفرت أسطواناتها في أم القيوين، ومنها المراعي ونادى وبروكتر وغامبل وكارفور وكلوروكس وأمريكانا وفالكون باك ويونيكاي ومزارع العين.",
    },
    image: "/images/uae/brands.webp",
    imageAlt: {
      en: "Packaging engraved in Umm Al Quwain, including Almarai, Nada, P&G, Carrefour, Clorox, Americana, Falcon Pack and Unikai",
      ar: "علامات تغليف حُفرت أسطواناتها في أم القيوين، ومنها المراعي ونادى وبروكتر وغامبل وكارفور وكلوروكس وأمريكانا وفالكون باك ويونيكاي",
    },
    href: "/brands",
  },
];

import type { LocaleText } from "@/lib/products";

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: LocaleText;
  caption: LocaleText;
};

export const gallery: GalleryPhoto[] = [
  {
    src: "/images/uae/hero.webp",
    width: 2400,
    height: 1565,
    alt: {
      en: "Copper gravure cylinders beside a Daetwyler plating line",
      ar: "أسطوانات نحاسية بجانب خط طلاء Daetwyler",
    },
    caption: { en: "Plating line", ar: "خط الطلاء" },
  },
  {
    src: "/images/hero-line.jpg",
    width: 1440,
    height: 594,
    alt: {
      en: "Master Roller headquarters in Thailand",
      ar: "مقر ماستر رولر في تايلاند",
    },
    caption: { en: "Thailand headquarters", ar: "مقر تايلاند" },
  },
  {
    src: "/images/uae/factory.webp",
    width: 1200,
    height: 425,
    alt: {
      en: "Master Printing Plate Industry in Umm Al Quwain",
      ar: "ماستر برينتنغ بليت إندستري في أم القيوين",
    },
    caption: { en: "Umm Al Quwain", ar: "أم القيوين" },
  },
  {
    src: "/images/uae/k5.webp",
    width: 1800,
    height: 1351,
    alt: {
      en: "A HELL K5 Smart engraving a copper cylinder",
      ar: "آلة HELL K5 Smart تحفر أسطوانة نحاسية",
    },
    caption: { en: "HELL K5 engraving", ar: "حفر HELL K5" },
  },
  {
    src: "/images/uae/hell.webp",
    width: 1200,
    height: 1150,
    alt: {
      en: "A HELL Gravure Systems head used for stylus compensation on electromechanical engraving",
      ar: "رأس HELL Gravure Systems يُستخدم لتعويض الإبرة في الحفر الكهروميكانيكي",
    },
    caption: { en: "Engraving head", ar: "رأس الحفر" },
  },
  {
    src: "/images/uae/proofing.webp",
    width: 2400,
    height: 925,
    alt: {
      en: "Finished cylinders in the proofing area in Umm Al Quwain",
      ar: "أسطوانات جاهزة في منطقة البروفة في أم القيوين",
    },
    caption: { en: "Proofing area", ar: "منطقة البروفة" },
  },
  {
    src: "/images/uae/dots.webp",
    width: 800,
    height: 304,
    alt: {
      en: "Electromechanical diamond cells beside laser cells, including a character at 100 and 400 lines per centimetre",
      ar: "خلايا ماسية للحفر الكهروميكانيكي إلى جانب خلايا الليزر، ومنها حرف عند 100 و400 خط في السنتيمتر",
    },
    caption: { en: "Laser and electromechanical cells", ar: "خلايا الليزر والحفر الكهربائي" },
  },
  {
    src: "/images/uae/security.webp",
    width: 480,
    height: 536,
    alt: {
      en: "A laser-engraved guilloche security pattern",
      ar: "نقشة أمنية محفورة بالليزر",
    },
    caption: { en: "Security pattern", ar: "نقشة أمنية" },
  },
  {
    src: "/images/uae/plating.webp",
    width: 1200,
    height: 1243,
    alt: {
      en: "A copper-plated cylinder on the plating line",
      ar: "أسطوانة مطلية بالنحاس على خط الطلاء",
    },
    caption: { en: "Copper-plated cylinder", ar: "أسطوانة مطلية بالنحاس" },
  },
  {
    src: "/images/uae/brands.webp",
    width: 2400,
    height: 1200,
    alt: {
      en: "Packaging engraved in Umm Al Quwain, including Almarai, Nada, P&G, Carrefour, Clorox, Americana, Falcon Pack and Unikai",
      ar: "علامات تغليف حُفرت أسطواناتها لدى ماستر برينتنغ بليت إندستري، ومنها المراعي ونادى وبروكتر وغامبل وكارفور وكلوروكس وأمريكانا وفالكون باك ويونيكاي",
    },
    caption: { en: "Packaging engraved here", ar: "تغليف حُفر هنا" },
  },
  {
    src: "/images/uae/shop-base-turn.jpg",
    width: 768,
    height: 1024,
    alt: {
      en: "A steel gravure cylinder being turned on a CNC lathe under a flood of coolant",
      ar: "أسطوانة حفر فولاذية تُخرط على مخرطة مبرمجة تحت سائل التبريد",
    },
    caption: { en: "Base turning", ar: "خراطة القاعدة" },
  },
  {
    src: "/images/uae/shop-copper-turn.jpg",
    width: 707,
    height: 1024,
    alt: {
      en: "A copper-plated gravure cylinder being precision turned, with coolant on the cut",
      ar: "أسطوانة حفر مطلية بالنحاس تُخرط بدقة، مع سائل تبريد على موضع القطع",
    },
    caption: { en: "Copper surface", ar: "سطح النحاس" },
  },
  {
    src: "/images/uae/shop-chrome-finish.jpg",
    width: 768,
    height: 1024,
    alt: {
      en: "A mirror-polished chrome gravure cylinder beside the finishing machine",
      ar: "أسطوانة حفر مطلية بالكروم ومصقولة كالمرآة بجانب آلة التشطيب",
    },
    caption: { en: "Chrome finish", ar: "تشطيب الكروم" },
  },
  {
    src: "/images/uae/shop-chrome-bay.jpg",
    width: 576,
    height: 1024,
    alt: {
      en: "Rows of polished chrome gravure cylinders standing in the Umm Al Quwain shop",
      ar: "صفوف من أسطوانات الحفر المطلية بالكروم والمصقولة، واقفة في مصنع أم القيوين",
    },
    caption: { en: "Chrome cylinders", ar: "أسطوانات الكروم" },
  },
  {
    src: "/images/uae/shop-packed.jpg",
    width: 576,
    height: 1024,
    alt: {
      en: "Finished gravure cylinders packed in cardboard tubes with green Master Printing Plate Industry bands",
      ar: "أسطوانات حفر جاهزة معبأة في أنابيب كرتون بأشرطة خضراء لماستر برينتنغ بليت إندستري",
    },
    caption: { en: "Packed for dispatch", ar: "معبأة للتسليم" },
  },
  {
    src: "/images/uae/logo.webp",
    width: 160,
    height: 160,
    alt: {
      en: "Master Roller mark",
      ar: "شعار ماستر رولر",
    },
    caption: { en: "Master Roller mark", ar: "شعار ماستر رولر" },
  },
];

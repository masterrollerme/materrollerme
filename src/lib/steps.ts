import type { LocaleText } from "@/lib/products";

export type Step = {
  slug: string;
  title: LocaleText;
  body: LocaleText;
  description: string;
};

export const steps: Step[] = [
  {
    slug: "artwork-and-colour",
    title: { en: "Artwork and colour", ar: "الملف واللون" },
    body: {
      en: "Send the pack, the repeat and the press. ICC profiles and engraving curves are set with GMG and other instruments for the substrate, so the digital proof, the cylinder proof and the printed result stay in step.",
      ar: "أرسلوا العبوة وطول التكرار والمطبعة. تُضبط ملفات ICC ومنحنيات الحفر بأجهزة GMG وغيرها حسب الخامة، ليتفق الدليل الرقمي وبروفة الأسطوانة والنتيجة المطبوعة.",
    },
    description: "Artwork and colour for a gravure cylinder in the UAE: ICC profiles and engraving curves set with GMG for the substrate.",
  },
  {
    slug: "cnc-base",
    title: { en: "CNC base", ar: "قاعدة CNC" },
    body: {
      en: "A high-end CNC lathe prepares the cylinder to tolerance grade IT6, roundness of about 0.0025 mm, and surface roughness Ra 0.8–1.6 μm.",
      ar: "مخرطة مبرمجة عالية التجهيز تجهّز الأسطوانة بدرجة سماحية IT6، واستدارة نحو 0.0025 مم، وخشونة سطح Ra 0.8–1.6 ميكرومتر.",
    },
    description: "CNC base for a gravure cylinder: tolerance grade IT6, roundness about 0.0025 mm, roughness Ra 0.8–1.6 μm.",
  },
  {
    slug: "copper-plating",
    title: { en: "Copper plating", ar: "طلاء النحاس" },
    body: {
      en: "Full-automatic 1.7-metre copper tanks plate one gravure cylinder at a time. Parameters are set for that cylinder, for a controlled deposit and an even thickness. Daetwyler CFM ECONO 1610 and CFM 1610 cover face lengths from 400 to 1,700 mm.",
      ar: "أحواض نحاس آلية كاملة بطول 1.7 متر تطلي أسطوانة حفر واحدة في كل مرة. تُضبط المعاملات لتلك الأسطوانة لترسيب مضبوط وسمك متساوٍ. تغطي Daetwyler CFM ECONO 1610 وCFM 1610 طول وجه من 400 إلى 1700 مم.",
    },
    description: "Copper plating for gravure cylinders: 1.7-metre tanks, one cylinder at a time, face length 400–1,700 mm.",
  },
  {
    slug: "electromechanical-engraving",
    title: { en: "Electromechanical engraving", ar: "الحفر الكهروميكانيكي" },
    body: {
      en: "Two HELL K5 Smart XL and two K5 Smart engravers. One-button operation runs the engraving and the check. HD Gravure holds contours. CellEye measures cell volume, and SprintEasy compensates for stylus wear. HelioXtreme 32+ adds XtremeEngraving up to 540 lines/cm and depths up to 100 μm for logos, barcodes and microtext.",
      ar: "آلتان HELL K5 Smart XL وآلتان K5 Smart. التشغيل بزر واحد ينفّذ الحفر والفحص. HD Gravure يحفظ الحواف. CellEye يقيس حجم الخلية، وSprintEasy يعوّض تآكل الإبرة. يضيف HelioXtreme 32+ تقنية XtremeEngraving حتى 540 خطاً/سم وأعماقاً حتى 100 ميكرومتر للشعارات والباركود والنص الدقيق.",
    },
    description: "Electromechanical gravure engraving on HELL K5 Smart and HelioXtreme, up to 540 lines/cm, in Umm Al Quwain.",
  },
  {
    slug: "laser-gravure",
    title: { en: "Laser gravure", ar: "حفر الليزر" },
    body: {
      en: "A separate process. A laser images a resist without contact, then etching forms a smooth U-shaped cell. The dot can be square, round, hexagonal or a custom security shape. Screen, angle and depth follow the ink rather than a diamond stylus.",
      ar: "عملية منفصلة. يصوّر الليزر طبقة مقاومة دون تلامس، ثم يكوّن الحفر خلية U ملساء. يمكن أن تكون النقطة مربعة أو دائرية أو سداسية أو نقشاً أمنياً خاصاً. التسطير والزاوية والعمق تتبع الحبر لا إبرة ماسية.",
    },
    description: "Laser gravure as its own process: a resist is imaged, then etched into a smooth U-shaped cell.",
  },
  {
    slug: "chrome",
    title: { en: "Chrome", ar: "الكروم" },
    body: {
      en: "Chrome protects the engraving for the run. The chrome tanks, like the copper tanks, treat one cylinder at a time.",
      ar: "الكروم يحمي الحفر خلال الإنتاج. أحواض الكروم، مثل أحواض النحاس، تعالج أسطوانة واحدة في كل مرة.",
    },
    description: "Chrome plating for a gravure cylinder, one cylinder at a time, so the engraving holds through the run.",
  },
  {
    slug: "quality-control",
    title: { en: "Quality control", ar: "مراقبة الجودة" },
    body: {
      en: "Quality control follows the job from prepress through engraving, plating and proofing. Before dispatch, dimensions, surface finish, engraving quality and proof colour are checked against the approved specification.",
      ar: "تراقب الجودة الطلب من ما قبل الطباعة حتى الحفر والطلاء والبروفة. قبل الشحن تُراجع أبعاد الأسطوانة وسطحها وجودة الحفر ولون البروفة مقابل المواصفة المعتمدة.",
    },
    description: "Quality control before a gravure cylinder leaves Umm Al Quwain: dimensions, surface, engraving and proof colour.",
  },
  {
    slug: "ink-proof-and-dispatch",
    title: { en: "Ink, proof and dispatch", ar: "الحبر والبروفة والتسليم" },
    body: {
      en: "An automatic dispenser meters base inks from stored formulas, including Pantone targets inside the ink gamut. The proof is the record the printer signs. The cylinder then leaves Umm Al Quwain.",
      ar: "موزع آلي يعاير الأحبار الأساسية من وصفات مخزنة، ومنها أهداف بانتون ضمن سلسلة الحبر المتاحة. البروفة هي السجل الذي يوقعه المطبعة. ثم تغادر الأسطوانة أم القيوين.",
    },
    description: "Ink, proof and dispatch for a gravure cylinder: stored formulas, including Pantone, then the signed proof.",
  },
];

export function getStep(slug: string) {
  return steps.find((step) => step.slug === slug);
}

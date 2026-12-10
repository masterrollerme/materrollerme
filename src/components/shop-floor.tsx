"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

const photos = [
  {
    src: "/images/uae/shop-base-turn.jpg",
    width: 768,
    height: 1024,
    en: {
      step: "01",
      title: "Base turning",
      body: "The steel base on the CNC lathe, turned under coolant before copper is plated.",
      alt: "A steel gravure cylinder being turned on a CNC lathe under a flood of coolant",
    },
    ar: {
      step: "01",
      title: "خراطة القاعدة",
      body: "القاعدة الفولاذية على المخرطة المبرمجة، تُخرط تحت سائل التبريد قبل طلاء النحاس.",
      alt: "أسطوانة حفر فولاذية تُخرط على مخرطة مبرمجة تحت سائل التبريد",
    },
  },
  {
    src: "/images/uae/shop-copper-turn.jpg",
    width: 707,
    height: 1024,
    en: {
      step: "02",
      title: "Copper surface",
      body: "Copper on the tool. The deposit is turned true before the cylinder is engraved.",
      alt: "A copper-plated gravure cylinder being precision turned, with coolant on the cut",
    },
    ar: {
      step: "02",
      title: "سطح النحاس",
      body: "النحاس تحت الأداة. يُخرط الترسيب باستقامة قبل حفر الأسطوانة.",
      alt: "أسطوانة حفر مطلية بالنحاس تُخرط بدقة، مع سائل تبريد على موضع القطع",
    },
  },
  {
    src: "/images/uae/shop-chrome-finish.jpg",
    width: 768,
    height: 1024,
    en: {
      step: "03",
      title: "Chrome finish",
      body: "Chrome brought to a mirror. The face has to carry the engraving through the run.",
      alt: "A mirror-polished chrome gravure cylinder beside the finishing machine",
    },
    ar: {
      step: "03",
      title: "تشطيب الكروم",
      body: "الكروم حتى يصبح كالمرآة. الوجه يحمل الحفر طوال الإنتاج.",
      alt: "أسطوانة حفر مطلية بالكروم ومصقولة كالمرآة بجانب آلة التشطيب",
    },
  },
];

const storePhotos = [
  {
    src: "/images/uae/shop-chrome-bay.jpg",
    width: 576,
    height: 1024,
    en: {
      step: "04",
      title: "Chrome cylinders",
      body: "Polished chrome cylinders standing in the shop after plating.",
      alt: "Rows of polished chrome gravure cylinders standing in the Umm Al Quwain shop",
    },
    ar: {
      step: "04",
      title: "أسطوانات الكروم",
      body: "أسطوانات كروم مصقولة واقفة في المصنع بعد الطلاء.",
      alt: "صفوف من أسطوانات الحفر المطلية بالكروم والمصقولة، واقفة في مصنع أم القيوين",
    },
  },
  {
    src: "/images/uae/shop-packed.jpg",
    width: 576,
    height: 1024,
    en: {
      step: "05",
      title: "Packed for dispatch",
      body: "Finished cylinders in the store, each in a tube banded for Master Printing Plate Industry.",
      alt: "Finished gravure cylinders packed in cardboard tubes with green Master Printing Plate Industry bands",
    },
    ar: {
      step: "05",
      title: "معبأة للتسليم",
      body: "أسطوانات جاهزة في المستودع، كل واحدة في أنبوب بحزام ماستر برينتنغ بليت إندستري.",
      alt: "أسطوانات حفر جاهزة معبأة في أنابيب كرتون بأشرطة خضراء لماستر برينتنغ بليت إندستري",
    },
  },
];

export function ShopFloor({
  variant = "band",
  includeStore = false,
}: {
  variant?: "band" | "inline";
  includeStore?: boolean;
}) {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const shown = includeStore ? [...photos, ...storePhotos] : photos;

  const grid = (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {shown.map((photo) => {
        const copy = photo[lang];
        return (
          <li key={photo.src}>
            <figure className="group">
              <div className="overflow-hidden bg-dark">
                <Image
                  src={photo.src}
                  alt={copy.alt}
                  width={photo.width}
                  height={photo.height}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <figcaption className={`mt-4 border-t pt-3 ${variant === "band" ? "border-white/20" : "border-line"}`}>
                <p className={`text-[0.68rem] tracking-[0.18em] ${variant === "band" ? "text-yellow" : "text-blue"}`}>
                  {copy.step}
                </p>
                <h3 className={`mt-1 text-xl ${variant === "band" ? "text-paper" : "text-ink"}`}>{copy.title}</h3>
                <p className={`mt-1.5 text-sm leading-6 ${variant === "band" ? "text-paper/70" : "text-muted"}`}>{copy.body}</p>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );

  if (variant === "inline") return grid;

  return (
    <section className="bg-dark text-paper" data-reveal>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow !text-yellow">{ar ? "على الآلة" : "On the machine"}</p>
            <h2 className="font-display mt-3 text-paper">
              {ar ? "المعدن وهو ما زال يُقطع." : "The metal, while it is still being cut."}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-paper/70">
            {ar
              ? "ثلاث مراحل من أرض مصنع أم القيوين: القاعدة الفولاذية، وسطح النحاس، والكروم المصقول كالمرآة."
              : "Three stages from the Umm Al Quwain shop floor: the steel base, the copper surface, and chrome finished to a mirror."}
          </p>
        </div>
        <div className="mt-10">{grid}</div>
        <Link href="/contact" className="mt-10 inline-block text-sm text-yellow">
          {ar ? "العنوان على شارع الاتحاد" : "The address on Al Itehaad Street"} →
        </Link>
      </div>
    </section>
  );
}

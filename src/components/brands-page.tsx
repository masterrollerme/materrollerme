"use client";

import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useI18n } from "@/lib/i18n";

const brands = [
  { en: "Almarai", ar: "المراعي" },
  { en: "Nada", ar: "نادى" },
  { en: "P&G", ar: "بروكتر وغامبل" },
  { en: "Carrefour", ar: "كارفور" },
  { en: "Clorox", ar: "كلوروكس" },
  { en: "Americana", ar: "أمريكانا" },
  { en: "Falcon Pack", ar: "فالكون باك" },
  { en: "Unikai", ar: "يونيكاي" },
  { en: "Al Ain Farms", ar: "مزارع العين" },
];

export function BrandsPage() {
  const { lang } = useI18n();
  const ar = lang === "ar";

  return (
    <article className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-14">
      <Breadcrumbs
        items={[
          { href: "/", en: "Home", ar: "الرئيسية" },
          { en: "Brands", ar: "العلامات" },
        ]}
      />
      <p className="eyebrow mt-6">{ar ? "تغليف حُفرت أسطواناته" : "Packaging engraved here"}</p>
      <h1 className="font-display mt-3 max-w-3xl">
        {ar ? "علامات من العبوات المحفورة." : "Brands from packaging engraved here."}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        {ar
          ? "العلامات أدناه من عرض العبوات التي حُفرت أسطواناتها في أم القيوين. ظهور العلامة يعني أن أسطوانات حُفرت لتلك العبوة."
          : "The marks below are from packaging engraved in Umm Al Quwain. A mark means cylinders were engraved for that pack."}
      </p>
      <ul className="mt-8 flex flex-wrap gap-2">
        {brands.map((brand) => (
          <li key={brand.en} className="border border-line bg-white px-3 py-1 text-sm">
            {brand[lang]}
          </li>
        ))}
      </ul>
      <figure className="mt-8 border border-line bg-white p-3">
        <Image
          src="/images/uae/brands.webp"
          alt={
            ar
              ? "علامات تغليف حُفرت أسطواناتها لدى ماستر برينتنغ بليت إندستري، ومنها المراعي ونادى وبروكتر وغامبل وكارفور وكلوروكس وأمريكانا وفالكون باك ويونيكاي"
              : "Packaging brands Master Printing Plate Industry has engraved cylinders for, including Almarai, Nada, P&G, Carrefour, Clorox, Americana, Falcon Pack and Unikai"
          }
          width={2400}
          height={1200}
          className="h-auto w-full"
          sizes="(min-width: 1152px) 1088px, 100vw"
        />
        <figcaption className="mt-3 text-xs leading-5 text-muted">
          {ar
            ? "من بينها المراعي، نادى، بروكتر وغامبل، كارفور، كلوروكس، أمريكانا، فالكون باك، يونيكاي، ومزارع العين."
            : "Among them: Almarai, Nada, P&G, Carrefour, Clorox, Americana, Falcon Pack, Unikai and Al Ain Farms."}
        </figcaption>
      </figure>
    </article>
  );
}

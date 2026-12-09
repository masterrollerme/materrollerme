"use client";

import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { gallery } from "@/lib/gallery";
import { useI18n } from "@/lib/i18n";

export function GalleryPage() {
  const { lang } = useI18n();
  const ar = lang === "ar";

  return (
    <article className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-14">
      <Breadcrumbs
        items={[
          { href: "/", en: "Home", ar: "الرئيسية" },
          { en: "Gallery", ar: "المعرض" },
        ]}
      />
      <p className="eyebrow mt-6">{ar ? "صور المصنع" : "Plant photographs"}</p>
      <h1 className="font-display mt-3 max-w-3xl">{ar ? "كل صورة على الموقع." : "Every picture on the site."}</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
        {ar
          ? "الصور المستخدمة في الصفحات: خط الطلاء، المقر، الحفر، البروفة، أرض المصنع، والعلامات."
          : "The photographs used across the pages: the plating line, the headquarters, engraving, proofing, the shop floor, and the brands."}
      </p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((photo) => (
          <li key={photo.src}>
            <figure className="border border-line bg-white">
              <Image
                src={photo.src}
                alt={photo.alt[lang]}
                width={photo.width}
                height={photo.height}
                className="aspect-[4/3] w-full bg-field object-contain"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
              />
              <figcaption className="border-t border-line px-4 py-3">
                <p className="text-sm">{photo.caption[lang]}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{photo.alt[lang]}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </article>
  );
}

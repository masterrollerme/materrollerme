"use client";

import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import type { Block } from "@/lib/blocks";
import { useI18n } from "@/lib/i18n";

export function BlocksPage({ blocks }: { blocks: Block[] }) {
  const { lang } = useI18n();
  const ar = lang === "ar";

  return (
    <article className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-14">
      <Breadcrumbs
        items={[
          { href: "/", en: "Home", ar: "الرئيسية" },
          { en: "Blocks", ar: "الأقسام" },
        ]}
      />
      <p className="eyebrow mt-6">{ar ? "أقسام الموقع" : "Site sections"}</p>
      <h1 className="font-display mt-3 max-w-3xl">{ar ? "الأقسام" : "Blocks"}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        {ar
          ? "كل قسم صورة وعنوان ونص قصير، ويفتح صفحة من الموقع."
          : "Each block is a picture, a title and a short text, and it opens a page on this site."}
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {blocks.map((block) => (
          <li key={block.id}>
            <Link href={block.href || "/contact"} className="block border border-line bg-white">
              <Image src={block.image} alt={block.imageAlt[lang]} width={1600} height={1000} className="aspect-[16/9] w-full object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
              <div className="p-5">
                <h2 className="text-2xl">{block.title[lang]}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{block.body[lang]}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

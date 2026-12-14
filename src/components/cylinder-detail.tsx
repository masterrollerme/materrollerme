"use client";

import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/enquiry-form";
import { useI18n } from "@/lib/i18n";
import { familyLabel, type Product } from "@/lib/products";

export function CylinderDetail({ product, catalog }: { product: Product; catalog: Product[] }) {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const related = catalog.filter((item) => item.slug !== product.slug);

  return (
    <article className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-14">
      <Breadcrumbs
        items={[
          { href: "/", en: "Home", ar: "الرئيسية" },
          { href: "/product", en: "Product", ar: "المنتج" },
          { en: product.title.en, ar: product.title.ar },
        ]}
      />
      <p className="mt-4 text-xs tracking-[0.14em] text-blue uppercase">{familyLabel[product.family][lang]}</p>
      <div className="mt-4 grid items-start gap-8 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-5xl sm:text-6xl">{product.headline[lang]}</h1>
          <p className="mt-5 text-lg leading-8 text-muted">{product.summary[lang]}</p>
          <ul className="mt-6 space-y-3">
            {product.points[lang].map((point) => (
              <li key={point} className="border-s-2 border-yellow ps-3 text-sm leading-6">
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {product.uses[lang].map((use) => (
              <span key={use} className="border border-line bg-white px-2 py-1 text-xs">
                {use}
              </span>
            ))}
          </div>
        </div>
        <figure>
          <Image
            src={product.image}
            alt={product.imageNote[lang]}
            width={product.width}
            height={product.height}
            className="h-auto w-full object-cover"
            sizes="(min-width: 1024px) 42vw, 100vw"
            priority
          />
          <figcaption className="mt-2 text-xs leading-5 text-muted">{product.imageNote[lang]}</figcaption>
        </figure>
      </div>

      <section className="mt-14 border border-line bg-white p-5 sm:p-8">
        <h2 className="font-display text-4xl">{ar ? "اطلب هذه الأسطوانة" : "Ask for this cylinder"}</h2>
        <p className="mt-2 mb-6 max-w-xl text-sm text-muted">
          {ar
            ? "اذكروا المطبعة وطول التكرار والموعد. نرد على واتساب المصنع."
            : "Tell us the press, the repeat and the date you need it. The reply comes back on WhatsApp."}
        </p>
        <EnquiryForm preset={product.slug} catalog={catalog} page={`/product/${product.slug}`} />
      </section>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-sm tracking-[0.16em] text-muted uppercase">{ar ? "صفحات المنتجات الأخرى" : "Other product pages"}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} href={`/product/${item.slug}`} className="border border-line p-4 hover:border-ink">
                {item.title[lang]}
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

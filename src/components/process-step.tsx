"use client";

import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useI18n } from "@/lib/i18n";
import { steps, type Step } from "@/lib/steps";

export function ProcessStep({ step }: { step: Step }) {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const others = steps.filter((item) => item.slug !== step.slug);

  return (
    <article className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-14">
      <Breadcrumbs
        items={[
          { href: "/", en: "Home", ar: "الرئيسية" },
          { href: "/process", en: "Process", ar: "طريقة العمل" },
          { en: step.title.en, ar: step.title.ar },
        ]}
      />
      <p className="eyebrow mt-6">{ar ? "طريقة العمل" : "Process"}</p>
      <h1 className="font-display mt-3 max-w-3xl">{step.title[lang]}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{step.body[lang]}</p>
      <section className="mt-12">
        <h2 className="text-sm tracking-[0.16em] text-muted uppercase">{ar ? "بقية المراحل" : "Other process pages"}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {others.map((item) => (
            <Link key={item.slug} href={`/process/${item.slug}`} className="border border-line p-4 hover:border-ink">
              {item.title[lang]}
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}

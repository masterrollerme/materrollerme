"use client";

import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useI18n } from "@/lib/i18n";
import type { Post } from "@/lib/posts";

export function BlogIndex({ posts }: { posts: Post[] }) {
  const { lang } = useI18n();
  const ar = lang === "ar";

  return (
    <article className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-14">
      <Breadcrumbs
        items={[
          { href: "/", en: "Home", ar: "الرئيسية" },
          { en: "Blog", ar: "المدونة" },
        ]}
      />
      <p className="eyebrow mt-6">{ar ? "ملاحظات" : "Notes"}</p>
      <h1 className="font-display mt-3 max-w-3xl">{ar ? "المدونة" : "Blog"}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        {ar
          ? "مقالات عن حفر الأسطوانات في أم القيوين، ومنها مقارنة الليزر والحفر الكهربائي."
          : "Notes on cylinder engraving in Umm Al Quwain, including the comparison of laser and electromechanical engraving."}
      </p>
      <ul className="mt-10 grid gap-4">
        <li>
          <Link href="/blog/laser-vs-electro" className="block border border-line bg-white p-5 hover:border-ink">
            <p className="text-xs tracking-[0.14em] text-blue uppercase">{ar ? "مقارنة" : "Comparison"}</p>
            <h2 className="font-display mt-2 text-3xl">
              {ar ? "الليزر والحفر الكهروميكانيكي" : "Laser vs electromechanical gravure engraving"}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              {ar
                ? "الخلايا على شكل V وU، ونقل الحبر، ومتى يُستخدم كل أسلوب."
                : "V-cells and U-cells, ink transfer, and when each method is used."}
            </p>
          </Link>
        </li>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.slug}`} className="block border border-line bg-white p-5 hover:border-ink">
              {post.image && <img src={post.image} alt="" className="mb-4 h-48 w-full object-cover" />}
              <h2 className="font-display text-3xl">{ar && post.title_ar ? post.title_ar : post.title}</h2>
              {(ar ? post.excerpt_ar || post.excerpt : post.excerpt) && (
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{ar && post.excerpt_ar ? post.excerpt_ar : post.excerpt}</p>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

"use client";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { useI18n } from "@/lib/i18n";
import type { Post } from "@/lib/posts";

function paragraphs(value: string) {
  return value
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function BlogPost({ post }: { post: Post }) {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const title = ar && post.title_ar ? post.title_ar : post.title;
  const body = ar && post.body_ar ? post.body_ar : post.body;

  return (
    <article className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-14">
      <Breadcrumbs
        items={[
          { href: "/", en: "Home", ar: "الرئيسية" },
          { href: "/blog", en: "Blog", ar: "المدونة" },
          { en: post.title, ar: post.title_ar || post.title },
        ]}
      />
      <h1 className="font-display mt-6">{title}</h1>
      {post.image && <img src={post.image} alt="" className="mt-6 h-auto w-full object-cover" />}
      <div className="mt-6 space-y-4 text-lg leading-8">
        {paragraphs(body).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

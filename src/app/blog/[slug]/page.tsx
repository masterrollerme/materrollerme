import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPost } from "@/components/blog-post";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/company";
import { publishedPost, publishedPosts } from "@/lib/posts";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const instant = false;

export async function generateStaticParams() {
  const posts = await publishedPosts();
  if (posts.length === 0) return [{ slug: "__placeholder__" }];
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "__placeholder__") return { title: "Blog", robots: { index: false, follow: false } };
  const post = await publishedPost(slug);
  if (!post) return { title: "Blog", robots: { index: false, follow: false } };
  return pageMeta({
    title: post.title,
    description: post.excerpt || post.body.slice(0, 180),
    path: `/blog/${post.slug}`,
    image: post.image || "/images/uae/hero.webp",
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "__placeholder__") notFound();
  const post = await publishedPost(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt || post.body.slice(0, 180),
          image: post.image ? `${siteUrl}${post.image}` : undefined,
          datePublished: post.created_at,
          dateModified: post.updated_at,
          mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
          author: { "@id": `${siteUrl}/#organization` },
          publisher: { "@id": `${siteUrl}/#organization` },
          inLanguage: "en",
        }}
      />
      <BlogPost post={post} />
    </>
  );
}

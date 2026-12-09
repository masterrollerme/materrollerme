import { BlogIndex } from "@/components/blog-index";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/company";
import { publishedPosts } from "@/lib/posts";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const instant = false;

export const metadata = pageMeta({
  title: "Blog",
  description:
    "Notes on rotogravure cylinder engraving in the UAE, including laser gravure and electromechanical engraving at Master Printing Plate Industry in Umm Al Quwain.",
  path: "/blog",
});

export default async function Page() {
  const posts = await publishedPosts();
  const list = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Master Roller UAE blog",
    url: `${siteUrl}/blog`,
    blogPost: [
      { "@type": "BlogPosting", headline: "Laser vs electromechanical gravure engraving", url: `${siteUrl}/blog/laser-vs-electro` },
      ...posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: `${siteUrl}/blog/${post.slug}`,
      })),
    ],
  };

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <JsonLd data={list} />
      <BlogIndex posts={posts} />
    </>
  );
}

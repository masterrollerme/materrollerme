import type { MetadataRoute } from "next";
import { readFileSync } from "fs";
import path from "path";
import { siteUrl } from "@/lib/company";
import { products } from "@/lib/products";
import type { Post } from "@/lib/posts";
import { steps } from "@/lib/steps";

const updated = new Date("2026-11-25");

function publishedSlugs() {
  try {
    const raw = readFileSync(path.join(process.cwd(), "content", "store.json"), "utf8");
    const data = JSON.parse(raw) as { posts?: Post[] };
    return (data.posts ?? []).filter((post) => post.published).map((post) => `/blog/${post.slug}`);
  } catch {
    return [];
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/product",
    "/process",
    "/brands",
    "/contact",
    "/gallery",
    "/blog",
    "/blog/laser-vs-electro",
    ...publishedSlugs(),
    ...products.map((product) => `/product/${product.slug}`),
    ...steps.map((step) => `/process/${step.slug}`),
  ];
  return pages.map((page) => ({
    url: `${siteUrl}${page}`,
    lastModified: updated,
    changeFrequency: page === "" || page === "/product" || page === "/blog" ? "weekly" : "monthly",
    priority: page === "" ? 1 : page === "/product" ? 0.9 : page.startsWith("/product/") ? 0.8 : 0.7,
  }));
}

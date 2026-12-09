import { readStore } from "@/lib/content";

export type Post = {
  id: string;
  slug: string;
  title: string;
  title_ar: string | null;
  excerpt: string | null;
  excerpt_ar: string | null;
  body: string;
  body_ar: string | null;
  image: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
};

export async function allPosts() {
  const store = await readStore();
  return [...store.posts].sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
}

export async function publishedPosts(): Promise<Post[]> {
  const posts = await allPosts();
  return posts.filter((post) => post.published);
}

export async function publishedPost(slug: string): Promise<Post | null> {
  const posts = await publishedPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export async function postById(id: string): Promise<Post | null> {
  const posts = await allPosts();
  return posts.find((post) => post.id === id) ?? null;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

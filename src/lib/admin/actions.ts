"use server";

import { randomBytes } from "crypto";
import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clearSession, passwordMatches, writeSession } from "@/lib/admin/session";
import { getAdmin } from "@/lib/admin/auth";
import { isBuiltInProduct, readStore, writeStore, type ProductPatch } from "@/lib/content";
import { defaultBlocks, type Block } from "@/lib/blocks";
import { familyLabel, type Family, type Product } from "@/lib/products";
import type { FormState } from "@/lib/admin/form-state";
import { slugify } from "@/lib/posts";

const reserved = new Set(["laser-vs-electro"]);

const imageTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

function text(formData: FormData, key: string, max: number) {
  return String(formData.get(key) ?? "").trim().slice(0, max);
}

async function saveImage(formData: FormData, field: string) {
  const file = formData.get(field);
  if (!(file instanceof File) || file.size === 0) return null;
  if (file.size > 8 * 1024 * 1024) return { error: "Use an image under 8 MB." } as const;
  const ext = imageTypes[file.type];
  if (!ext) return { error: "Use a JPG, PNG, WEBP or GIF image." } as const;
  const name = `${Date.now()}-${randomBytes(4).toString("hex")}.${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return { path: `/uploads/${name}` } as const;
}

export async function signIn(_state: FormState, formData: FormData): Promise<FormState> {
  const email = text(formData, "email", 200);
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Email and password are required." };
  if (!passwordMatches(email, password)) return { error: "Email or password is not recognised." };
  await writeSession(email.trim().toLowerCase());
  redirect("/admin");
}

export async function signOut() {
  await clearSession();
  redirect("/admin/login");
}

export async function savePost(_state: FormState, formData: FormData): Promise<FormState> {
  const admin = await getAdmin();
  if (!admin) return { error: "Sign in again." };

  const id = text(formData, "id", 80);
  const title = text(formData, "title", 180);
  const body = text(formData, "body", 20000);
  const slug = slugify(text(formData, "slug", 80) || title);
  if (!title || !body) return { error: "English title and body are required." };
  if (!slug || reserved.has(slug)) return { error: "Choose a different web address for this post." };

  const image = await saveImage(formData, "image");
  if (image && "error" in image) return { error: image.error ?? "The image could not be saved." };

  const store = await readStore();
  if (store.posts.some((post) => post.slug === slug && post.id !== id)) {
    return { error: "Another post already uses that web address." };
  }

  const now = new Date().toISOString();
  const current = store.posts.find((post) => post.id === id);
  const row = {
    id: current?.id ?? randomUUID(),
    slug,
    title,
    title_ar: text(formData, "title_ar", 180) || null,
    excerpt: text(formData, "excerpt", 400) || null,
    excerpt_ar: text(formData, "excerpt_ar", 400) || null,
    body,
    body_ar: text(formData, "body_ar", 20000) || null,
    image: image && "path" in image ? image.path : formData.get("clear_image") === "on" ? null : (current?.image ?? null),
    published: formData.get("published") === "on",
    created_at: current?.created_at ?? now,
    updated_at: now,
  };

  store.posts = current ? store.posts.map((post) => (post.id === current.id ? row : post)) : [row, ...store.posts];
  await writeStore(store);
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  redirect("/admin/posts");
}

export async function deletePost(formData: FormData) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  const id = text(formData, "id", 80);
  const store = await readStore();
  store.posts = store.posts.filter((post) => post.id !== id);
  await writeStore(store);
  revalidatePath("/blog");
  redirect("/admin/posts");
}

function lines(formData: FormData, key: string) {
  return text(formData, key, 2000)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 8);
}

function familyOf(value: string): Family {
  return value in familyLabel ? (value as Family) : "packaging";
}

export async function saveProduct(_state: FormState, formData: FormData): Promise<FormState> {
  const admin = await getAdmin();
  if (!admin) return { error: "Sign in again." };

  const creating = formData.get("create") === "yes";
  const titleEn = text(formData, "title_en", 180);
  const summaryEn = text(formData, "summary_en", 600);
  const slug = slugify(text(formData, "slug", 80) || titleEn);
  if (!titleEn || !summaryEn) return { error: "English title and summary are required." };
  if (!slug) return { error: "Choose a web address for this product." };

  const image = await saveImage(formData, "image");
  if (image && "error" in image) return { error: image.error ?? "The image could not be saved." };

  const store = await readStore();
  const builtIn = isBuiltInProduct(slug);
  const extraIndex = store.extraProducts.findIndex((product) => product.slug === slug);
  if (creating && (builtIn || extraIndex >= 0)) return { error: "Another product already uses that web address." };
  if (!creating && !builtIn && extraIndex < 0) return { error: "That product is not on the site." };

  const points = { en: lines(formData, "points_en"), ar: lines(formData, "points_ar") };
  const uses = { en: lines(formData, "uses_en"), ar: lines(formData, "uses_ar") };
  const copy = {
    title: { en: titleEn, ar: text(formData, "title_ar", 180) },
    headline: { en: text(formData, "headline_en", 220) || titleEn, ar: text(formData, "headline_ar", 220) },
    summary: { en: summaryEn, ar: text(formData, "summary_ar", 600) },
    imageNote: { en: text(formData, "note_en", 240) || titleEn, ar: text(formData, "note_ar", 240) },
  };

  if (extraIndex >= 0) {
    const current = store.extraProducts[extraIndex];
    store.extraProducts[extraIndex] = {
      ...current,
      ...copy,
      family: familyOf(text(formData, "family", 40)),
      points: points.en.length ? points : current.points,
      uses: uses.en.length ? uses : current.uses,
      image: image && "path" in image ? image.path : current.image,
      width: image && "path" in image ? 1600 : current.width,
      height: image && "path" in image ? 1000 : current.height,
    };
  } else if (creating) {
    if (!(image && "path" in image)) return { error: "Add a photograph for the new product." };
    const product: Product = {
      slug,
      family: familyOf(text(formData, "family", 40)),
      image: image.path,
      width: 1600,
      height: 1000,
      ...copy,
      seoTitle: titleEn,
      seoDescription: summaryEn,
      points: points.en.length ? points : { en: [summaryEn], ar: copy.summary.ar ? [copy.summary.ar] : [] },
      uses: uses.en.length ? uses : { en: [titleEn], ar: copy.title.ar ? [copy.title.ar] : [] },
    };
    store.extraProducts.push(product);
  } else {
    const previous = store.products[slug] ?? {};
    const restore = formData.get("restore_image") === "on";
    const patch: ProductPatch = { ...previous, ...copy, points, uses };
    if (!points.en.length) delete patch.points;
    if (!uses.en.length) delete patch.uses;
    if (restore) {
      delete patch.image;
      delete patch.width;
      delete patch.height;
    } else if (image && "path" in image) {
      patch.image = image.path;
      patch.width = 1600;
      patch.height = 1000;
    }
    store.products[slug] = patch;
  }

  store.hiddenProducts = store.hiddenProducts.filter((item) => item !== slug);
  await writeStore(store);
  revalidatePath("/");
  revalidatePath("/product");
  revalidatePath(`/product/${slug}`);
  revalidatePath("/contact");
  redirect("/admin/products");
}

export async function deleteProduct(formData: FormData) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  const slug = text(formData, "slug", 80);
  const store = await readStore();
  store.extraProducts = store.extraProducts.filter((product) => product.slug !== slug);
  delete store.products[slug];
  if (!store.hiddenProducts.includes(slug)) store.hiddenProducts.push(slug);
  await writeStore(store);
  revalidatePath("/");
  revalidatePath("/product");
  revalidatePath(`/product/${slug}`);
  redirect("/admin/products");
}

function blockFromForm(formData: FormData, id: string, image: string, previous?: Block): Block {
  return {
    id,
    title: { en: text(formData, "title_en", 180), ar: text(formData, "title_ar", 180) },
    body: { en: text(formData, "body_en", 800), ar: text(formData, "body_ar", 800) },
    image,
    imageAlt: {
      en: text(formData, "alt_en", 240) || text(formData, "title_en", 180),
      ar: text(formData, "alt_ar", 240),
    },
    href: text(formData, "href", 120) || previous?.href || "/contact",
  };
}

export async function saveBlock(_state: FormState, formData: FormData): Promise<FormState> {
  const admin = await getAdmin();
  if (!admin) return { error: "Sign in again." };

  const creating = formData.get("create") === "yes";
  const titleEn = text(formData, "title_en", 180);
  const bodyEn = text(formData, "body_en", 800);
  if (!titleEn || !bodyEn) return { error: "English title and text are required." };

  const image = await saveImage(formData, "image");
  if (image && "error" in image) return { error: image.error ?? "The image could not be saved." };

  const store = await readStore();
  const blocks = store.blocks ? [...store.blocks] : [...defaultBlocks];
  const id = creating ? randomUUID() : text(formData, "id", 80);
  const index = blocks.findIndex((block) => block.id === id);
  if (!creating && index < 0) return { error: "That block is not on the site." };
  if (creating && !(image && "path" in image)) return { error: "Add a photograph for the new block." };

  const current = index >= 0 ? blocks[index] : undefined;
  const next = blockFromForm(formData, id, image && "path" in image ? image.path : current?.image || "/images/uae/hero.webp", current);
  if (index >= 0) blocks[index] = next;
  else blocks.push(next);
  store.blocks = blocks;
  await writeStore(store);
  revalidatePath("/");
  revalidatePath("/blocks");
  redirect("/admin/blocks");
}

export async function deleteBlock(formData: FormData) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  const id = text(formData, "id", 80);
  const store = await readStore();
  const blocks = store.blocks ? [...store.blocks] : [...defaultBlocks];
  store.blocks = blocks.filter((block) => block.id !== id);
  await writeStore(store);
  revalidatePath("/");
  revalidatePath("/blocks");
  redirect("/admin/blocks");
}

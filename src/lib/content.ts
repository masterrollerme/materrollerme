import { promises as fs } from "fs";
import path from "path";
import { defaultBlocks, type Block } from "@/lib/blocks";
import { products as defaults, type LocaleText, type Product } from "@/lib/products";
import type { Post } from "@/lib/posts";

export type ProductPatch = {
  image?: string;
  width?: number;
  height?: number;
  title?: LocaleText;
  headline?: LocaleText;
  summary?: LocaleText;
  imageNote?: LocaleText;
  points?: { en: string[]; ar: string[] };
  uses?: { en: string[]; ar: string[] };
};

type Store = {
  posts: Post[];
  products: Record<string, ProductPatch>;
  extraProducts: Product[];
  hiddenProducts: string[];
  blocks: Block[] | null;
};

const file = path.join(process.cwd(), "content", "store.json");

const empty: Store = { posts: [], products: {}, extraProducts: [], hiddenProducts: [], blocks: null };

export async function readStore(): Promise<Store> {
  try {
    const raw = await fs.readFile(file, "utf8");
    const data = JSON.parse(raw) as Partial<Store>;
    return {
      posts: Array.isArray(data.posts) ? data.posts : [],
      products: data.products && typeof data.products === "object" ? data.products : {},
      extraProducts: Array.isArray(data.extraProducts) ? data.extraProducts : [],
      hiddenProducts: Array.isArray(data.hiddenProducts) ? data.hiddenProducts : [],
      blocks: Array.isArray(data.blocks) ? data.blocks : null,
    };
  } catch {
    return empty;
  }
}

export async function writeStore(store: Store) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, `${JSON.stringify(store, null, 2)}\n`);
}

function text(base: LocaleText, patch?: LocaleText): LocaleText {
  if (!patch) return base;
  return {
    en: patch.en.trim() || base.en,
    ar: patch.ar.trim() || base.ar,
  };
}

export function applyPatch(product: Product, patch?: ProductPatch): Product {
  if (!patch) return product;
  return {
    ...product,
    image: patch.image || product.image,
    width: patch.width || product.width,
    height: patch.height || product.height,
    title: text(product.title, patch.title),
    headline: text(product.headline, patch.headline),
    summary: text(product.summary, patch.summary),
    imageNote: text(product.imageNote, patch.imageNote),
    points: patch.points?.en.length ? patch.points : product.points,
    uses: patch.uses?.en.length ? patch.uses : product.uses,
  };
}

export async function catalog(): Promise<Product[]> {
  const store = await readStore();
  const hidden = new Set(store.hiddenProducts);
  const builtIn = defaults
    .filter((product) => !hidden.has(product.slug))
    .map((product) => applyPatch(product, store.products[product.slug]));
  const extras = store.extraProducts.filter((product) => !hidden.has(product.slug));
  return [...builtIn, ...extras];
}

export async function blockList(): Promise<Block[]> {
  const store = await readStore();
  return store.blocks ?? defaultBlocks;
}

export async function blockById(id: string) {
  const blocks = await blockList();
  return blocks.find((block) => block.id === id) ?? null;
}

export function isBuiltInProduct(slug: string) {
  return defaults.some((product) => product.slug === slug);
}

export async function catalogProduct(slug: string) {
  const items = await catalog();
  return items.find((product) => product.slug === slug) ?? null;
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { catalogProduct } from "@/lib/content";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await catalogProduct(slug);
  return { title: product ? `Edit ${product.title.en}` : "Edit product" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await catalogProduct(slug);
  if (!product) notFound();

  return (
    <div>
      <header className="admin-page">
        <p>
          <Link href="/admin/products">Products</Link>
        </p>
        <h1 className="mt-2">{product.title.en}</h1>
        <p>/product/{product.slug}</p>
      </header>
      <div className="admin-card max-w-3xl">
        <ProductForm product={product} />
      </div>
    </div>
  );
}

import Link from "next/link";
import { ProductForm } from "@/components/admin/product-form";

export const instant = false;

export const metadata = { title: "Add product" };

export default function Page() {
  return (
    <div>
      <header className="admin-page">
        <p>
          <Link href="/admin/products">Products</Link>
        </p>
        <h1 className="mt-2">Add product</h1>
        <p>This creates a new page at /product/the-name-you-write.</p>
      </header>
      <div className="admin-card max-w-3xl">
        <ProductForm />
      </div>
    </div>
  );
}

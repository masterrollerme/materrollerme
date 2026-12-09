import Link from "next/link";
import { catalog } from "@/lib/content";

export const instant = false;

export const metadata = { title: "Products" };

export default async function Page() {
  const products = await catalog();

  return (
    <div>
      <header className="admin-page flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1>Products</h1>
          <p>These are the product pages on the site now. Open one to update it, or add a product with the same fields.</p>
        </div>
        <Link href="/admin/products/new" className="btn btn-ink">
          Add product
        </Link>
      </header>
      <ul className="admin-products">
        {products.map((product) => (
          <li key={product.slug}>
            <Link href={`/admin/products/${product.slug}`} className="admin-product">
              <img src={product.image} alt={product.imageNote.en} />
              <span>{product.title.en}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

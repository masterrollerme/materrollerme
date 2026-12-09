import Link from "next/link";
import { blockList } from "@/lib/content";

export const instant = false;

export const metadata = { title: "Blocks" };

export default async function Page() {
  const blocks = await blockList();

  return (
    <div>
      <header className="admin-page flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1>Blocks</h1>
          <p>These sections are on the site now. A new block uses the same four parts: photograph, title, text, and the page it opens.</p>
        </div>
        <Link href="/admin/blocks/new" className="btn btn-ink">
          Add block
        </Link>
      </header>
      <ul className="admin-products">
        {blocks.map((block) => (
          <li key={block.id}>
            <Link href={`/admin/blocks/${block.id}`} className="admin-product">
              <img src={block.image} alt={block.imageAlt.en} />
              <span>{block.title.en}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

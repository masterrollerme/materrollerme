import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockForm } from "@/components/admin/block-form";
import { blockById } from "@/lib/content";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const block = await blockById(id);
  return { title: block ? `Edit ${block.title.en}` : "Edit block" };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const block = await blockById(id);
  if (!block) notFound();

  return (
    <div>
      <header className="admin-page">
        <p>
          <Link href="/admin/blocks">Blocks</Link>
        </p>
        <h1 className="mt-2">{block.title.en}</h1>
        <p>Opens {block.href}</p>
      </header>
      <div className="admin-card max-w-3xl">
        <BlockForm block={block} />
      </div>
    </div>
  );
}

import Link from "next/link";
import { BlockForm } from "@/components/admin/block-form";

export const instant = false;

export const metadata = { title: "Add block" };

export default function Page() {
  return (
    <div>
      <header className="admin-page">
        <p>
          <Link href="/admin/blocks">Blocks</Link>
        </p>
        <h1 className="mt-2">Add block</h1>
        <p>Copy the shape of the current blocks: one picture, one title, one short text, and a page link.</p>
      </header>
      <div className="admin-card max-w-3xl">
        <BlockForm />
      </div>
    </div>
  );
}

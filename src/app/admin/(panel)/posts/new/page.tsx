import Link from "next/link";
import { PostForm } from "@/components/admin/post-form";

export const instant = false;

export const metadata = { title: "New post" };

export default function Page() {
  return (
    <div>
      <header className="admin-page">
        <h1>New post</h1>
        <p>
          Use the same shape as <Link href="/admin/posts/guide">the article already on the site</Link>: title, Arabic title, excerpt, one picture, then the body with a blank line between paragraphs.
        </p>
      </header>
      <div className="admin-card max-w-3xl">
        <PostForm />
      </div>
    </div>
  );
}

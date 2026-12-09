import Link from "next/link";
import { PostForm } from "@/components/admin/post-form";
import { examplePost } from "@/lib/example-post";

export const instant = false;

export const metadata = { title: "Current blog article" };

export default function Page() {
  return (
    <div>
      <header className="admin-page">
        <p>
          <Link href="/admin/posts">Blog</Link>
        </p>
        <h1 className="mt-2">How this article is written</h1>
        <p>
          This is the post already on the website. A new post uses the same boxes. Leave a blank line between paragraphs. This page is only the example, so the fields cannot be saved from here.
        </p>
      </header>
      <div className="admin-card mb-4 max-w-3xl">
        <ol className="grid gap-2 text-sm leading-6">
          <li>1. English title, then the Arabic title.</li>
          <li>2. A short excerpt in both languages. This is the line under the title on the blog list.</li>
          <li>3. One cover picture.</li>
          <li>4. The body. One paragraph, a blank line, then the next paragraph. The same again in Arabic.</li>
          <li>5. Leave Published ticked when the post should appear on the site.</li>
        </ol>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/admin/posts/new" className="btn btn-ink">
            Write a new post
          </Link>
          <a href="/blog/laser-vs-electro" className="btn btn-line" target="_blank" rel="noreferrer">
            View on the website
          </a>
        </div>
      </div>
      <div className="admin-card max-w-3xl">
        <PostForm post={examplePost} guide />
      </div>
    </div>
  );
}

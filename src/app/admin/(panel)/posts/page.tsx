import Link from "next/link";
import { examplePost } from "@/lib/example-post";
import { allPosts } from "@/lib/posts";

export const instant = false;

export const metadata = { title: "Blog" };

export default async function Page() {
  const posts = await allPosts();

  return (
    <div>
      <header className="admin-page flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1>Blog</h1>
          <p>
            The article already on the website is listed first. Open it to see how a title, an Arabic title, an excerpt, a picture and the body are filled, then write the next post the same way.
          </p>
        </div>
        <Link href="/admin/posts/new" className="btn btn-ink">
          New post
        </Link>
      </header>
      <ul className="admin-list">
        <li className="admin-row">
          <div className="min-w-0">
            <Link href="/admin/posts/guide">
              <strong>{examplePost.title}</strong>
            </Link>
            <small>On the website now · /blog/{examplePost.slug}</small>
          </div>
          <span className="admin-badge is-live">On the site</span>
        </li>
        {posts.map((post) => (
          <li key={post.id} className="admin-row">
            <div className="min-w-0">
              <Link href={`/admin/posts/${post.id}`}>
                <strong>{post.title}</strong>
              </Link>
              <small>/blog/{post.slug}</small>
            </div>
            <span className={`admin-badge ${post.published ? "is-live" : ""}`}>{post.published ? "Published" : "Draft"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

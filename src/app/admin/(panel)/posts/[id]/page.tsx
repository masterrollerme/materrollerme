import { notFound } from "next/navigation";
import { PostForm } from "@/components/admin/post-form";
import { postById } from "@/lib/posts";

export const instant = false;

export const metadata = { title: "Edit post" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await postById(id);
  if (!post) notFound();

  return (
    <div>
      <header className="admin-page">
        <h1>Edit post</h1>
        <p>/blog/{post.slug}</p>
      </header>
      <div className="admin-card max-w-3xl">
        <PostForm post={post} />
      </div>
    </div>
  );
}

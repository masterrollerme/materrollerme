"use client";

import { useActionState } from "react";
import { deletePost, savePost } from "@/lib/admin/actions";
import { initialFormState } from "@/lib/admin/form-state";
import type { Post } from "@/lib/posts";

export function PostForm({ post, guide = false }: { post?: Post; guide?: boolean }) {
  const [state, action, pending] = useActionState(savePost, initialFormState);

  return (
    <form action={guide ? undefined : action} className="grid max-w-3xl gap-4">
      {post && !guide && <input type="hidden" name="id" value={post.id} />}
      <label className="grid gap-1.5 text-sm">
        <span>Title</span>
        <input className="field" name="title" defaultValue={post?.title ?? ""} required readOnly={guide} />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Arabic title</span>
        <input className="field" name="title_ar" defaultValue={post?.title_ar ?? ""} dir="rtl" readOnly={guide} />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Web address</span>
        <input className="field" name="slug" defaultValue={post?.slug ?? ""} placeholder="left blank, taken from the title" readOnly={guide} />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Excerpt</span>
        <textarea className="field min-h-20" name="excerpt" defaultValue={post?.excerpt ?? ""} readOnly={guide} />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Arabic excerpt</span>
        <textarea className="field min-h-20" name="excerpt_ar" defaultValue={post?.excerpt_ar ?? ""} dir="rtl" readOnly={guide} />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Cover image</span>
        {post?.image && (
          <img
            src={post.image}
            alt={post.title}
            className="mb-2 h-32 w-full object-cover"
          />
        )}
        {!guide && <input className="field" name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" />}
      </label>
      {post?.image && !guide && (
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="clear_image" />
          Remove the cover image
        </label>
      )}
      <label className="grid gap-1.5 text-sm">
        <span>Body</span>
        <textarea className="field min-h-56" name="body" defaultValue={post?.body ?? ""} required readOnly={guide} />
        <span className="text-xs text-muted">Leave a blank line between paragraphs.</span>
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Arabic body</span>
        <textarea className="field min-h-56" name="body_ar" defaultValue={post?.body_ar ?? ""} dir="rtl" readOnly={guide} />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="published" defaultChecked={post?.published ?? false} disabled={guide} />
        Published
      </label>
      {!guide && state.error && <p className="admin-error">{state.error}</p>}
      {!guide && (
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn btn-ink" disabled={pending}>
          {pending ? "Saving" : "Save post"}
        </button>
        {post && (
          <button
            type="submit"
            formAction={deletePost}
            className="btn btn-line"
            onClick={(event) => {
              if (!window.confirm("Delete this post?")) event.preventDefault();
            }}
          >
            Delete
          </button>
        )}
      </div>
      )}
    </form>
  );
}

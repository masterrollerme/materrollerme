"use client";

import { useActionState } from "react";
import { deleteBlock, saveBlock } from "@/lib/admin/actions";
import { initialFormState } from "@/lib/admin/form-state";
import type { Block } from "@/lib/blocks";

export function BlockForm({ block }: { block?: Block }) {
  const [state, action, pending] = useActionState(saveBlock, initialFormState);

  return (
    <form action={action} className="grid max-w-3xl gap-4">
      {block ? <input type="hidden" name="id" value={block.id} /> : <input type="hidden" name="create" value="yes" />}
      <p className="admin-muted">
        A block needs a picture, a title, a short text, and the page it should open. The blocks already on the site follow that same shape.
      </p>
      {block && (
        <figure>
          <img src={block.image} alt={block.imageAlt.en} className="h-48 w-full rounded-lg object-cover" />
        </figure>
      )}
      <label className="grid gap-1.5 text-sm">
        <span>{block ? "Replace the photograph" : "Photograph"}</span>
        <input className="field" name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required={!block} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          <span>Title</span>
          <input className="field" name="title_en" defaultValue={block?.title.en ?? ""} required />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span>Arabic title</span>
          <input className="field" name="title_ar" defaultValue={block?.title.ar ?? ""} dir="rtl" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm">
        <span>Text</span>
        <textarea className="field min-h-28" name="body_en" defaultValue={block?.body.en ?? ""} required />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Arabic text</span>
        <textarea className="field min-h-28" name="body_ar" defaultValue={block?.body.ar ?? ""} dir="rtl" />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Opens this page</span>
        <input className="field" name="href" defaultValue={block?.href ?? "/about"} placeholder="/about" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          <span>Image description</span>
          <input className="field" name="alt_en" defaultValue={block?.imageAlt.en ?? ""} />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span>Arabic image description</span>
          <input className="field" name="alt_ar" defaultValue={block?.imageAlt.ar ?? ""} dir="rtl" />
        </label>
      </div>
      {state.error && <p className="admin-error">{state.error}</p>}
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn btn-ink" disabled={pending}>
          {pending ? "Saving" : block ? "Update block" : "Add block"}
        </button>
        {block && (
          <button
            type="submit"
            formAction={deleteBlock}
            className="btn btn-line"
            onClick={(event) => {
              if (!window.confirm("Delete this block?")) event.preventDefault();
            }}
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}

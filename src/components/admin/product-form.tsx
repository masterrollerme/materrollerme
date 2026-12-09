"use client";

import { useActionState } from "react";
import { deleteProduct, saveProduct } from "@/lib/admin/actions";
import { initialFormState } from "@/lib/admin/form-state";
import { familyLabel, type Product } from "@/lib/products";

export function ProductForm({ product }: { product?: Product }) {
  const [state, action, pending] = useActionState(saveProduct, initialFormState);

  return (
    <form action={action} className="grid max-w-3xl gap-4">
      {product ? <input type="hidden" name="slug" value={product.slug} /> : <input type="hidden" name="create" value="yes" />}
      <p className="admin-muted">
        A product page needs a photograph, a title, a headline and a short summary. The products already on the site are filled in the same way.
      </p>
      {product && (
        <figure>
          <img src={product.image} alt={product.imageNote.en} className="h-56 w-full rounded-lg object-cover" />
        </figure>
      )}
      <label className="grid gap-1.5 text-sm">
        <span>{product ? "Replace the photograph" : "Photograph"}</span>
        <input className="field" name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required={!product} />
      </label>
      {product && (
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="restore_image" />
          Use the original photograph
        </label>
      )}
      {!product && (
        <label className="grid gap-1.5 text-sm">
          <span>Group</span>
          <select className="field" name="family" defaultValue="packaging">
            {Object.entries(familyLabel).map(([value, label]) => (
              <option key={value} value={value}>
                {label.en}
              </option>
            ))}
          </select>
        </label>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          <span>Title</span>
          <input className="field" name="title_en" defaultValue={product?.title.en ?? ""} required />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span>Arabic title</span>
          <input className="field" name="title_ar" defaultValue={product?.title.ar ?? ""} dir="rtl" />
        </label>
        <label className="grid gap-1.5 text-sm sm:col-span-2">
          <span>Headline</span>
          <input className="field" name="headline_en" defaultValue={product?.headline.en ?? ""} />
        </label>
        <label className="grid gap-1.5 text-sm sm:col-span-2">
          <span>Arabic headline</span>
          <input className="field" name="headline_ar" defaultValue={product?.headline.ar ?? ""} dir="rtl" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm">
        <span>Summary</span>
        <textarea className="field min-h-28" name="summary_en" defaultValue={product?.summary.en ?? ""} required />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Arabic summary</span>
        <textarea className="field min-h-28" name="summary_ar" defaultValue={product?.summary.ar ?? ""} dir="rtl" />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Image caption</span>
        <input className="field" name="note_en" defaultValue={product?.imageNote.en ?? ""} />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Arabic caption</span>
        <input className="field" name="note_ar" defaultValue={product?.imageNote.ar ?? ""} dir="rtl" />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Points, one per line</span>
        <textarea className="field min-h-24" name="points_en" defaultValue={product?.points.en.join("\n") ?? ""} />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Arabic points, one per line</span>
        <textarea className="field min-h-24" name="points_ar" defaultValue={product?.points.ar.join("\n") ?? ""} dir="rtl" />
      </label>
      {state.error && <p className="admin-error">{state.error}</p>}
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn btn-ink" disabled={pending}>
          {pending ? "Saving" : product ? "Update product" : "Add product"}
        </button>
        {product && (
          <button
            type="submit"
            formAction={deleteProduct}
            className="btn btn-line"
            onClick={(event) => {
              if (!window.confirm("Remove this product from the website?")) event.preventDefault();
            }}
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}

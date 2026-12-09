"use client";

import { FormEvent, useEffect, useState } from "react";
import { company } from "@/lib/company";
import { submitEnquiry } from "@/lib/enquiry-action";
import { useI18n } from "@/lib/i18n";
import { products as defaultProducts, type Product } from "@/lib/products";

type Fields = {
  name: string;
  company: string;
  phone: string;
  email: string;
  product: string;
  message: string;
};

const empty: Fields = {
  name: "",
  company: "",
  phone: "",
  email: "",
  product: "",
  message: "",
};

export function EnquiryForm({
  preset,
  catalog = defaultProducts,
  page = "/contact",
}: {
  preset?: string;
  catalog?: Product[];
  page?: string;
}) {
  const products = catalog;
  const { lang } = useI18n();
  const ar = lang === "ar";
  const [fields, setFields] = useState<Fields>({ ...empty, product: preset ?? "" });
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (preset) setFields((current) => ({ ...current, product: preset }));
  }, [preset]);

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fields.name.trim() || !fields.phone.trim() || !fields.message.trim()) {
      setError(ar ? "الاسم والهاتف والرسالة مطلوبة." : "Name, phone and message are required.");
      return;
    }
    setError("");
    setPending(true);
    const data = new FormData(event.currentTarget);
    const result = await submitEnquiry(data);
    setPending(false);
    if (!result.ok) {
      setError(
        result.error === "required"
          ? ar
            ? "الاسم والهاتف والرسالة مطلوبة."
            : "Name, phone and message are required."
          : ar
            ? "تعذر حفظ الطلب. أعد المحاولة أو راسلنا بالبريد."
            : "The enquiry could not be saved. Try again, or email us.",
      );
      return;
    }
    setSent(true);
  }

  const label = ar
    ? {
        name: "الاسم",
        company: "الشركة",
        phone: "الهاتف",
        email: "البريد",
        product: "نوع الأسطوانة",
        message: "تفاصيل الطلب",
        send: "إرسال الطلب",
        sending: "جارٍ الإرسال",
        note: `يصل الطلب إلى ${company.email}.`,
        sent: `وصل الطلب. سيصلك الرد من ${company.email}.`,
        unset: "لم أحدد بعد",
      }
    : {
        name: "Name",
        company: "Company",
        phone: "Phone",
        email: "Email",
        product: "Cylinder",
        message: "Job details",
        send: "Send enquiry",
        sending: "Sending",
        note: `This enquiry is sent to ${company.email}.`,
        sent: `Received. The reply comes from ${company.email}.`,
        unset: "Not sure yet",
      };

  if (sent) {
    return <p className="text-base leading-7">{label.sent}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <input type="text" name="company_site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <input type="hidden" name="page" value={page} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={label.name} name="name" value={fields.name} onChange={(value) => update("name", value)} required />
        <Field label={label.company} name="company" value={fields.company} onChange={(value) => update("company", value)} />
        <Field label={label.phone} name="phone" value={fields.phone} onChange={(value) => update("phone", value)} required type="tel" />
        <Field label={label.email} name="email" value={fields.email} onChange={(value) => update("email", value)} type="email" />
      </div>
      <label className="grid gap-1.5 text-sm">
        <span>{label.product}</span>
        <select className="field" name="product" value={fields.product} onChange={(event) => update("product", event.target.value)}>
          <option value="">{label.unset}</option>
          {products.map((product) => (
            <option key={product.slug} value={product.slug}>
              {product.title[lang]}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>{label.message}</span>
        <textarea className="field min-h-32 resize-y" name="message" value={fields.message} required onChange={(event) => update("message", event.target.value)} />
      </label>
      {error && <p className="text-sm text-magenta">{error}</p>}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-ink" disabled={pending}>
          {pending ? label.sending : label.send}
        </button>
        <p className="max-w-xs text-xs leading-5 text-muted">{label.note}</p>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span>{label}</span>
      <input className="field" name={name} type={type} value={value} required={required} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

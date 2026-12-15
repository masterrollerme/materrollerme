"use server";

import { randomUUID } from "crypto";
import { saveInquiry, type Inquiry } from "@/lib/inquiries";
import { sendInquiryMail } from "@/lib/mail";
import { products } from "@/lib/products";

function text(formData: FormData, key: string, max: number) {
  return String(formData.get(key) || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export async function submitEnquiry(formData: FormData): Promise<{ ok: true } | { ok: false; error: "required" | "failed" }> {
  if (text(formData, "company_site", 200)) return { ok: true };

  const name = text(formData, "name", 120);
  const phone = text(formData, "phone", 40);
  const message = String(formData.get("message") || "").trim().slice(0, 4000);
  if (!name || !phone || !message) return { ok: false, error: "required" };

  const slug = text(formData, "product", 80);
  const product = products.find((item) => item.slug === slug)?.title.en ?? "";
  const inquiry: Inquiry = {
    id: randomUUID(),
    name,
    company: text(formData, "company", 160),
    phone,
    email: text(formData, "email", 160),
    product,
    message,
    page: text(formData, "page", 200),
    created_at: new Date().toISOString(),
    emailed: false,
  };

  try {
    inquiry.emailed = await sendInquiryMail(inquiry);
  } catch {
    inquiry.emailed = false;
  }

  try {
    await saveInquiry(inquiry);
  } catch {
    if (!inquiry.emailed) return { ok: false, error: "failed" };
  }

  return { ok: true };
}

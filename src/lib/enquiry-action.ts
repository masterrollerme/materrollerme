import { randomUUID } from "crypto";
import { saveInquiry, type Inquiry } from "@/lib/inquiries";
import { sendInquiryMail } from "@/lib/mail";
import { products } from "@/lib/products";

function text(value: unknown, max: number) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export async function submitEnquiry(input: Record<string, unknown>): Promise<{ ok: true } | { ok: false; error: "required" | "failed" }> {
  if (text(input.company_site, 200)) return { ok: true };

  const name = text(input.name, 120);
  const phone = text(input.phone, 40);
  const message = String(input.message || "").trim().slice(0, 4000);
  if (!name || !phone || !message) return { ok: false, error: "required" };

  const slug = text(input.product, 80);
  const product = products.find((item) => item.slug === slug)?.title.en ?? "";
  const inquiry: Inquiry = {
    id: randomUUID(),
    name,
    company: text(input.company, 160),
    phone,
    email: text(input.email, 160),
    product,
    message,
    page: text(input.page, 200),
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

import { createAnonClient } from "@/lib/supabase/anon";

function line(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function block(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (!body || typeof body !== "object") return Response.json({ ok: false }, { status: 400 });
  const record = body as Record<string, unknown>;

  const name = line(record.name, 120);
  const phone = line(record.phone, 40);
  const message = block(record.message, 4000);
  if (!name || !phone || !message) return Response.json({ ok: false }, { status: 400 });

  const page = line(record.page, 300);
  const supabase = createAnonClient();
  if (!supabase) return Response.json({ ok: true, stored: false });

  const { error } = await supabase.from("inquiries").insert({
    name,
    company: line(record.company, 160) || null,
    phone,
    email: line(record.email, 160) || null,
    location: line(record.location, 160) || null,
    product: line(record.product, 160) || null,
    message,
    page: page.startsWith("/") ? page : null,
  });
  if (error) return Response.json({ ok: false }, { status: 500 });
  return Response.json({ ok: true, stored: true });
}

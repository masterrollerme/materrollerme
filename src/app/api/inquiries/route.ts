import { submitEnquiry } from "@/lib/enquiry-action";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "failed" }, { status: 400 });
  }
  if (!body || typeof body !== "object") return Response.json({ ok: false, error: "failed" }, { status: 400 });

  const result = await submitEnquiry(body as Record<string, unknown>);
  return Response.json(result, { status: result.ok ? 200 : 400 });
}

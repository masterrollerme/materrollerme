import { recordEvent, type EventKind } from "@/lib/analytics";
import { createAnonClient } from "@/lib/supabase/anon";

const kinds = new Set<EventKind>(["page", "click", "impression"]);

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (!body || typeof body !== "object") return Response.json({ ok: false }, { status: 400 });

  const record = body as Record<string, unknown>;
  const kind = record.kind;
  const path = record.path;
  if (typeof kind !== "string" || !kinds.has(kind as EventKind)) return Response.json({ ok: false }, { status: 400 });
  if (typeof path !== "string" || !path.startsWith("/") || path.length > 300 || path.startsWith("/admin") || path.startsWith("/api")) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const label = typeof record.label === "string" ? record.label.replace(/\s+/g, " ").trim().slice(0, 140) : "";
  const href = typeof record.href === "string" ? record.href.trim().slice(0, 500) : "";
  const eventKind = kind as EventKind;
  const agent = request.headers.get("user-agent") || "";
  const device = /iPad|Tablet/i.test(agent) ? "Tablet" : /Mobi|Android|iPhone/i.test(agent) ? "Mobile" : "Desktop";

  let stored = await recordEvent({ kind: eventKind, path, label, href, device });

  const supabase = createAnonClient();
  if (supabase) {
    try {
      const { error } = await supabase.from("events").insert({
        kind: eventKind,
        path,
        label: label || null,
        href: href || null,
      });
      if (!error) stored = true;
    } catch {
      // A missing events table must not turn a page view into a 500.
    }
  }

  return Response.json({ ok: true, stored });
}

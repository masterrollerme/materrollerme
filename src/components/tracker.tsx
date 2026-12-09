"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type Kind = "page" | "click" | "impression";

function send(body: { kind: Kind; path: string; label?: string; href?: string }) {
  const payload = JSON.stringify(body);
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/track", new Blob([payload], { type: "application/json" }));
    return;
  }
  void fetch("/api/track", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: payload,
    keepalive: true,
  });
}

export function Tracker() {
  const pathname = usePathname();
  const lastClick = useRef("");

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    send({ kind: "page", path: pathname });

    const main = document.querySelector("main");
    if (!main) {
      send({ kind: "impression", path: pathname, label: "Page" });
      return;
    }

    const seen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || seen.has(entry.target)) continue;
          seen.add(entry.target);
          const label = entry.target === main ? "Page" : entry.target.getAttribute("data-impression") || "Section";
          send({ kind: "impression", path: pathname, label });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(main);
    document.querySelectorAll<HTMLElement>("[data-impression]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const path = window.location.pathname;
      if (path.startsWith("/admin")) return;
      const target = (event.target as Element | null)?.closest("a, button, [role='link'], [role='button']");
      if (!target || target.closest("nextjs-portal")) return;
      const label = (target.getAttribute("aria-label") || target.textContent || "").replace(/\s+/g, " ").trim().slice(0, 140);
      const href = target.getAttribute("href") || "";
      const key = `${path}|${label}|${href}`;
      if (lastClick.current === key) return;
      lastClick.current = key;
      window.setTimeout(() => {
        if (lastClick.current === key) lastClick.current = "";
      }, 400);
      send({ kind: "click", path, label, href });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

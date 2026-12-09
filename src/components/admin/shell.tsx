"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "@/lib/admin/actions";

const nav = [
  { href: "/admin", label: "Overview", exact: true },
  { href: "/admin/posts", label: "Blog", exact: false },
  { href: "/admin/products", label: "Products", exact: false },
  { href: "/admin/enquiries", label: "Enquiries", exact: false },
  { href: "/admin/analytics", label: "Analytics", exact: false },
];

export function AdminShell({ email, children }: { email: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = nav.find((item) => (item.exact ? pathname === item.href : pathname.startsWith(item.href)));
  const initial = (email[0] || "A").toUpperCase();

  return (
    <div className="admin-frame">
      {open && (
        <button type="button" className="admin-backdrop" aria-label="Close menu" onClick={() => setOpen(false)} />
      )}
      <aside className={`admin-sidebar ${open ? "is-open" : ""}`}>
        <Link href="/admin" className="admin-brand" onClick={() => setOpen(false)}>
          <img src="/images/uae/logo.webp" alt="" width={32} height={32} />
          <span>
            <strong>Master Roller</strong>
            <small>Admin workspace</small>
          </span>
        </Link>
        <p className="admin-nav-label">Workspace</p>
        <nav className="admin-nav" aria-label="Admin">
          {nav.map((item) => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="admin-user">
          <span className="admin-avatar" aria-hidden>
            {initial}
          </span>
          <span className="min-w-0">
            <strong>Admin</strong>
            <small>{email}</small>
          </span>
        </div>
        <div className="admin-user-actions">
          <a href="/" target="_blank" rel="noreferrer">
            View website
          </a>
          <form action={signOut}>
            <button type="submit">Sign out</button>
          </form>
        </div>
      </aside>
      <div className="admin-stage">
        <div className="admin-panel">
          <header className="admin-topbar">
            <button type="button" className="admin-menu" aria-label="Open menu" onClick={() => setOpen(true)}>
              <span />
              <span />
              <span />
            </button>
            <p>{current?.label ?? "Admin"}</p>
            <a href="/" target="_blank" rel="noreferrer">
              Website
            </a>
          </header>
          <div className="admin-body">{children}</div>
        </div>
      </div>
    </div>
  );
}

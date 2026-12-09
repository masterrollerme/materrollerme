"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { company } from "@/lib/company";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const admin = pathname.startsWith("/admin");

  if (admin) return <main className="flex-1">{children}</main>;

  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <a
        href={company.whatsapp}
        className="fixed bottom-5 end-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-dark text-sm text-paper shadow-lg"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M5 6.5h14v9H8.5L5 18.5v-12z" />
        </svg>
      </a>
    </>
  );
}

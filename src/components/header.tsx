"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { company } from "@/lib/company";
import { useI18n, type Lang } from "@/lib/i18n";

const links = {
  en: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/product", label: "Product" },
    { href: "/process", label: "Process" },
    { href: "/brands", label: "Brands" },
    { href: "/gallery", label: "Gallery" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
  ar: [
    { href: "/", label: "الرئيسية" },
    { href: "/about", label: "عن الشركة" },
    { href: "/product", label: "المنتج" },
    { href: "/process", label: "طريقة العمل" },
    { href: "/brands", label: "العلامات" },
    { href: "/gallery", label: "المعرض" },
    { href: "/blog", label: "المدونة" },
    { href: "/contact", label: "تواصل" },
  ],
};

export function Header() {
  const { lang, setLang } = useI18n();
  const pathname = usePathname();
  const items = links[lang];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white text-ink">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-8">
        <Link href="/" className="shrink-0" aria-label={`${company.legal} home`}>
          <Logo tone="ink" priority />
        </Link>

        <nav
          className="hidden min-w-0 flex-1 items-center justify-center gap-x-3 text-[0.72rem] tracking-[0.08em] uppercase lg:flex xl:gap-x-4 xl:text-[0.78rem]"
          aria-label="Primary"
        >
          {items.map((item) => (
            <NavLink key={item.href} href={item.href} pathname={pathname}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ms-auto hidden items-center gap-4 lg:flex">
          <Enquire lang={lang} />
          <LangSwitch lang={lang} setLang={setLang} />
        </div>

        <div className="ms-auto flex items-center gap-1 lg:hidden">
          <LangSwitch lang={lang} setLang={setLang} />
          <button
            type="button"
            className="grid h-11 w-11 place-items-center"
            aria-label={open ? (lang === "ar" ? "إغلاق القائمة" : "Close menu") : lang === "ar" ? "فتح القائمة" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="grid w-5 gap-1.5" aria-hidden>
              <span className={`h-px bg-ink transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px bg-ink transition ${open ? "opacity-0" : ""}`} />
              <span className={`h-px bg-ink transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="site-menu" className="fixed inset-0 top-[3.75rem] z-40 overflow-y-auto bg-white lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-5 py-2" aria-label="Primary">
            {items.map((item) => (
              <NavLink key={item.href} href={item.href} pathname={pathname} menu>
                {item.label}
              </NavLink>
            ))}
            <div className="py-5">
              <Enquire lang={lang} />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function NavLink({
  href,
  pathname,
  menu = false,
  children,
}: {
  href: string;
  pathname: string;
  menu?: boolean;
  children: React.ReactNode;
}) {
  const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={
        menu
          ? `border-b border-line py-3.5 text-base tracking-[0.08em] uppercase ${active ? "text-ink" : "text-muted"}`
          : `border-b py-1.5 ${active ? "border-current" : "border-transparent opacity-80 hover:opacity-100"}`
      }
    >
      {children}
    </Link>
  );
}

function Enquire({ lang }: { lang: Lang }) {
  return (
    <Link
      href="/contact"
      className="inline-block border border-ink/80 px-3 py-2 text-[0.68rem] tracking-[0.14em] text-ink uppercase transition-colors hover:bg-ink hover:text-white"
    >
      {lang === "ar" ? "استفسار" : "Enquire"}
    </Link>
  );
}

function LangSwitch({ lang, setLang }: { lang: Lang; setLang: (lang: Lang) => void }) {
  return (
    <div className="flex shrink-0 text-[0.68rem] tracking-[0.14em] text-ink" role="group" aria-label="Language">
      {(["en", "ar"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={`px-1.5 py-2 ${lang === code ? "opacity-100" : "opacity-45"}`}
          aria-pressed={lang === code}
        >
          {code === "en" ? "EN" : "عربي"}
        </button>
      ))}
    </div>
  );
}

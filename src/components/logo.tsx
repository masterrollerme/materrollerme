"use client";

import Image from "next/image";
import { company } from "@/lib/company";
import { useI18n } from "@/lib/i18n";

export function Logo({
  tone = "ink",
  className = "",
  markClassName = "h-8 w-8 sm:h-10 sm:w-10",
  priority = false,
}: {
  tone?: "ink" | "paper";
  className?: string;
  markClassName?: string;
  priority?: boolean;
}) {
  const { lang } = useI18n();
  const name = lang === "ar" ? "ماستر برينتنغ بليت إندستري ذ.م.م" : company.legal;

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Image
        src="/images/uae/logo.webp"
        alt=""
        width={160}
        height={160}
        sizes="80px"
        priority={priority}
        className={`shrink-0 ${markClassName}`}
      />
      <span
        className={`max-w-[8.6rem] text-[0.62rem] font-semibold leading-[1.15] sm:max-w-[11.4rem] sm:text-[0.72rem] ${tone === "paper" ? "text-paper" : "text-ink"}`}
      >
        {lang === "ar" ? (
          name
        ) : (
          <>
            Master Printing Plate
            <br />
            Industry L.L.C
          </>
        )}
      </span>
    </span>
  );
}

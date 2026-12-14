import type { Metadata } from "next";
import { Cairo, Poppins } from "next/font/google";
import { Preloader } from "@/components/preloader";
import { SiteFrame } from "@/components/site-frame";
import { Tracker } from "@/components/tracker";
import { RevealObserver } from "@/components/reveal-observer";
import { JsonLd } from "@/components/json-ld";
import { company, siteUrl } from "@/lib/company";
import { LanguageProvider } from "@/lib/i18n";
import { organizationLd, websiteLd } from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600"],
  variable: "--font-cairo",
});

const description =
  "Rotogravure cylinder manufacturer in the UAE. Master Printing Plate Industry engraves gravure printing cylinders in Umm Al Quwain for flexible, pharmaceutical and tobacco packaging.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Master Roller UAE | Rotogravure cylinder manufacturer",
    template: "%s · Master Roller UAE",
  },
  description,
  applicationName: "Master Roller UAE",
  authors: [{ name: company.legal, url: company.parentSite }],
  creator: company.legal,
  category: "Manufacturing",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    siteName: "Master Roller UAE",
    locale: "en_AE",
    title: "Master Roller UAE | Rotogravure cylinder manufacturer",
    description,
    images: [{ url: "/images/uae/hero.webp", width: 2400, height: 1565, alt: "Copper gravure cylinders beside a Daetwyler plating line" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Master Roller UAE | Rotogravure cylinder manufacturer",
    description,
    images: ["/images/uae/hero.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${cairo.variable} js h-full antialiased`}
    >
      <head>
        <link rel="alternate" type="text/plain" href={`${siteUrl}/llms.txt`} title="Plain-language brief for answer engines" />
      </head>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        <LanguageProvider>
          <Preloader />
          <RevealObserver />
          <Tracker />
          <SiteFrame>{children}</SiteFrame>
        </LanguageProvider>
      </body>
    </html>
  );
}

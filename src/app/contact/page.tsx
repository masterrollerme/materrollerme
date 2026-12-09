import { ContactPage } from "@/components/contact-page";
import { JsonLd } from "@/components/json-ld";
import { catalog } from "@/lib/content";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const instant = false;

export const metadata = pageMeta({
  title: "Request a gravure cylinder in the UAE",
  description:
    "Request a rotogravure or laser gravure cylinder from Umm Al Quwain. Call +971 54 730 7258, email alexjoe.md@master-roller.com, or send the job on WhatsApp.",
  path: "/contact",
});

export default async function Page() {
  const products = await catalog();
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <ContactPage catalog={products} />
    </>
  );
}

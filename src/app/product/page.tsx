import { CylindersPage } from "@/components/cylinders-page";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/company";
import { catalog } from "@/lib/content";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const instant = false;

export const metadata = pageMeta({
  title: "Product",
  description:
    "Rotogravure cylinders for flexible, pharmaceutical and tobacco packaging, plus laser gravure, anti-counterfeit cylinders and embossing rollers. Made in Umm Al Quwain.",
  path: "/product",
});

export default async function Page() {
  const products = await catalog();
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Product",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.title.en,
      url: `${siteUrl}/product/${product.slug}`,
    })),
  };

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Product", path: "/product" },
        ])}
      />
      <JsonLd data={itemListLd} />
      <CylindersPage catalog={products} />
    </>
  );
}

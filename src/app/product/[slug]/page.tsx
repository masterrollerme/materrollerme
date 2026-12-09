import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CylinderDetail } from "@/components/cylinder-detail";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/company";
import { catalog, catalogProduct } from "@/lib/content";
import { products } from "@/lib/products";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const instant = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await catalogProduct(slug);
  if (!product) return { title: "Product", robots: { index: false, follow: false } };
  return pageMeta({
    title: product.title.en,
    description: product.seoDescription,
    path: `/product/${product.slug}`,
    image: product.image,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await catalogProduct(slug);
  if (!product) notFound();
  const items = await catalog();

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title.en,
    description: product.seoDescription,
    image: `${siteUrl}${product.image}`,
    manufacturer: { "@id": `${siteUrl}/#organization` },
    category: product.slug === "embossing-rollers" ? "Embossing rollers" : "Gravure printing cylinders",
    countryOfOrigin: "AE",
    url: `${siteUrl}/product/${product.slug}`,
  };

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Product", path: "/product" },
          { name: product.title.en, path: `/product/${product.slug}` },
        ])}
      />
      <JsonLd data={productLd} />
      <CylinderDetail product={product} catalog={items} />
    </>
  );
}

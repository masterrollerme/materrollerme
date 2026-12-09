import { BrandsPage } from "@/components/brands-page";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Brands",
  description:
    "Packaging brands engraved on rotogravure cylinders in Umm Al Quwain, including Almarai, Nada, P&G, Carrefour, Clorox, Americana, Falcon Pack, Unikai and Al Ain Farms.",
  path: "/brands",
  image: "/images/uae/brands.webp",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Brands", path: "/brands" },
        ])}
      />
      <BrandsPage />
    </>
  );
}

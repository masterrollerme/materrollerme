import { LaserArticle } from "@/components/laser-article";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/company";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

const title = "Laser vs electromechanical gravure engraving";
const description =
  "How laser gravure and electromechanical engraving differ for UAE packaging: V-cells and U-cells, ink transfer, wear, and when each is used in Umm Al Quwain.";

export const metadata = pageMeta({
  title,
  description,
  path: "/blog/laser-vs-electro",
  image: "/images/uae/dots.webp",
});

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Laser vs electro engraving",
  description,
  image: `${siteUrl}/images/uae/dots.webp`,
  mainEntityOfPage: `${siteUrl}/blog/laser-vs-electro`,
  author: { "@id": `${siteUrl}/#organization` },
  publisher: { "@id": `${siteUrl}/#organization` },
  inLanguage: "en",
  about: ["Laser gravure", "Electromechanical engraving", "Rotogravure cylinders"],
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
          { name: title, path: "/blog/laser-vs-electro" },
        ])}
      />
      <JsonLd data={articleLd} />
      <LaserArticle />
    </>
  );
}

import { HomePage } from "@/components/home-page";
import { JsonLd } from "@/components/json-ld";
import { blockList, catalog } from "@/lib/content";
import { faqLd } from "@/lib/faq";
import { pageMeta } from "@/lib/seo";

const description =
  "Rotogravure cylinder manufacturer in Umm Al Quwain. Gravure printing cylinders for flexible, pharmaceutical and tobacco packaging, plus laser gravure, for printers in the UAE.";

export const instant = false;

export const metadata = {
  ...pageMeta({
    title: "Rotogravure cylinder manufacturer in the UAE",
    description,
    path: "/",
  }),
  title: { absolute: "Rotogravure cylinder manufacturer in the UAE · Master Roller" },
};

export default async function Page() {
  const [items, blocks] = await Promise.all([catalog(), blockList()]);
  return (
    <>
      <JsonLd data={faqLd} />
      <HomePage catalog={items} blocks={blocks} />
    </>
  );
}

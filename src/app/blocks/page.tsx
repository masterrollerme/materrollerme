import { BlocksPage } from "@/components/blocks-page";
import { JsonLd } from "@/components/json-ld";
import { blockList } from "@/lib/content";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const instant = false;

export const metadata = pageMeta({
  title: "Blocks",
  description: "Sections of the Master Roller UAE site: the group, the cylinders engraved in Umm Al Quwain, the process, and the packaging brands.",
  path: "/blocks",
});

export default async function Page() {
  const blocks = await blockList();
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blocks", path: "/blocks" },
        ])}
      />
      <BlocksPage blocks={blocks} />
    </>
  );
}

import { GalleryPage } from "@/components/gallery-page";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const instant = false;

export const metadata = pageMeta({
  title: "Gallery",
  description:
    "Photographs from Master Printing Plate Industry in Umm Al Quwain: plating, HELL engraving, proofing, the shop floor, and packaging engraved for regional brands.",
  path: "/gallery",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <GalleryPage />
    </>
  );
}

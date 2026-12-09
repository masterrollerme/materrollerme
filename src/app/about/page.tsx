import { AboutPage } from "@/components/about-page";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Gravure cylinder manufacturer in Umm Al Quwain",
  description:
    "Master Printing Plate Industry L.L.C. is a gravure cylinder manufacturer in Umm Al Quwain, UAE, established September 2023. Part of Master Roller Group, making cylinders since 2009.",
  path: "/about",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutPage />
    </>
  );
}

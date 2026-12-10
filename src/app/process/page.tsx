import { ProcessPage } from "@/components/process-page";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const instant = false;

export const metadata = pageMeta({
  title: "Process",
  description:
    "How a gravure printing cylinder is made in the UAE: colour management, CNC turning, copper and chrome plating, HELL engraving, laser gravure and proofing in Umm Al Quwain.",
  path: "/process",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
        ])}
      />
      <ProcessPage />
    </>
  );
}

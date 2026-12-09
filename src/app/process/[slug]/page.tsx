import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProcessStep } from "@/components/process-step";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/company";
import { getStep, steps } from "@/lib/steps";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const instant = false;

export function generateStaticParams() {
  return steps.map((step) => ({ slug: step.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const step = getStep(slug);
  if (!step) return { title: "Process", robots: { index: false, follow: false } };
  return pageMeta({
    title: step.title.en,
    description: step.description,
    path: `/process/${step.slug}`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const step = getStep(slug);
  if (!step) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
          { name: step.title.en, path: `/process/${step.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: step.title.en,
          description: step.description,
          url: `${siteUrl}/process/${step.slug}`,
          isPartOf: { "@id": `${siteUrl}/#website` },
        }}
      />
      <ProcessStep step={step} />
    </>
  );
}

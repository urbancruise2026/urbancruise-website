// app/[location]/faqs/page.tsx
import { notFound, redirect } from "next/navigation";
import ComingSoon from "@/app/coming-soon";
import { isValidLocationAsync } from "@/app/lib/location";
import FaqsPageLayout from "@/app/components/faqs/ui/FaqsPageLayout";
import { getFaqsPageContent } from "@/app/components/faqs/ui/getFaqsPageContent";
import { createLocationMetadata } from "@/lib/seo";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";
import PageJsonLd from "@/app/components/seo/PageJsonLd";

interface FaqsPageProps {
  params: Promise<{ location: string }>;
}

export async function generateMetadata({ params }: FaqsPageProps) {
  const { location } = await params;
  const path = `/${location}/faqs`;
  return (
    (await getCmsSeoMetadata(path)) ??
    createLocationMetadata(location, "faqs", path)
  );
}

export default async function FaqsPage({ params }: FaqsPageProps) {
  const { location } = await params;

  if (location === "global") redirect("/faqs");

  const valid = await isValidLocationAsync(location);
  if (!valid) notFound();

  const content = await getFaqsPageContent(location);
  if (!content) return <ComingSoon />;

  return (
    <>
      <PageJsonLd
        name={`Vehicle Rental FAQs in ${location}`}
        description={content.description}
        path={`/${location}/faqs`}
      />
      <FaqsPageLayout {...content} />
    </>
  );
}

import ComingSoon from "@/app/coming-soon";
import FaqsPageLayout from "@/app/components/faqs/ui/FaqsPageLayout";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";
import { getFaqsPageContent } from "@/app/components/faqs/ui/getFaqsPageContent";

export async function generateMetadata() {
  return (
    (await getCmsSeoMetadata("/faqs")) ?? {
      title: "Frequently Asked Questions | Urban Cruise",
      description:
        "Find answers to common questions about Urban Cruise vehicle rentals and travel services across India.",
    }
  );
}

export default async function FaqsPage() {
  const content = await getFaqsPageContent("global");
  if (!content) return <ComingSoon />;

  return (
    <>
      <PageJsonLd
        name="Frequently Asked Questions"
        description={content.description}
        path="/faqs"
      />
      <FaqsPageLayout {...content} />
    </>
  );
}

import ComingSoon from "@/app/coming-soon";
import GlobalTestimonialsContent from "@/app/components/testimonials/GlobalTestimonialsPage";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getTestimonialsContent } from "@/lib/cms";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";

export async function generateMetadata() {
  return (
    (await getCmsSeoMetadata("/testimonials")) ?? {
      title: "Urban Cruise Testimonials",
      description: "Read customer experiences with Urban Cruise vehicle rentals.",
    }
  );
}

export default async function GlobalTestimonialsPage() {
  const testimonials = await getTestimonialsContent("global");
  if (!testimonials?.content) return <ComingSoon />;

  return (
    <>
      <PageJsonLd
        name="Urban Cruise Testimonials"
        description="Read customer experiences with Urban Cruise vehicle rentals."
        path="/testimonials"
      />
      <GlobalTestimonialsContent content={testimonials?.content} />
    </>
  );
}

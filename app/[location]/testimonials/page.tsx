// app/[location]/testimonials/page.tsx
import { notFound } from "next/navigation";
import ComingSoon from "@/app/coming-soon";
import { isValidLocationAsync } from "@/app/lib/location";
import GlobalTestimonialsContent from "@/app/components/testimonials/GlobalTestimonialsPage";
import { createLocationMetadata } from "@/lib/seo";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getTestimonialsContent } from "@/lib/cms";

interface TestimonialsPageProps {
  params: Promise<{ location: string }>;
}

export async function generateMetadata({ params }: TestimonialsPageProps) {
  const { location } = await params;
  const path = `/${location}/testimonials`;
  return (
    (await getCmsSeoMetadata(path)) ??
    createLocationMetadata(location, "testimonials", path)
  );
}

export default async function TestimonialsPage({
  params,
}: TestimonialsPageProps) {
  const { location } = await params;

  const valid = await isValidLocationAsync(location);
  if (!valid) notFound();
  const testimonials = await getTestimonialsContent(location);
  if (!testimonials?.content) return <ComingSoon />;

  return (
    <>
      <PageJsonLd
        name={`Vehicle Rental Reviews in ${location}`}
        description={`Read Urban Cruise customer reviews from ${location}.`}
        path={`/${location}/testimonials`}
      />
      <GlobalTestimonialsContent content={testimonials.content} />
    </>
  );
}
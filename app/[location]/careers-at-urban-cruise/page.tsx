// app/[location]/careers-at-urban-cruise/page.tsx
import { notFound } from "next/navigation";
import ComingSoon from "@/app/coming-soon";
import { isValidLocationAsync } from "@/app/lib/location";
import GlobalCareersPage from "@/app/components/careers/GlobalCareersPage";
import { createLocationMetadata } from "@/lib/seo";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getCareersContent } from "@/lib/cms";

interface CareersPageProps {
  params: Promise<{ location: string }>;
}

export async function generateMetadata({ params }: CareersPageProps) {
  const { location } = await params;
  const path = `/${location}/careers-at-urban-cruise`;
  return (
    (await getCmsSeoMetadata(path)) ??
    createLocationMetadata(location, "careers", path)
  );
}

export default async function CareersPage({ params }: CareersPageProps) {
  const { location } = await params;

  const valid = await isValidLocationAsync(location);
  if (!valid) notFound();
  const careers = await getCareersContent(location);
  if (!careers?.content) return <ComingSoon />;

  return (
    <>
      <PageJsonLd
        name={`Urban Cruise Careers in ${location}`}
        description={`Explore careers and join the Urban Cruise team in ${location}.`}
        path={`/${location}/careers-at-urban-cruise`}
      />
      <GlobalCareersPage content={careers.content} location={location} />
    </>
  );
}
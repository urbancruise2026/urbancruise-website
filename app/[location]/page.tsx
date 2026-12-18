// app/[location]/page.tsx
import { notFound } from "next/navigation";
import ComingSoon from "@/app/coming-soon";
import type { Metadata } from "next";

import { isValidLocationAsync, formatLocationName } from "@/app/lib/location";
import { getHomeSections, getSeoByPath } from "@/lib/cms";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";
import { absoluteUrl } from "@/lib/seo";

import HomePageSections from "@/app/components/home/HomePageSections";
import JsonLd from "@/app/components/seo/JsonLd";
import Breadcrumb from "@/app/components/seo/Breadcrumb";

interface PageProps {
  params: Promise<{ location: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { location } = await params;
  const valid = await isValidLocationAsync(location);
  if (!valid) return {};

  const path = `/${location}`;
  const cmsMetadata = await getCmsSeoMetadata(path);
  if (cmsMetadata) return cmsMetadata;

  const city = formatLocationName(location);

  return {
    title: `Vehicle Rental in ${city} | Urban Cruise`,
    description: `Book cars, buses, tempo travellers in ${city} with Urban Cruise.`,
  };
}

export default async function LocationHome({ params }: PageProps) {
  const { location } = await params;

  const valid = await isValidLocationAsync(location);
  if (!valid) notFound();

  const [homeData, seo] = await Promise.all([
    getHomeSections(location),
    getSeoByPath(`/${location}`),
  ]);
  if (!homeData?.sections || Object.keys(homeData.sections).length === 0) {
    return <ComingSoon />;
  }

  const sections = homeData.sections;
  const city = formatLocationName(location);

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      {seo?.seo?.schemas?.length ? (
        <JsonLd data={seo.seo.schemas} />
      ) : (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: `Vehicle Rental in ${city}`,
            url: absoluteUrl(`/${location}`),
          }}
        />
      )}

      <div className="pointer-events-none absolute inset-x-0 top-0 z-30">
        <div className="pointer-events-auto">
          <Breadcrumb
            items={[
              { name: "Home", path: "/" },
              { name: city, path: `/${location}` },
            ]}
          />
        </div>
      </div>

      <HomePageSections sections={sections} />
    </div>
  );
}

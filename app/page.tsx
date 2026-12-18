// app/page.tsx
import type { Metadata } from "next";
import ComingSoon from "@/app/coming-soon";
import { getHomeSections, getSeoByPath } from "@/lib/cms";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";

import HomePageSections from "@/app/components/home/HomePageSections";
import LocationRedirect from "@/app/components/LocationRedirect";
import JsonLd from "@/app/components/seo/JsonLd";
import { createSiteMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return (await getCmsSeoMetadata("/")) ?? createSiteMetadata();
}

export default async function Home() {
  // Fetch Global CMS content
  const [homeData, seo] = await Promise.all([
    getHomeSections("global"),
    getSeoByPath("/"),
  ]);
  if (!homeData?.sections || Object.keys(homeData.sections).length === 0) {
    return <ComingSoon />;
  }

  const sections = homeData.sections;

  // Debug (remove in production)
  if (process.env.NODE_ENV === "development") {
    console.log("[global-home] section keys:", Object.keys(sections));
    console.log("[global-home] hero present:", !!sections.hero);
  }

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      {seo?.seo?.schemas?.length ? (
        <JsonLd data={seo.seo.schemas} />
      ) : null}

      <LocationRedirect />

      <HomePageSections sections={sections} isGlobal />
    </div>
  );
}
// app/[location]/partner/page.tsx
import { notFound, permanentRedirect } from "next/navigation";
import ComingSoon from "@/app/coming-soon";
import { isValidLocationAsync } from "@/app/lib/location";
import PartnerSelector from "@/app/components/PartnerSelector";
import { createLocationMetadata } from "@/lib/seo";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";
import { getPartnerContent } from "@/lib/cms";
import PageJsonLd from "@/app/components/seo/PageJsonLd";

interface PartnerPageProps {
  params: Promise<{ location: string }>;
}

export async function generateMetadata({ params }: PartnerPageProps) {
  const { location } = await params;
  const path = `/${location}/partner`;
  return (
    (await getCmsSeoMetadata(path)) ??
    createLocationMetadata(location, "partner", path)
  );
}

export default async function PartnerPage({ params }: PartnerPageProps) {
  const { location } = await params;

  const valid = await isValidLocationAsync(location);
  if (!valid) notFound();

  // Mumbai uses /partner-program instead of /partner
  if (location === "mumbai") {
    permanentRedirect(`/${location}/partner-program`);
  }

  const partner = await getPartnerContent(location);
  if (!partner?.content) return <ComingSoon />;

  return (
    <>
      <PageJsonLd
        name={`Vehicle Rental Partnership in ${location}`}
        description={`Partner with Urban Cruise to provide dependable transport solutions in ${location}.`}
        path={`/${location}/partner`}
      />
      <PartnerSelector content={partner?.content} />
    </>
  );
}
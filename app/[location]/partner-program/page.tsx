// app/[location]/partner-program/page.tsx
import { notFound, permanentRedirect } from "next/navigation";
import ComingSoon from "@/app/coming-soon";
import { isValidLocationAsync } from "@/app/lib/location";
import GlobalPartnerPage from "@/app/components/partner/GlobalPartnerPage";
import { createLocationMetadata } from "@/lib/seo";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";
import { getPartnerContent } from "@/lib/cms";
import PageJsonLd from "@/app/components/seo/PageJsonLd";

interface PartnerProgramPageProps {
  params: Promise<{ location: string }>;
}

export async function generateMetadata({
  params,
}: PartnerProgramPageProps) {
  const { location } = await params;
  const path = `/${location}/partner-program`;
  return (
    (await getCmsSeoMetadata(path)) ??
    createLocationMetadata(location, "partner", path)
  );
}

export default async function PartnerProgramPage({
  params,
}: PartnerProgramPageProps) {
  const { location } = await params;

  const valid = await isValidLocationAsync(location);
  if (!valid) notFound();

  // Only Mumbai uses /partner-program; everything else redirects to /partner
  if (location !== "mumbai") {
    permanentRedirect(`/${location}/partner`);
  }

  const partner = await getPartnerContent(location);
  if (!partner?.content) return <ComingSoon />;

  return (
    <>
      <PageJsonLd
        name="Vehicle Rental Partnership in Mumbai"
        description="Partner with Urban Cruise to provide dependable transport solutions in Mumbai."
        path={`/${location}/partner-program`}
      />
      <GlobalPartnerPage content={partner.content} />
    </>
  );
}
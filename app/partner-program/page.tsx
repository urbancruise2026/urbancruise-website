import ComingSoon from "@/app/coming-soon";
import GlobalPartnerPage from "@/app/components/partner/GlobalPartnerPage";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getPartnerContent } from "@/lib/cms";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";

export async function generateMetadata() {
  return (
    (await getCmsSeoMetadata("/partner-program")) ?? {
      title: "Partner with Urban Cruise",
      description:
        "Build dependable travel and mobility solutions with Urban Cruise.",
    }
  );
}

export default async function GlobalPartnerProgramPage() {
  const partner = await getPartnerContent("global");
  if (!partner?.content) return <ComingSoon />;

  return (
    <>
      <PageJsonLd
        name="Urban Cruise Partner Program"
        description="Build dependable travel and mobility solutions with Urban Cruise."
        path="/partner-program"
      />
      <GlobalPartnerPage content={partner?.content} />
    </>
  );
}

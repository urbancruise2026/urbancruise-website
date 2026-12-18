import ComingSoon from "@/app/coming-soon";
import GlobalAboutPage from "@/app/components/about-us/GlobalAboutPage";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";
import { getAboutContent } from "@/lib/cms";

export async function generateMetadata() {
  return (
    (await getCmsSeoMetadata("/about-urban-cruise")) ?? {
      title: "About Urban Cruise | Premium Vehicle Rental in India",
      description:
        "Learn about Urban Cruise and our nationwide vehicle rental services.",
    }
  );
}

export default async function AboutUrbanCruisePage() {
  const about = await getAboutContent("global");
  if (!about?.content) return <ComingSoon />;

  return (
    <>
      <PageJsonLd
        name="About Urban Cruise"
        description="Learn about Urban Cruise and our nationwide vehicle rental services."
        path="/about-urban-cruise"
      />
      <GlobalAboutPage content={about?.content} />
    </>
  );
}

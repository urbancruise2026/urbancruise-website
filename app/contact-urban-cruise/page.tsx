import ComingSoon from "@/app/coming-soon";
import GlobalContactContent from "@/app/components/contact/GlobalContactPage";
import PageJsonLd from "@/app/components/seo/PageJsonLd";
import { getCmsSeoMetadata } from "@/lib/cms-seo-metadata";
import { getContactContent } from "@/lib/cms";

export async function generateMetadata() {
  return (
    (await getCmsSeoMetadata("/contact-urban-cruise")) ?? {
      title: "Contact Urban Cruise",
      description:
        "Contact Urban Cruise for vehicle rental bookings and travel support across India.",
    }
  );
}

export default async function GlobalContactPage() {
  const contact = await getContactContent("global");
  if (!contact?.content) return <ComingSoon />;

  return (
    <>
      <PageJsonLd
        name="Contact Urban Cruise"
        description="Contact Urban Cruise for vehicle rental bookings and travel support across India."
        path="/contact-urban-cruise"
      />
      <GlobalContactContent content={contact?.content} />
    </>
  );
}

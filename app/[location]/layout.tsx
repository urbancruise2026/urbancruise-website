import type { ReactNode } from "react";
import JsonLd from "@/app/components/seo/JsonLd";
import { locationBusinessSchema } from "@/lib/schema";
import { getAvailableLocations } from "@/app/lib/location";

export const dynamicParams = false;

export async function generateStaticParams() {
  const locations = await getAvailableLocations();
  return locations
    .filter((location) => !location.isGlobal)
    .map(({ slug }) => ({ location: slug }));
}

export default async function LocationLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ location: string }>;
}) {
  const { location } = await params;

  return (
    <>
      <JsonLd
        data={[
          locationBusinessSchema(location),
        ]}
      />
      {children}
    </>
  );
}

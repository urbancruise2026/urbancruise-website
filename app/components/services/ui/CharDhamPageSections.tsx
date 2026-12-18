"use client";

import { TourPackageCardSection } from "./Card";

export default function CharDhamPageSections({
  cmsSections,
}: {
  cmsSections?: Record<string, object> | null;
}) {
  return (
    <>
      <TourPackageCardSection
        sectionKey="chardhampackages"
        content={cmsSections?.chardhampackages}
      />
    </>
  );
}

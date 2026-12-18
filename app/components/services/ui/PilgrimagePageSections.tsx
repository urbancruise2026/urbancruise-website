"use client";

import { TourPackageCardSection } from "./Card";

export default function PilgrimagePageSections({
  cmsSections,
}: {
  cmsSections?: Record<string, object> | null;
}) {
  return (
    <TourPackageCardSection
      sectionKey="pilgrimagepackages"
      content={cmsSections?.pilgrimagepackages}
    />
  );
}
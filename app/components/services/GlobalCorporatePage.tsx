"use client";

import Hero from "./ui/Hero";
import DeferredGlobalServiceSections from "./DeferredGlobalServiceSections";

export default function GlobalCorporatePage({
  cmsSections,
}: {
  cmsSections?: Record<string, object> | null;
}) {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        location="global"
        content={{
          eyebrow: "Corporate Travel Rental Service",
          title: "Corporate",
          titleHighlight: "",
          description:
            "Arrange reliable corporate transportation across India for employee commutes, executive travel, airport transfers, and business events.",
          backgroundImageAlt: "Corporate travel service across India",
          vehiclesImageAlt: "Vehicles for corporate travel",
        }}
        cmsContent={cmsSections?.hero}
      />
      <DeferredGlobalServiceSections
        variant="corporate"
        cmsSections={cmsSections}
      />
    </div>
  );
}

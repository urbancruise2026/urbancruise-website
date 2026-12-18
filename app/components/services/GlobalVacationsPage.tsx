"use client";

import Hero from "./ui/Hero";
import DeferredGlobalServiceSections from "./DeferredGlobalServiceSections";

export default function GlobalVacationsPage({
  cmsSections,
}: {
  cmsSections?: Record<string, object> | null;
}) {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        location="global"
        content={{
          eyebrow: "Global Vacation Vehicle Rental",
          title: "Plan Your Next",
          titleHighlight: "",
          description:
            "Explore destinations near and far with comfortable cars, tempo travellers, and buses, driven by professionals.",
          backgroundImageAlt: "Vacation vehicle rental service",
          vehiclesImageAlt: "Cars and buses for vacation travel",
        }}
        cmsContent={cmsSections?.hero}
      />
      <DeferredGlobalServiceSections
        variant="vacations"
        cmsSections={cmsSections}
      />
    </div>
  );
}
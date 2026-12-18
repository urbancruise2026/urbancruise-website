"use client";

import Hero from "./ui/Hero";
import DeferredGlobalServiceSections from "./DeferredGlobalServiceSections";

export default function GlobalWeddingPage({
  cmsSections,
}: {
  cmsSections?: Record<string, object> | null;
}) {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        location="global"
        content={{
          eyebrow: "Wedding Vehicle Rental",
          title: "Wedding",
          titleHighlight: "",
          description:
            "Arrange comfortable wedding travel across India with premium cars, tempo travellers, and buses driven by professional chauffeurs.",
          backgroundImageAlt: "Wedding vehicle rental across India",
          vehiclesImageAlt: "Cars and buses for wedding travel",
        }}
        cmsContent={cmsSections?.hero}
      />
      <DeferredGlobalServiceSections
        variant="wedding"
        cmsSections={cmsSections}
      />
    </div>
  );
}

// app/components/services/GlobalLocalTravelPage.tsx
"use client";

import Hero from "./ui/Hero";
import DeferredGlobalServiceSections from "./DeferredGlobalServiceSections";

export default function GlobalLocalTravelPage({
  cmsSections,
}: {
  cmsSections?: Record<string, object> | null;
}) {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        location="global"
        content={{
          eyebrow: "Global Local Travel Vehicle Rental",
          title: "Local Travel",
          titleHighlight: "",
          description:
            "Convenient and reliable local travel solutions wherever you are — airport transfers, city tours, and daily commuting services with professional drivers.",
          backgroundImageAlt: "Local travel vehicle rental service",
          vehiclesImageAlt: "Cars and buses for local travel",
        }}
        cmsContent={cmsSections?.hero}
      />
      <DeferredGlobalServiceSections
        variant="local-travel"
        cmsSections={cmsSections}
      />
    </div>
  );
}
// app/components/vehicles/DelhiLuxuryVansPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import LuxuryVans from "./luxury-cars-suvs-vans/delhi/LuxuryVans";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function DelhiLuxuryVansPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <LuxuryVans cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

// app/components/vehicles/DelhiLuxuryBusPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import LuxuryBus from "./luxury-buses/delhi/LuxuryBus";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function DelhiLuxuryBusPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <LuxuryBus cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

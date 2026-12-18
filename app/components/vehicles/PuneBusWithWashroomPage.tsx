// app/components/vehicles/PuneBusWithWashroomPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import BusWithWashroom from "./luxury-buses/pune/BusWithWashroom";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function PuneBusWithWashroomPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <BusWithWashroom cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

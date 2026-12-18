// app/components/vehicles/GurugramBusWithWashroomPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import BusWithWashroom from "./luxury-buses/gurugram/BusWithWashroom";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function GurugramBusWithWashroomPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <BusWithWashroom cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

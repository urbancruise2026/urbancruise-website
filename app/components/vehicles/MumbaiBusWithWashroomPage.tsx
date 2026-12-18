// app/components/vehicles/MumbaiBusWithWashroomPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import BusWithWashroom from "./luxury-buses/mumbai/BusWithWashroom";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function MumbaiBusWithWashroomPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <BusWithWashroom cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

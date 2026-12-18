// app/components/vehicles/MumbaiTempoTravellerPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import TempoTraveller from "./tempo-travellers/mumbai/TempoTraveller";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function MumbaiTempoTravellerPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <TempoTraveller cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}
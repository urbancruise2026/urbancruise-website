// app/components/vehicles/DelhiMaharajaTempoTravellerPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import MaharajaTempoTraveller from "./tempo-travellers/delhi/MaharajaTempoTraveller";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function DelhiMaharajaTempoTravellerPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <MaharajaTempoTraveller cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

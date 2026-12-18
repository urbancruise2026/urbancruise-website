// app/components/vehicles/GurugramLuxuryCarsSuvsPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import LuxuryCarsSuvs from "./luxury-cars-suvs-vans/gurugram/LuxuryCarsSuvs";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function GurugramLuxuryCarsSuvsPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <LuxuryCarsSuvs cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}
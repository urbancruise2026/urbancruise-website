// app/components/vehicles/MumbaiLuxuryCarsSuvsPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import LuxuryCarsSuvs from "./luxury-cars-suvs-vans/mumbai/LuxuryCarsSuvs";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function MumbaiLuxuryCarsSuvsPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <LuxuryCarsSuvs cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}
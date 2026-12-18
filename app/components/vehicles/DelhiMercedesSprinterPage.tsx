// app/components/vehicles/DelhiMercedesSprinterPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import MercedesSprinter from "./luxury-cars-suvs-vans/delhi/MercedesSprinter";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function DelhiMercedesSprinterPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <MercedesSprinter cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

// app/components/vehicles/PuneCarSuvsPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import CarSuvs from "./cars-suvs/pune/CarSuvs";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function PuneCarSuvsPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <CarSuvs cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

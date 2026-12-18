// app/components/vehicles/DelhiCarSuvsPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import CarSuvs from "./cars-suvs/delhi/CarSuvs";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function DelhiCarSuvsPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <CarSuvs cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

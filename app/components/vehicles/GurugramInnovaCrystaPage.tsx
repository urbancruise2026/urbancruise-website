// app/components/vehicles/GurugramInnovaCrystaPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import InnovnaCrysta from "./cars-suvs/gurugram/InnovaCrysta";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function GurugramInnovaCrystaPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <InnovnaCrysta cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}
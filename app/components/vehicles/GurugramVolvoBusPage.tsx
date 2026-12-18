// app/components/vehicles/GurugramVolvoBusPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import VolvoBus from "./luxury-buses/gurugram/VolvoBus";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function GurugramVolvoBusPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <VolvoBus cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}


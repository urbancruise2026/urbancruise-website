// app/components/vehicles/PuneVolvoBusPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import VolvoBus from "./luxury-buses/pune/VolvoBus";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function PuneVolvoBusPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <VolvoBus cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

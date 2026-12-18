// app/components/vehicles/GurugramBharatBenzBusPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import BharatBenzBus from "./luxury-buses/gurugram/BharatBenzBus";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function GurugramBharatBenzBusPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <BharatBenzBus cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

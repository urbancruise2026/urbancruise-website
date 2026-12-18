// app/components/vehicles/GurugramMiniBusPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import MiniBus from "./mini-bus/gurugram/MiniBus";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function GurugramMiniBusPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <MiniBus cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

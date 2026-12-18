// app/components/vehicles/PuneMiniBusPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import MiniBus from "./mini-bus/pune/MiniBus";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function PuneMiniBusPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <MiniBus cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}


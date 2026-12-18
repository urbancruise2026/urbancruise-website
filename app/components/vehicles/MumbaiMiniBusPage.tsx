// app/components/vehicles/MumbaiMiniBusPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import MiniBus from "./mini-bus/mumbai/MiniBus";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function MumbaiMiniBusPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <MiniBus cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

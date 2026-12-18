// app/components/vehicles/MumbaiVolvoBusPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import VolvoBus from "./luxury-buses/mumbai/VolvoBus";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function MumbaiVolvoBusPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <VolvoBus cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}
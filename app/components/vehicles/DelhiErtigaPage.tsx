// app/components/vehicles/DelhiErtigaPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import Ertiga from "./cars-suvs/delhi/Ertiga";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function DelhiErtigaPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <Ertiga cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

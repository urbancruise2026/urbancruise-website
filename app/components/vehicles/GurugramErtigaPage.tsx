// app/components/vehicles/GurugramErtigaPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import Ertiga from "./cars-suvs/gurugram/Ertiga";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function GurugramErtigaPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <Ertiga cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}
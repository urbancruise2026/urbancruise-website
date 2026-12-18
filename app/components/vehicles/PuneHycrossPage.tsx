// app/components/vehicles/PuneHycrossPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import Hycross from "./cars-suvs/pune/Hycross";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function PuneHycrossPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <Hycross cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}
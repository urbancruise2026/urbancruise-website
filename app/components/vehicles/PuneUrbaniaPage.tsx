// app/components/vehicles/PuneUrbaniaPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import Urbania from "./urbania/pune/Urbania";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function PuneUrbaniaPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <Urbania cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

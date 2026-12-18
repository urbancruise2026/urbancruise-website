// app/components/vehicles/PuneSleeperBusPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import SleeperSemiSleeperBus from "./luxury-buses/pune/SleeperSemiSleeperBus";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function PuneSleeperBusPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <SleeperSemiSleeperBus cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}
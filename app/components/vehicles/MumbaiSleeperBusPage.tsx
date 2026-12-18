// app/components/vehicles/MumbaiSleeperBusPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import SleeperSemiSleeperBus from "./luxury-buses/mumbai/SleeperSemiSleeperBus";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function MumbaiSleeperBusPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <SleeperSemiSleeperBus cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

// app/components/vehicles/DelhiUrbaniaPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import Urbania from "./urbania/delhi/Urbania";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function DelhiUrbaniaPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <Urbania cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

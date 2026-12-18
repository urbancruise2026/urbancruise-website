// app/components/vehicles/GurugramUrbaniaPage.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import Urbania from "./urbania/gurugram/Urbania";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function GurugramUrbaniaPage({ cmsMeta, cmsSections }: Props) {
  return (
    <main className="min-h-screen w-full bg-white">
      <Urbania cmsMeta={cmsMeta} cmsSections={cmsSections} />
    </main>
  );
}

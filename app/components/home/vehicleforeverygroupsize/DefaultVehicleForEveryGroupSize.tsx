"use client";

import DelhiVehicleForEveryGroupSize from "./DelhiVehicleForEveryGroupSize";
import type { VehicleForEveryGroupSizeProps } from "@/app/components/VehicleForEveryGroupSizeSelector";

export default function DefaultVehicleForEveryGroupSize({
  content,
  showCategoryTabs,
}: VehicleForEveryGroupSizeProps) {
  return (
    <DelhiVehicleForEveryGroupSize
      content={content}
      showCategoryTabs={showCategoryTabs}
    />
  );
}
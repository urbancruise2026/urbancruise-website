"use client";

import DelhiVehicleForEveryGroupSize from "./DelhiVehicleForEveryGroupSize";
import type { VehicleForEveryGroupSizeProps } from "@/app/components/VehicleForEveryGroupSizeSelector";

export default function DefaultVehicleForEveryGroupSize({
  content,
}: VehicleForEveryGroupSizeProps) {
  return <DelhiVehicleForEveryGroupSize content={content} />;
}
"use client";

import DelhiVehicleForEveryGroupSize from "@/app/components/home/vehicleforeverygroupsize/DelhiVehicleForEveryGroupSize";
import type { VehicleForEveryGroupSizeProps } from "@/app/components/VehicleForEveryGroupSizeSelector";

export default function VehicleForEveryGroupSize(props: VehicleForEveryGroupSizeProps) {
  return <DelhiVehicleForEveryGroupSize {...props} />;
}

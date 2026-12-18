"use client";

import type { ComponentProps } from "react";
import DelhiVehicleForEveryOccasion from "./DelhiVehicleForEveryOccasion";

export default function DefaultVehicleForEveryOccasion({
  content,
}: ComponentProps<typeof DelhiVehicleForEveryOccasion>) {
  return <DelhiVehicleForEveryOccasion content={content} />;
}
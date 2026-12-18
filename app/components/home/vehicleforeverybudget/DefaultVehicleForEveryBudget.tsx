"use client";

import type { ComponentProps } from "react";
import DelhiVehicleForEveryBudget from "./DelhiVehicleForEveryBudget";

export default function DefaultVehicleForEveryBudget({
  content,
}: ComponentProps<typeof DelhiVehicleForEveryBudget>) {
  return <DelhiVehicleForEveryBudget content={content} />;
}
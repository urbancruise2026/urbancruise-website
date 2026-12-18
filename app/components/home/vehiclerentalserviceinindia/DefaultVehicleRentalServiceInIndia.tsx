"use client";

import type { ComponentProps } from "react";
import DelhiVehicleRentalServiceInIndia from "./DelhiVehicleRentalServiceInIndia";

export default function DefaultVehicleRentalServiceInIndia({
  content,
}: ComponentProps<typeof DelhiVehicleRentalServiceInIndia>) {
  return <DelhiVehicleRentalServiceInIndia content={content} />;
}
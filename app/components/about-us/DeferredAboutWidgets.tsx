"use client";

import dynamic from "next/dynamic";
import type { AboutUsContent } from "./types";
import DeferredSection from "@/app/components/shared/DeferredSection";
import SectionSkeleton from "@/app/components/shared/SectionSkeleton";

const OurTrustedPartner = dynamic(
  () => import("../ourtrustedpartner/OurTrustedPartner"),
  { loading: SectionSkeleton }
);
const DelhiVehicleRentalServiceInIndia = dynamic(
  () => import("../home/vehiclerentalserviceinindia/DelhiVehicleRentalServiceInIndia"),
  { loading: SectionSkeleton }
);

export default function DeferredAboutWidgets({
  partners,
  network,
}: Pick<AboutUsContent, "partners" | "network">) {
  return (
    <>
      {partners && (
        <DeferredSection>
          <OurTrustedPartner content={partners} />
        </DeferredSection>
      )}
      {network && (
        <DeferredSection>
          <DelhiVehicleRentalServiceInIndia content={network} />
        </DeferredSection>
      )}
    </>
  );
}

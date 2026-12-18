"use client";

import Hero from "./ui/Hero";
import DelhiVehicleRentalServiceInIndia from "../home/vehiclerentalserviceinindia/DelhiVehicleRentalServiceInIndia";
import OurTrustedPartner from "../ourtrustedpartner/OurTrustedPartner";
import About from "./ui/About";
import PartnershipProgram from "./ui/PartnershipProgram";
import PartnershipProgramContact from "./ui/PartnershipProgramContact";
import type { PartnerPageProps } from "./types";

export default function GlobalPartnerPage({ content }: PartnerPageProps) {
  return (
    <main className="min-h-screen bg-white">
      {content?.hero && <Hero content={content.hero} />}
      {content?.about && <About content={content.about} />}
      {content?.partnershipProgram && (
        <PartnershipProgram content={content.partnershipProgram} />
      )}
      {content?.partnershipProgramContact && (
        <PartnershipProgramContact content={content.partnershipProgramContact} />
      )}
      {content?.partners && <OurTrustedPartner content={content.partners} />}
      {content?.network && (
        <DelhiVehicleRentalServiceInIndia content={content.network} />
      )}
    </main>
  );
}

import OurTrustedPartner from "../ourtrustedpartner/OurTrustedPartner";
import Hero from "./ui/Hero";
import TestimonialsSection from "./ui/TestimonialsSection";
import DelhiVehicleRentalServiceInIndia from "../home/vehiclerentalserviceinindia/DelhiVehicleRentalServiceInIndia";
import type { TestimonialsPageProps } from "./types";

export default function GlobalTestimonialsPage({ content }: TestimonialsPageProps) {
  return (
    <main className="min-h-screen bg-white">
      {content?.hero && <Hero content={content.hero} />}
      {content?.testimonials && (
        <TestimonialsSection content={content.testimonials} />
      )}
      {content?.partners && <OurTrustedPartner content={content.partners} />}
      {content?.network && (
        <DelhiVehicleRentalServiceInIndia content={content.network} />
      )}
    </main>
  );
}

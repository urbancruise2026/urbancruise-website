import OurTrustedPartner from "../ourtrustedpartner/OurTrustedPartner";
import ContactForm from "./ui/ContactForm";
import Hero from "./ui/Hero";
import DelhiVehicleRentalServiceInIndia from "../home/vehiclerentalserviceinindia/DelhiVehicleRentalServiceInIndia";
import type { ContactPageProps } from "./types";

export default function GlobalContactPage({ content }: ContactPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {content?.hero && <Hero content={content.hero} />}
      {content?.contactForm && <ContactForm content={content.contactForm} />}
      {content?.partners && <OurTrustedPartner content={content.partners} />}
      {content?.network && (
        <DelhiVehicleRentalServiceInIndia content={content.network} />
      )}
    </div>
  );
}

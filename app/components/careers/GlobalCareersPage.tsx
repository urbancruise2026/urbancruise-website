import OurTrustedPartner from "../ourtrustedpartner/OurTrustedPartner";
import Hero from "./ui/Hero";
import About from "../about-us/ui/About";
import HiringProcess from "./ui/HiringProcess";
import Perks from "./ui/Perks";
import WhyJoin from "./ui/WhyJoin";
import DelhiVehicleRentalServiceInIndia from "../home/vehiclerentalserviceinindia/DelhiVehicleRentalServiceInIndia";
import type { CareersPageContent } from "./types";

export default function GlobalCareersPage({
  content,
  location,
}: {
  content?: CareersPageContent | null;
  location: string;
}) {
  return (
    <div className="min-h-screen bg-white">
      {content?.hero && <Hero content={content.hero} />}
      {content?.about && <About content={content.about} />}
      {content?.whyJoin && <WhyJoin content={content.whyJoin} />}
      {content?.perks && (
        <Perks location={location} content={content.perks} />
      )}
      {content?.hiringProcess && (
        <HiringProcess content={content.hiringProcess} />
      )}
      {content?.partners && <OurTrustedPartner content={content.partners} />}
      {content?.network && (
        <DelhiVehicleRentalServiceInIndia content={content.network} />
      )}
    </div>
  );
}

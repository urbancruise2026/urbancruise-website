// app/components/vehicles/cars-suvs/delhi/CarSuvs.tsx
"use client";



import type { VehiclePageMeta } from "@/app/components/vehicles/types";import Hero from "./ui/Hero";
import About from "./ui/About";
import HowItWorks from "./ui/HowItWorks";
import VehicleForEveryBudget from "./ui/VehicleForEveryBudget";
import VehicleForEveryGroupSize from "./ui/VehicleForEveryGroupSize";
import VehicleForEveryOccasion from "./ui/VehicleForEveryOccasion";
import WhyChooseUrbanCruise from "./ui/WhyChooseUrbanCruise";
import Testimonials from "./ui/Testimonials";
import Faqs from "./ui/Faq's";
import VehicleRentalServiceInIndia from "./ui/VehicleRentalServiceInIndia";
import OurTrustedPartner from "../../../ourtrustedpartner/OurTrustedPartner";
import DownloadApp from "../../../download-app/DownloadApp";
import PlaceToVisit from "./ui/PlaceToVisit";
import LookingForOtherVehicle from "./ui/LookingForOtherVehicle";
import { ServicesInVariousCitiesPlacement } from "@/app/components/vehicles/ServicesInVariousCities";

interface Props {
  cmsMeta?: VehiclePageMeta | null;
  cmsSections?: Record<string, object> | null;
}

export default function CarSuvs({ cmsMeta, cmsSections }: Props) {
  const s = cmsSections ?? {};

  return (
    <section className="min-h-[calc(100vh-4rem)]">
      <Hero
        content={{
          ...s.hero,
          quickcall:
            s.quickcall ??
            ("quickcall" in s.hero ? s.hero.quickcall : undefined),
        }}
        meta={cmsMeta}
      />
      <About content={s.about} />
      <HowItWorks content={s.howitworks} />
      <VehicleForEveryBudget content={s.vehiclebudget} />
      <VehicleForEveryGroupSize content={s.groupsize} />
      <LookingForOtherVehicle content={s.lookingvehicle} />
      <ServicesInVariousCitiesPlacement />
      <VehicleForEveryOccasion content={s.occasion} />
      <WhyChooseUrbanCruise content={s.whychoose} />
      <Testimonials content={s.testimonials} />
      <PlaceToVisit content={s.discover} />
      <Faqs content={s.faq} />
      <VehicleRentalServiceInIndia content={s.servicelocations} />
      <OurTrustedPartner content={s.partners} />
      <DownloadApp content={s.downloadapp} />
    </section>
  );
}

"use client";

import dynamic from "next/dynamic";
import DeferredSection from "@/app/components/shared/DeferredSection";
import SectionSkeleton from "@/app/components/shared/SectionSkeleton";

const About = dynamic(() => import("./ui/About"), {
  loading: SectionSkeleton,
});
const HowItWorks = dynamic(() => import("./ui/HowItWorks"), {
  loading: SectionSkeleton,
});
const VehicleForEveryGroupSize = dynamic(
  () => import("./ui/VehicleForEveryGroupSize"),
  { loading: SectionSkeleton }
);
const VehicleForEveryOccasion = dynamic(
  () => import("./ui/VehicleForEveryOccasion"),
  { loading: SectionSkeleton }
);
const WeddingServicePageSections = dynamic(
  () => import("./ui/WeddingServicePageSections"),
  { loading: SectionSkeleton }
);
const CorporateServicePageSections = dynamic(
  () => import("./ui/CorporateServicePageSections"),
  { loading: SectionSkeleton }
);
const VacationPageSections = dynamic(
  () => import("./ui/VacationPageSections"),
  { loading: SectionSkeleton }
);
const AboutService = dynamic(() => import("./ui/AboutService"), {
  loading: SectionSkeleton,
});
const SafariZones = dynamic(() => import("./ui/SafariZones"), {
  loading: SectionSkeleton,
});
const WhyChooseUrbanCruise = dynamic(
  () => import("./ui/WhyChooseUrbanCruise"),
  { loading: SectionSkeleton }
);
const Testimonial = dynamic(() => import("./ui/Testimonial"), {
  loading: SectionSkeleton,
});
const Faqs = dynamic(() => import("./ui/Faqs"), {
  loading: SectionSkeleton,
});
const VehicleRentalServiceInIndia = dynamic(
  () => import("./ui/VehicleRentalServiceInIndia"),
  { loading: SectionSkeleton }
);
const OurTrustedPartner = dynamic(() => import("./ui/OurTrustedPartner"), {
  loading: SectionSkeleton,
});

type GlobalServiceVariant =
  | "wedding"
  | "corporate"
  | "vacations"
  | "local-travel";

export default function DeferredGlobalServiceSections({
  variant,
  cmsSections,
}: {
  variant: GlobalServiceVariant;
  cmsSections?: Record<string, object> | null;
}) {
  return (
    <>
      <DeferredSection>
        <About location="global" content={cmsSections?.about} />
      </DeferredSection>
      <DeferredSection>
        <HowItWorks location="global" content={cmsSections?.howitworks} />
      </DeferredSection>
      <DeferredSection>
        <VehicleForEveryGroupSize
          location="global"
          content={cmsSections?.groupsize}
        />
      </DeferredSection>
      <DeferredSection>
        <VehicleForEveryOccasion
          location="global"
          content={cmsSections?.occasion}
        />
      </DeferredSection>

      {variant === "wedding" && (
        <DeferredSection>
          <WeddingServicePageSections cmsSections={cmsSections} />
        </DeferredSection>
      )}
      {variant === "corporate" && (
        <DeferredSection>
          <CorporateServicePageSections cmsSections={cmsSections} />
        </DeferredSection>
      )}
      {(variant === "vacations" || variant === "local-travel") && (
        <DeferredSection>
          <VacationPageSections cmsSections={cmsSections} />
        </DeferredSection>
      )}
      {(variant === "wedding" ||
        variant === "corporate" ||
        variant === "local-travel") && (
        <DeferredSection>
          <AboutService content={cmsSections?.aboutservice} />
        </DeferredSection>
      )}
      {variant === "vacations" && (
        <DeferredSection>
          <SafariZones content={cmsSections?.safarizones} />
        </DeferredSection>
      )}

      <DeferredSection>
        <WhyChooseUrbanCruise
          location="global"
          content={cmsSections?.whychoose}
        />
      </DeferredSection>
      <DeferredSection>
        <Testimonial location="global" content={cmsSections?.testimonials} />
      </DeferredSection>
      <DeferredSection>
        <Faqs location="global" content={cmsSections?.faq} />
      </DeferredSection>
      <DeferredSection>
        <VehicleRentalServiceInIndia
          location="global"
          content={cmsSections?.servicelocations}
        />
      </DeferredSection>
      <DeferredSection>
        <OurTrustedPartner content={cmsSections?.partners} />
      </DeferredSection>
    </>
  );
}

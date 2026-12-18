"use client";

import dynamic from "next/dynamic";
import type { HomeSections } from "@/lib/cms";
import DeferredSection from "@/app/components/shared/DeferredSection";
import SectionSkeleton from "@/app/components/shared/SectionSkeleton";

const HeroSelector = dynamic(() => import("../HeroSelector"), {
  loading: SectionSkeleton,
});
const AboutSelector = dynamic(() => import("../AboutSelector"), {
  loading: SectionSkeleton,
});
const HowItWorksSelector = dynamic(() => import("../HowItWorksSelector"), {
  loading: SectionSkeleton,
});
const VehicleForEveryBudgetSelector = dynamic(
  () => import("../VehicleForEveryBudgetSelector"),
  { loading: SectionSkeleton }
);
const VehicleForEveryGroupSizeSelector = dynamic(
  () => import("../VehicleForEveryGroupSizeSelector"),
  { loading: SectionSkeleton }
);
const VehicleForEveryOccasionSelector = dynamic(
  () => import("../VehicleForEveryOccasionSelector"),
  { loading: SectionSkeleton }
);
const WhyChooseUrbanCruiseSelector = dynamic(
  () => import("../WhyChooseUrbanCruiseSelector"),
  { loading: SectionSkeleton }
);
const TestimonialSelector = dynamic(() => import("../TestimonialSelector"), {
  loading: SectionSkeleton,
});
const FaqsSelector = dynamic(() => import("../Faq'sSelector"), {
  loading: SectionSkeleton,
});
const GlobalFaqsSelector = dynamic(() => import("../GlobalFaqsSelector"), {
  loading: SectionSkeleton,
});
const VehicleRentalServiceInIndiaSelector = dynamic(
  () => import("../VehicleRentalServiceInIndiaSelector"),
  { loading: SectionSkeleton }
);
const OurTrustedPartner = dynamic(
  () => import("../ourtrustedpartner/OurTrustedPartner"),
  { loading: SectionSkeleton }
);
const DownloadApp = dynamic(() => import("../download-app/DownloadApp"), {
  loading: SectionSkeleton,
});

export default function HomePageSections({
  sections,
  isGlobal = false,
}: {
  sections: HomeSections;
  isGlobal?: boolean;
}) {
  const HomeFaqsSelector = isGlobal ? GlobalFaqsSelector : FaqsSelector;

  return (
    <>
      {sections.hero && <HeroSelector content={sections.hero} />}
      {sections.about && (
        <DeferredSection>
          <AboutSelector content={sections.about} />
        </DeferredSection>
      )}
      {sections.howitworks && (
        <DeferredSection>
          <HowItWorksSelector content={sections.howitworks} />
        </DeferredSection>
      )}
      {sections.vehiclebudget && (
        <DeferredSection>
          <VehicleForEveryBudgetSelector content={sections.vehiclebudget} />
        </DeferredSection>
      )}
      {sections.groupsize && (
        <DeferredSection>
          <VehicleForEveryGroupSizeSelector content={sections.groupsize} />
        </DeferredSection>
      )}
      {sections.occasion && (
        <DeferredSection>
          <VehicleForEveryOccasionSelector content={sections.occasion} />
        </DeferredSection>
      )}
      {sections.whychoose && (
        <DeferredSection>
          <WhyChooseUrbanCruiseSelector content={sections.whychoose} />
        </DeferredSection>
      )}
      {sections.testimonials && (
        <DeferredSection>
          <TestimonialSelector content={sections.testimonials} />
        </DeferredSection>
      )}
      {sections.faq && (
        <DeferredSection>
          <HomeFaqsSelector content={sections.faq} />
        </DeferredSection>
      )}
      {sections.servicelocations && (
        <DeferredSection>
          <VehicleRentalServiceInIndiaSelector
            content={sections.servicelocations}
          />
        </DeferredSection>
      )}
      {sections.partners && (
        <DeferredSection>
          <OurTrustedPartner content={sections.partners} />
        </DeferredSection>
      )}
      {sections.downloadapp && (
        <DeferredSection>
          <DownloadApp content={sections.downloadapp} />
        </DeferredSection>
      )}
    </>
  );
}

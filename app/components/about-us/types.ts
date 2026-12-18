import type { VehicleRentalServiceProps } from "@/app/components/VehicleRentalServiceInIndiaSelector";
import type { TrustedPartnerContent } from "@/app/components/ourtrustedpartner/OurTrustedPartner";
import type { AboutProps } from "./ui/About";
import type { HeroProps } from "./ui/Hero";
import type { OfficesTeamProps } from "./ui/OfficesTeam";
import type { OurStoryProps } from "./ui/OurStory";

export interface AboutUsContent {
  hero?: NonNullable<HeroProps["content"]>;
  about?: NonNullable<AboutProps["content"]>;
  story?: NonNullable<OurStoryProps["content"]>;
  officesTeam?: NonNullable<OfficesTeamProps["content"]>;
  partners?: TrustedPartnerContent;
  network?: NonNullable<VehicleRentalServiceProps["content"]>;
}

export interface AboutUsPageProps {
  content?: AboutUsContent;
}

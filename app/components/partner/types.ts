import type { VehicleRentalServiceContent } from "@/app/components/VehicleRentalServiceInIndiaSelector";
import type { TrustedPartnerContent } from "@/app/components/ourtrustedpartner/OurTrustedPartner";
import type { AboutProps } from "./ui/About";
import type { HeroProps } from "./ui/Hero";

export interface PartnershipProgramStep {
  title: string;
  description: string;
}

export interface PartnershipProgramContent {
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  steps?: PartnershipProgramStep[];
  statValue?: string;
  statLabel?: string;
  paragraph?: string;
  image?: string;
  imageAlt?: string;
  badgeText?: string;
}

export interface PartnershipProgramContactContent {
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  description?: string;
  steps?: PartnershipProgramStep[];
}

export interface PartnerPageContent {
  hero?: NonNullable<HeroProps["content"]>;
  about?: NonNullable<AboutProps["content"]>;
  partnershipProgram?: PartnershipProgramContent;
  partnershipProgramContact?: PartnershipProgramContactContent;
  partners?: TrustedPartnerContent;
  network?: VehicleRentalServiceContent;
}

export interface PartnerPageProps {
  content?: PartnerPageContent;
}

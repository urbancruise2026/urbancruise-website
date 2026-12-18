import type { VehicleRentalServiceContent } from "../VehicleRentalServiceInIndiaSelector";
import type { TrustedPartnerContent } from "../ourtrustedpartner/OurTrustedPartner";
import type { AboutProps } from "../about-us/ui/About";
import type { HeroProps } from "./ui/Hero";
import type { CareerDepartment, CareerOpening } from "./ui/careerRoles";

export interface CareerSectionContent {
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  description?: string;
}

export type CareerWhyJoinIcon = "growth" | "ideas" | "career" | "team";

export interface CareerWhyJoinItem {
  icon?: CareerWhyJoinIcon;
  title?: string;
  text?: string;
}

export interface CareerWhyJoinContent extends CareerSectionContent {
  image?: string;
  imagePublicId?: string;
  imageAlt?: string;
  items?: CareerWhyJoinItem[];
}

export type CareerDepartmentId = CareerDepartment["id"];

export interface CareerDepartmentCardContent {
  id: CareerDepartmentId;
  icon?: CareerDepartmentId;
  title?: string;
  description?: string;
}

export interface CareerPerksContent extends CareerSectionContent {
  departments?: CareerDepartmentCardContent[];
  hoverHint?: string;
  cardEyebrow?: string;
  cardLinkLabel?: string;
}

export type HiringProcessIcon =
  | "apply"
  | "screening"
  | "interview"
  | "offer"
  | "onboarding";

export interface HiringProcessStep {
  icon?: HiringProcessIcon;
  title?: string;
  text?: string;
}

export interface HiringProcessContent extends CareerSectionContent {
  steps?: HiringProcessStep[];
  stepLabel?: string;
  stepOfLabel?: string;
  previousLabel?: string;
  nextStepLabel?: string;
  startOverLabel?: string;
}

export type CareerRoleIcon =
  | "comments"
  | "target"
  | "heart"
  | "chart"
  | "phone"
  | "search"
  | "document"
  | "refresh"
  | "trophy"
  | "handshake"
  | "bullhorn"
  | "share"
  | "pen"
  | "calendar"
  | "bus"
  | "headset"
  | "route"
  | "check"
  | "calculator"
  | "code"
  | "puzzle"
  | "database"
  | "bug"
  | "plug"
  | "shield"
  | "users"
  | "door"
  | "user-check"
  | "clipboard"
  | "lock"
  | "bulb";

export interface CareerRoleCard {
  icon?: CareerRoleIcon;
  title?: string;
  description?: string;
}

export interface CareerRoleBenefit {
  icon?:
    | "location"
    | "headset"
    | "chart"
    | "team"
    | "code"
    | "bulb"
    | "heart"
    | "handshake"
    | "search"
    | "bullhorn"
    | "share"
    | "calendar"
    | "bus"
    | "document"
    | "clipboard"
    | "shield";
  title?: string;
  subtitle?: string;
}

export interface CareerRoleIntroContent extends CareerSectionContent {
  paragraphs?: string[];
  bullets?: string[];
  highlightTitle?: string;
  highlightDescription?: string;
  highlights?: CareerRoleCard[];
}

export interface CareerRoleListSection extends CareerSectionContent {
  items?: CareerRoleCard[];
}

export interface CareerRoleQualitySection extends CareerSectionContent {
  summaryTitle?: string;
  items?: Array<{
    icon?: CareerRoleIcon;
    title?: string;
    description?: string;
  }>;
}

export interface CareerRoleGrowthSection extends CareerSectionContent {
  steps?: Array<{ title?: string; description?: string }>;
}

export interface CareerRoleOpportunity extends CareerSectionContent {
  departmentLabel?: string;
  locationLabel?: string;
  buttonLabel?: string;
}

export interface CareerRoleOpening {
  title?: string;
  positions?: number | string;
  skills?: string[] | string;
  description?: string;
  applicationTitle?: string;
  applicationDescription?: string;
  applicationMessagePlaceholder?: string;
  applicationIcon?: CareerOpening["applicationIcon"];
}

export interface CareerRolePageContent {
  hero?: NonNullable<HeroProps["content"]>;
  openingsSection?: {
    eyebrow?: string;
    title?: string;
    applyLabel?: string;
  };
  openings?: CareerRoleOpening[];
  benefits?: CareerRoleBenefit[];
  role?: CareerRoleIntroContent;
  responsibilities?: CareerRoleListSection;
  qualities?: CareerRoleQualitySection;
  growth?: CareerRoleGrowthSection;
  opportunity?: CareerRoleOpportunity;
}

export interface CareersPageContent {
  hero?: NonNullable<HeroProps["content"]>;
  about?: NonNullable<AboutProps["content"]>;
  whyJoin?: CareerWhyJoinContent;
  perks?: CareerPerksContent;
  hiringProcess?: HiringProcessContent;
  salesPage?: CareerRolePageContent;
  itPage?: CareerRolePageContent;
  humanResourcesPage?: CareerRolePageContent;
  digitalMarketingPage?: CareerRolePageContent;
  operationsPage?: CareerRolePageContent;
  accountsFinancePage?: CareerRolePageContent;
  partners?: TrustedPartnerContent;
  network?: VehicleRentalServiceContent;
}

import type { VehicleRentalServiceContent } from "@/app/components/VehicleRentalServiceInIndiaSelector";
import type { TrustedPartnerContent } from "@/app/components/ourtrustedpartner/OurTrustedPartner";
import type { HeroProps } from "./ui/Hero";

export interface TestimonialEntry {
  id: number | string;
  name: string;
  location: string;
  category: string;
  rating: number;
  date: string;
  avatar: string;
  content: string;
  service: string;
}

export interface TestimonialsSectionContent {
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  description?: string;
  ratingValue?: number;
  ratingLabel?: string;
  items?: TestimonialEntry[];
}

export interface TestimonialsPageContent {
  hero?: NonNullable<HeroProps["content"]>;
  testimonials?: TestimonialsSectionContent;
  partners?: TrustedPartnerContent;
  network?: VehicleRentalServiceContent;
}

export interface TestimonialsPageProps {
  content?: TestimonialsPageContent;
}

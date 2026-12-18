import type { ReactNode } from "react";

export interface VehicleForEveryOccasionCard {
  title: string;
  highlight: string;
  description: string;
  readMoreLink?: string;
  seats: string;
  price: string;
  location: string;
  image: string;
  imageAlt?: string;
  features: string[];
}

export interface VehicleForEveryOccasionTab {
  id: string;
  label: string;
  icon: ReactNode;
  cards: VehicleForEveryOccasionCard[];
}

export interface VehicleForEveryOccasionContent {
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  subtitle?: string;
  description?: string;
  tabs?: Array<{
    slug?: string;
    label?: string;
    cards?: Array<{
      title?: string;
      highlight?: string;
      description?: string;
      readMoreLink?: string;
      seats?: string;
      price?: string;
      location?: string;
      image?: string;
      features?: string[];
    }>;
  }>;
}

export interface VehicleQuickCallContent {
  icon?: string;
  title?: string;
  subtitle?: string;
  namePlaceholder?: string;
  phonePlaceholder?: string;
  submitLabel?: string;
  submitIcon?: string;
  formAction?: string;
  successMessage?: string;
}

export interface VehiclePageMeta {
  title?: string;
  eyebrow?: string;
  description?: string;
  [key: string]: unknown;
}

export interface VehicleFaqContentItem {
  id?: number | string;
  number?: number | string;
  question?: string;
  answer?:
    | string
    | {
        blocks?: Array<{ data?: { text?: string } }>;
      };
}

export interface VehicleHowItWorksStep {
  number?: string;
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}

export interface VehicleListingContent {
  title?: string;
  name?: string;
  seats?: string;
  size?: string;
  image?: string;
  imageAlt?: string;
}

export interface VehicleFeatureContent {
  label?: string;
  value?: string | number;
  icon?: string;
}

export interface VehicleComparisonCardContent {
  name?: string;
  title?: string;
  price?: string | number;
  badge?: string;
  image?: string;
  imageAlt?: string;
  background?: string;
  footerText?: string;
  features?: VehicleFeatureContent[];
}

export interface VehicleComparisonContent {
  cardA?: VehicleComparisonCardContent;
  cardB?: VehicleComparisonCardContent;
  cardC?: VehicleComparisonCardContent;
}

export interface VehiclePriceRowContent {
  id?: number | string;
  title?: string;
  name?: string;
  subLabel?: string;
  seats?: string;
  seater?: string;
  model?: string;
  type?: string;
  seating?: string;
  price?: string | number;
  image?: string;
  imageAlt?: string;
  bookLabel?: string;
  bookLink?: string;
  kilometerRate?: string | number;
  extraKmRate?: string | number;
}

export interface VehicleBenefitContent {
  number?: string | number;
  title?: string;
  description?: string[];
  items?: string[];
  image?: string;
  imageAlt?: string;
  color?: string;
}

export interface VehicleSectionContent {
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  titleAccent?: string;
  subtitle?: string;
  tagline?: string;
  description?: string;
  paragraphs?: string[];
  videoUrl?: string;
  items?: VehicleFaqContentItem[];
  steps?: VehicleHowItWorksStep[];
  vehicles?: VehicleListingContent[];
  comparisons?: VehicleComparisonContent[];
  benefits?: VehicleBenefitContent[];
  rows?: VehiclePriceRowContent[];
  backgroundImage?: string;
  backgroundImageAlt?: string;
  vehiclesImage?: string;
  vehiclesImageAlt?: string;
  quickcall?: VehicleQuickCallContent;
  illustration?: string;
  col1Header?: string;
  col2Header?: string;
  col3Header?: string;
  supportTitle?: string;
  supportSubtitle?: string;
  supportButtonLabel?: string;
}

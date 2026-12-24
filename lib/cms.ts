// ============================================================
// CMS API client — fetches content from cms-urban-cruise
// ============================================================
import type { ComponentProps } from "react";
import type HeroSelector from "@/app/components/HeroSelector";
import type AboutSelector from "@/app/components/AboutSelector";
import type HowItWorksSelector from "@/app/components/HowItWorksSelector";
import type VehicleForEveryBudgetSelector from "@/app/components/VehicleForEveryBudgetSelector";
import type VehicleForEveryGroupSizeSelector from "@/app/components/VehicleForEveryGroupSizeSelector";
import type VehicleForEveryOccasionSelector from "@/app/components/VehicleForEveryOccasionSelector";
import type WhyChooseUrbanCruiseSelector from "@/app/components/WhyChooseUrbanCruiseSelector";
import type TestimonialSelector from "@/app/components/TestimonialSelector";
import type FaqsSelector from "@/app/components/Faq'sSelector";
import type GlobalFaqsSelector from "@/app/components/GlobalFaqsSelector";
import type VehicleRentalServiceInIndiaSelector from "@/app/components/VehicleRentalServiceInIndiaSelector";
import type OurTrustedPartner from "@/app/components/ourtrustedpartner/OurTrustedPartner";
import type DownloadApp from "@/app/components/download-app/DownloadApp";
import type { AboutUsContent } from "@/app/components/about-us/types";
import type { TestimonialsPageContent } from "@/app/components/testimonials/types";
import type { PartnerPageContent } from "@/app/components/partner/types";
import type { ContactPageContent } from "@/app/components/contact/types";
import type { FaqsPageCmsContent } from "@/app/components/faqs/ui/FaqsPageLayout";
import type { CareersPageContent } from "@/app/components/careers/types";
import type { JsonLd } from "@/lib/schema";
import { sanitizeCmsRichText } from "@/lib/cms-rich-text";

const CMS_URL = (process.env.CMS_API_URL || "http://localhost:8000").replace(
  /\/$/,
  ""
);
const CMS_MEDIA_URL = (
  process.env.NEXT_PUBLIC_CMS_MEDIA_URL ||
  process.env.NEXT_PUBLIC_CMS_API_URL ||
  process.env.NEXT_PUBLIC_CMS_URL ||
  CMS_URL
).replace(/\/$/, "");
const CMS_API_KEY = process.env.CMS_API_KEY || "";
let cmsUnavailableWarningShown = false;
const CMS_MEDIA_FIELDS =
  /^(?:.*(?:images?|photos?|logos?|avatars?|icons?|thumbnails?)(?:_urls?|urls?)?|gallery|galleries|illustration|qrcode|phonemockup|media|favicon(?:_url|url)?)$/i;

function normalizeCmsMediaUrls<T>(data: T): T {
  const cmsOrigin = new URL(CMS_URL).origin;
  const mediaBase = new URL(CMS_MEDIA_URL);

  function normalize(value: unknown, isMedia: boolean): unknown {
    if (typeof value === "string" && isMedia) {
      if (value.startsWith("/") && !value.startsWith("//")) {
        return new URL(value, CMS_MEDIA_URL).toString();
      }

      if (
        /^[^?#\s]+\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#].*)?$/i.test(value)
      ) {
        return new URL(value, `${CMS_MEDIA_URL}/`).toString();
      }

      try {
        const url = new URL(value);
        const isLocalHost = ["localhost", "127.0.0.1", "::1"].includes(
          url.hostname
        );
        if (url.origin === cmsOrigin || isLocalHost) {
          url.protocol = mediaBase.protocol;
          url.host = mediaBase.host;
          return url.toString();
        }
      } catch {
        return value;
      }

      return value;
    }

    if (Array.isArray(value)) {
      return value.map((item) => normalize(item, isMedia));
    }

    if (value !== null && typeof value === "object") {
      return Object.fromEntries(
        Object.entries(value).map(([key, item]) => [
          key,
          normalize(item, isMedia || CMS_MEDIA_FIELDS.test(key)),
        ])
      );
    }

    return value;
  }

  return normalize(data, false) as T;
}

function warnCmsUnavailable(error: unknown) {
  if (cmsUnavailableWarningShown) return;

  cmsUnavailableWarningShown = true;
  const detail = error instanceof Error ? error.message : "Unknown fetch error";
  console.warn(
    `[cms] ${CMS_URL} unavailable; CMS content cannot be loaded (${detail})`
  );
}

export async function fetchCmsQuoteApi(
  path: string,
  init: RequestInit
): Promise<Response> {
  if (!CMS_API_KEY) {
    throw new Error("CMS_API_KEY is not configured");
  }

  const headers = new Headers(init.headers);
  headers.set("x-api-key", CMS_API_KEY);
  headers.set("Accept", "application/json");
  headers.set("Content-Type", "application/json");

  return fetch(`${CMS_URL}/api/public/quotes${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
}

export async function fetchCmsQuickCallApi(init: RequestInit): Promise<Response> {
  if (!CMS_API_KEY) {
    throw new Error("CMS_API_KEY is not configured");
  }

  const headers = new Headers(init.headers);
  headers.set("x-api-key", CMS_API_KEY);
  headers.set("Accept", "application/json");
  headers.set("Content-Type", "application/json");

  return fetch(`${CMS_URL}/api/public/quick-calls`, {
    ...init,
    headers,
    cache: "no-store",
  });
}

export async function fetchCmsContactInquiryApi(
  init: RequestInit
): Promise<Response> {
  if (!CMS_API_KEY) {
    throw new Error("CMS_API_KEY is not configured");
  }

  const headers = new Headers(init.headers);
  headers.set("x-api-key", CMS_API_KEY);
  headers.set("Accept", "application/json");
  headers.set("Content-Type", "application/json");

  return fetch(`${CMS_URL}/api/public/contact-inquiries`, {
    ...init,
    headers,
    cache: "no-store",
  });
}

async function cmsFetch<T>(
  path: string
): Promise<T | null> {
  if (!CMS_API_KEY) {
    console.warn("[cms] CMS_API_KEY not set; CMS content cannot be loaded");
    return null;
  }

  try {
    const res = await fetch(`${CMS_URL}${path}`, {
      headers: {
        "x-api-key": CMS_API_KEY,
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      if (res.status === 404) return null;
      console.error(`[cms] ${path} → ${res.status} ${res.statusText}`);
      return null;
    }

    return normalizeCmsMediaUrls(
      sanitizeCmsRichText((await res.json()) as T)
    );
  } catch (err) {
    if (err instanceof TypeError) {
      warnCmsUnavailable(err);
      return null;
    }

    console.error(`[cms] fetch failed: ${path}`, err);
    return null;
  }
}

// ============================================================
// CITIES — append to urban-cruise/lib/cms.ts
// ============================================================
export interface CityEntry {
  id: number;
  name: string;
  state: string | null;
  country: string | null;
  code: string | null;
  slug: string;
  image_url?: string | null;
}

export interface CitiesResponse {
  cities: CityEntry[];
}

export interface WebsiteBlogHeroContent {
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  description?: string;
  backgroundImage?: string;
  backgroundImageAlt?: string;
  backgroundImagePublicId?: string;
  vehiclesImage?: string;
  vehiclesImageAlt?: string;
  vehiclesImagePublicId?: string;
  partners?: {
    eyebrow?: string;
    title?: string;
    titleHighlight?: string;
    subtitle?: string;
    description?: string;
    logos?: Array<{
      name: string;
      logo: string;
      logoAlt?: string;
      logoPublicId?: string;
    }>;
  };
  network?: {
    eyebrow?: string;
    title?: string;
    titleHighlight?: string;
    subtitle?: string;
    description?: string;
    cities?: Array<{
      name: string;
      state: string;
      image: string;
      imageAlt?: string;
    }>;
  };
}

export interface WebsiteBlog {
  id: number;
  slug?: string | null;
  title: string;
  authorName: string;
  paragraph: string;
  image: string;
  categories: string[];
  citySlugs: string[];
  createdAt: string;
}

export interface WebsiteBlogsResponse {
  hero: WebsiteBlogHeroContent | null;
  blogs: WebsiteBlog[];
  categories: string[];
}

const EMPTY_WEBSITE_BLOGS: WebsiteBlogsResponse = {
  hero: null,
  blogs: [],
  categories: [],
};

export async function getCities() {
  return cmsFetch<CitiesResponse>("/api/public/cities");
}

export async function getWebsiteBlogs(
  citySlug?: string
): Promise<WebsiteBlogsResponse> {
  if (!CMS_API_KEY) {
    console.warn("[cms] CMS_API_KEY not set; CMS blog content cannot be loaded");
    return EMPTY_WEBSITE_BLOGS;
  }

  const url = new URL(`${CMS_URL}/api/public/blogs`);
  if (citySlug) url.searchParams.set("city", citySlug);

  try {
    const response = await fetch(url, {
      headers: {
        "x-api-key": CMS_API_KEY,
        Accept: "application/json",
      },
    });
    if (!response.ok) {
      throw new Error(`CMS blog request failed with status ${response.status}`);
    }

    return normalizeCmsMediaUrls(
      sanitizeCmsRichText((await response.json()) as WebsiteBlogsResponse)
    );
  } catch (error) {
    if (error instanceof TypeError) {
      warnCmsUnavailable(error);
      return EMPTY_WEBSITE_BLOGS;
    }
    throw error;
  }
}

// ============================================================
// HOME SECTIONS
// ============================================================
export interface HomeSections {
  [key: string]: unknown;
  hero?: ComponentProps<typeof HeroSelector>["content"];
  about?: ComponentProps<typeof AboutSelector>["content"];
  howitworks?: ComponentProps<typeof HowItWorksSelector>["content"];
  vehiclebudget?: ComponentProps<typeof VehicleForEveryBudgetSelector>["content"];
  groupsize?: ComponentProps<typeof VehicleForEveryGroupSizeSelector>["content"];
  occasion?: ComponentProps<typeof VehicleForEveryOccasionSelector>["content"];
  whychoose?: ComponentProps<typeof WhyChooseUrbanCruiseSelector>["content"];
  testimonials?: ComponentProps<typeof TestimonialSelector>["content"];
  faq?:
    | (ComponentProps<typeof FaqsSelector>["content"] &
        ComponentProps<typeof GlobalFaqsSelector>["content"])
    | undefined;
  servicelocations?: ComponentProps<
    typeof VehicleRentalServiceInIndiaSelector
  >["content"];
  partners?: ComponentProps<typeof OurTrustedPartner>["content"];
  downloadapp?: ComponentProps<typeof DownloadApp>["content"];
}

export interface HomeResponse {
  city: {
    slug: string;
    name: string;
    state: string | null;
    code: string | null;
  };
  sections: HomeSections;
  updatedAt: string;
}

export async function getHomeSections(citySlug: string) {
  return cmsFetch<HomeResponse>(
    `/api/public/home?city=${encodeURIComponent(citySlug)}`
  );
}

// ============================================================
// ABOUT US PAGE
// ============================================================
export interface AboutUsResponse {
  city: {
    slug: string;
    name: string;
  };
  content: AboutUsContent;
  updatedAt: string;
}

export async function getAboutContent(citySlug: string) {
  return cmsFetch<AboutUsResponse>(
    `/api/public/about?city=${encodeURIComponent(citySlug)}`
  );
}

// ============================================================
// CAREERS PAGE
// ============================================================
export interface CareersResponse {
  city: {
    slug: string;
    name: string;
  };
  content: CareersPageContent;
  updatedAt: string;
}

export async function getCareersContent(citySlug: string) {
  return cmsFetch<CareersResponse>(
    `/api/public/careers?city=${encodeURIComponent(citySlug)}`
  );
}

// ============================================================
// TESTIMONIALS PAGE
// ============================================================
export interface TestimonialsResponse {
  city: {
    slug: string;
    name: string;
  };
  content: TestimonialsPageContent;
  updatedAt: string;
}

export async function getTestimonialsContent(citySlug: string) {
  return cmsFetch<TestimonialsResponse>(
    `/api/public/testimonials?city=${encodeURIComponent(citySlug)}`
  );
}

// ============================================================
// FAQS PAGE
// ============================================================
export interface FaqsResponse {
  city: {
    slug: string;
    name: string;
  };
  content: FaqsPageCmsContent;
  updatedAt: string;
}

export async function getFaqsContent(citySlug: string) {
  return cmsFetch<FaqsResponse>(
    `/api/public/faqs?city=${encodeURIComponent(citySlug)}`
  );
}

// ============================================================
// PARTNER PAGE
// ============================================================
export interface PartnerResponse {
  city: {
    slug: string;
    name: string;
  };
  content: PartnerPageContent;
  updatedAt: string;
}

export async function getPartnerContent(citySlug: string) {
  return cmsFetch<PartnerResponse>(
    `/api/public/partner?city=${encodeURIComponent(citySlug)}`
  );
}

// ============================================================
// CONTACT PAGE
// ============================================================
export interface ContactResponse {
  city: {
    slug: string;
    name: string;
  };
  content: ContactPageContent;
  updatedAt: string;
}

export async function getContactContent(citySlug: string) {
  return cmsFetch<ContactResponse>(
    `/api/public/contact?city=${encodeURIComponent(citySlug)}`
  );
}

// ============================================================
// VEHICLES
// ============================================================
export interface VehiclesResponse {
  city: { slug: string; name: string };
  vehicles: Array<{ slug: string; [key: string]: unknown; updatedAt: string }>;
}

export async function getVehicles(citySlug: string) {
  return cmsFetch<VehiclesResponse>(
    `/api/public/vehicles?city=${encodeURIComponent(citySlug)}`
  );
}

export interface VehicleDetailResponse {
  city: { slug: string; name: string };
  vehicle: {
    slug: string;
    meta: { title?: string; [key: string]: unknown };
    sections: Record<string, object>;
  };
  updatedAt: string;
}

// Map website location slugs to CMS city slugs.
// CMS has cities: Delhi, Global, Gurugram, Mumbai, Pune — matching the
// website locations exactly, so we pass them through directly.
const LOCATION_TO_CITY: Record<string, string> = {
  global: "global",
  delhi: "delhi",
  gurugram: "gurugram",
  mumbai: "mumbai",
  pune: "pune",
};

function resolveCity(location: string): string {
  return LOCATION_TO_CITY[location] || location;
}

export async function getVehicle(location: string, vehicleSlug: string) {
  const citySlug = resolveCity(location);
  return cmsFetch<VehicleDetailResponse>(
    `/api/public/vehicles?city=${encodeURIComponent(citySlug)}&slug=${encodeURIComponent(vehicleSlug)}`
  );
}

// ============================================================
// SEO
// ============================================================
export interface SeoEntry {
  id: number;
  path: string;
  slug: string | null;
  page_type: string;
  city_name: string | null;
  title: string | null;
  favicon_url: string | null;
  meta_title: string | null;
  meta_description: string | null;
  meta_keywords: string[];
  focus_keyword: string | null;
  canonical_url: string | null;
  robots_meta: string;
  is_indexable: boolean;
  feature_image: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image: string | null;
  og_url: string | null;
  og_type: string;
  twitter_card: string;
  twitter_domain: string | null;
  twitter_url: string | null;
  twitter_image: string | null;
  twitter_title: string | null;
  twitter_description: string | null;
  schemas: JsonLd[];
  updated_at: string;
}

export interface SeoResponse {
  seo: SeoEntry;
}

export async function getSeoByPath(path: string) {
  const encoded = encodeURIComponent(path);
  return cmsFetch<SeoResponse>(`/api/public/seo?path=${encoded}`);
}

export async function getSeoBySlug(slug: string, citySlug?: string) {
  const params = new URLSearchParams({ slug });
  if (citySlug) params.set("city", citySlug);
  return cmsFetch<SeoResponse>(`/api/public/seo?${params.toString()}`);
}

// ============================================================
// SITEMAP
// ============================================================
export interface SitemapEntry {
  page_path: string;
  updated_at: string;
}

export interface SitemapResponse {
  pages: SitemapEntry[];
}

export async function getSitemap() {
  return cmsFetch<SitemapResponse>(`/api/public/seo/sitemap`);
}
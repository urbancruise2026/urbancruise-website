"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  FaMapMarkerAlt,
  FaSuitcase,
  FaCalendarAlt,
  FaTimes,
} from "react-icons/fa";
import { MdVerifiedUser } from "react-icons/md";
import { TbSnowflake } from "react-icons/tb";
import { motion } from "framer-motion";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { getLocationConfig } from "@/app/lib/locationConfig";
import type {
  VehicleGroupSizeContent,
  VehicleForEveryGroupSizeProps,
  VehicleGroupSizeItem,
} from "@/app/components/VehicleForEveryGroupSizeSelector";
import { getVehicleUrl } from "@/app/lib/vehicleUrlMappings";
import AboutParagraphs from "../about/AboutParagraphs";
import QuickCallForm from "../../shared/QuickCallForm";
import VehicleGroupSizeCategorySlider, {
  groupVehiclesByCategory,
} from "./VehicleGroupSizeCategorySlider";
import VehicleGroupSizeCategoryTabs from "./VehicleGroupSizeCategoryTabs";

const GREEN = "#03C35E";
const ORANGE = "#F7941E";

function QuickCallDialog({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Get a Quick Call"
        className="relative w-full max-w-[700px] rounded-[24px] bg-white p-4 pt-8 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick call form"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200"
        >
          <FaTimes />
        </button>
        <QuickCallForm />
      </div>
    </div>,
    document.body
  );
}

function getVehicleDetailsUrl(vehicle: VehicleGroupSizeItem): string {
  if (vehicle.detailsUrl?.trim()) return vehicle.detailsUrl.trim();

  const name = vehicle.name.toLowerCase();
  const vehicleType = name.includes("innova")
    ? "innova-crysta"
    : name.includes("tempo")
      ? "tempo-traveller"
      : name.includes("urbania")
        ? "urbania"
        : "car-suvs";

  return getVehicleUrl("pune", vehicleType);
}

// ============================================================
// FALLBACK DATA
// ============================================================
const FALLBACK_VEHICLES: VehicleGroupSizeItem[] = [
  {
    type: "Sedan",
    name: "Maruti Suzuki Dzire",
    tagline: "Perfect Sedan for City & Outstation",
    price: "1999",
    description:
      "Experience comfortable and reliable travel with Urban Cruise's Maruti Suzuki Dzire. Perfect for city travel, airport transfers, family trips, corporate travel, and outstation journeys with excellent comfort and luggage space.",
    mainImage: "/images/vehicleforeverygroupsize/7.jpeg",
    mainImageAlt: "Maruti Suzuki Dzire sedan available for rent",
    gallery: [
      "/images/vehicleforeverygroupsize/8.jpeg",
      "/images/vehicleforeverygroupsize/9.jpeg",
      "/images/vehicleforeverygroupsize/10.jpeg",
      "/images/vehicleforeverygroupsize/8.jpeg",
      "/images/vehicleforeverygroupsize/9.jpeg",
    ],
    galleryAlts: [
      "Maruti Suzuki Dzire exterior view",
      "Maruti Suzuki Dzire interior seating",
      "Maruti Suzuki Dzire rear view",
      "Maruti Suzuki Dzire side profile",
      "Maruti Suzuki Dzire front view",
    ],
    features: [
      { label: "4 Seats", color: ORANGE },
      { label: "AC", color: "#2F80ED" },
      { label: "GPS", color: "#F26B5B" },
      { label: "Manual", color: GREEN },
      { label: "Luggage", color: "#1E293B" },
    ],
  },
  {
    type: "SUV",
    name: "Toyota Innova Crysta",
    tagline: "Premium SUV for Family & Outstation",
    price: "2999",
    description:
      "Travel in comfort and style with the Toyota Innova Crysta. Perfect for family holidays, corporate travel, airport transfers, weddings, and long-distance journeys with spacious interiors and premium comfort.",
    mainImage: "/images/vehicleforeverygroupsize/7.jpeg",
    mainImageAlt: "Toyota Innova Crysta SUV available for rent",
    gallery: [
      "/images/vehicleforeverygroupsize/8.jpeg",
      "/images/vehicleforeverygroupsize/9.jpeg",
      "/images/vehicleforeverygroupsize/10.jpeg",
      "/images/vehicleforeverygroupsize/8.jpeg",
      "/images/vehicleforeverygroupsize/9.jpeg",
    ],
    galleryAlts: [
      "Toyota Innova Crysta exterior",
      "Toyota Innova Crysta interior",
      "Toyota Innova Crysta rear",
      "Toyota Innova Crysta side view",
      "Toyota Innova Crysta front view",
    ],
    features: [
      { label: "7 Seats", color: ORANGE },
      { label: "AC", color: "#2F80ED" },
      { label: "GPS", color: "#F26B5B" },
      { label: "Automatic", color: GREEN },
      { label: "Luggage", color: "#1E293B" },
    ],
  },
  {
    type: "Tempo Traveller",
    name: "12 Seater Tempo Traveller",
    tagline: "Spacious Group Travel with Premium Comfort",
    price: "4999",
    description:
      "Experience premium group travel with Urban Cruise's 12 Seater Tempo Traveller. Ideal for families, friends, corporate teams, pilgrimage tours, weddings, and outstation trips with spacious seating and ample luggage capacity.",
    mainImage: "/images/vehicleforeverygroupsize/7.jpeg",
    mainImageAlt: "12 Seater Tempo Traveller for group travel",
    gallery: [
      "/images/vehicleforeverygroupsize/8.jpeg",
      "/images/vehicleforeverygroupsize/9.jpeg",
      "/images/vehicleforeverygroupsize/10.jpeg",
      "/images/vehicleforeverygroupsize/8.jpeg",
      "/images/vehicleforeverygroupsize/9.jpeg",
    ],
    galleryAlts: [
      "12 Seater Tempo Traveller exterior",
      "12 Seater Tempo Traveller interior seating",
      "12 Seater Tempo Traveller rear view",
      "12 Seater Tempo Traveller side profile",
      "12 Seater Tempo Traveller front view",
    ],
    features: [
      { label: "12 Seats", color: ORANGE },
      { label: "AC", color: "#2F80ED" },
      { label: "GPS", color: "#F26B5B" },
      { label: "Manual", color: GREEN },
      { label: "Luggage", color: "#1E293B" },
    ],
  },
  {
    type: "Luxury",
    name: "Luxury Urbania",
    tagline: "Luxury Group Travel with VIP Comfort",
    price: "6999",
    description:
      "Travel in luxury with Urban Cruise's premium Urbania. Designed for VIP guests, corporate teams, family tours, weddings, and long-distance journeys with luxurious interiors, comfortable seats, AC, luggage space, and premium amenities.",
    mainImage: "/images/vehicleforeverygroupsize/7.jpeg",
    mainImageAlt: "Luxury Force Urbania for VIP group travel",
    gallery: [
      "/images/vehicleforeverygroupsize/8.jpeg",
      "/images/vehicleforeverygroupsize/9.jpeg",
      "/images/vehicleforeverygroupsize/10.jpeg",
      "/images/vehicleforeverygroupsize/8.jpeg",
      "/images/vehicleforeverygroupsize/9.jpeg",
    ],
    galleryAlts: [
      "Force Urbania exterior",
      "Force Urbania interior seating",
      "Force Urbania rear view",
      "Force Urbania side profile",
      "Force Urbania front view",
    ],
    features: [
      { label: "16 Seats", color: ORANGE },
      { label: "AC", color: "#2F80ED" },
      { label: "GPS", color: "#F26B5B" },
      { label: "Automatic", color: GREEN },
      { label: "Luggage", color: "#1E293B" },
    ],
  },
];

// ============================================================
// NORMALIZE CMS VEHICLE
// ============================================================
interface CmsVehicleInput {
  type?: string;
  name?: string;
  detailsUrl?: string;
  tagline?: string;
  price?: string | number;
  description?: string;
  mainImage?: string;
  mainImageAlt?: string;
  gallery?: Array<string | CmsVehicleGalleryImage | null>;
  images?: Array<string | CmsVehicleGalleryImage | null>;
  features?: Array<CmsVehicleFeature | null>;
  seats?: string;
}

interface CmsVehicleGalleryImage {
  url?: string;
  publicId?: string;
  alt?: string;
}

interface CmsVehicleFeature {
  label?: string;
  name?: string;
  color?: string;
}

function normalizeVehicle(raw: CmsVehicleInput, index: number): VehicleGroupSizeItem {
  const fallback = FALLBACK_VEHICLES[index % FALLBACK_VEHICLES.length];

  const gallery =
    Array.isArray(raw?.gallery) && raw.gallery.length > 0
      ? raw.gallery
      : Array.isArray(raw?.images) && raw.images.length > 0
        ? raw.images
        : fallback.gallery;

  let features: Array<{ label: string; color?: string }> = [];
  if (Array.isArray(raw?.features) && raw.features.length > 0) {
    features = raw.features
      .filter(
        (f): f is CmsVehicleFeature => Boolean(f && (f.label || f.name))
      )
      .map((f) => ({
        label: String(f.label || f.name || "").trim(),
        color: f.color || "#03C35E",
      }))
      .filter((f) => f.label.length > 0);
  }

  if (features.length === 0) {
    features = fallback.features.map((f) => ({ ...f }));
    if (raw?.seats && raw.seats.trim()) {
      features[0] = { ...features[0], label: raw.seats.trim() };
    }
  }

  const mainImage =
    raw?.mainImage ||
    (Array.isArray(gallery) && typeof gallery[0] !== "string"
      ? gallery[0]?.url
      : null) ||
    (typeof gallery?.[0] === "string" ? gallery[0] : null) ||
    fallback.mainImage;

  const mainImageAlt =
    raw?.mainImageAlt?.trim() ||
    fallback.mainImageAlt ||
    raw?.name?.trim() ||
    fallback.name;

  const normalizedGallery = Array.isArray(gallery)
    ? gallery
        .map((g) =>
          typeof g === "string"
            ? { url: g, publicId: "", alt: "" }
            : { url: g?.url || "", publicId: g?.publicId || "", alt: g?.alt || "" }
        )
        .filter((g) => g.url)
    : [];

  return {
    type: raw?.type ?? fallback.type,
    name: raw?.name?.trim() || fallback.name,
    detailsUrl:
      typeof raw?.detailsUrl === "string"
        ? raw.detailsUrl.trim() || undefined
        : undefined,
    tagline: raw?.tagline?.trim() || fallback.tagline,
    price: raw?.price != null ? String(raw.price) : fallback.price,
    description: raw?.description?.trim() || fallback.description,
    mainImage,
    mainImageAlt,
    gallery:
      normalizedGallery.length > 0
        ? normalizedGallery.map((g) => g.url)
        : fallback.gallery,
    galleryAlts:
      normalizedGallery.length > 0
        ? normalizedGallery.map(
            (g, i) =>
              g.alt || `${raw?.name || fallback.name} - image ${i + 1}`
          )
        : fallback.galleryAlts || [],
    features,
  };
}

// ============================================================
// CURVED LOGO SHAPE
// ============================================================
function CurvedShapeLogo({
  width = 140,
  height = 60,
  color = "#ffffff",
  logoSrc = "/images/logo.webp",
  logoWidth = 80,
  logoHeight = 42,
  className = "",
}: {
  width?: number;
  height?: number;
  color?: string;
  logoSrc?: string;
  logoWidth?: number;
  logoHeight?: number;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full"
        style={{ filter: "drop-shadow(-2px 4px 12px rgba(0,0,0,0.15))" }}
      >
        <path
          d={`M ${width} 0 L ${width} ${height} L ${width * 0.22} ${height} C ${width * 0.05} ${height * 0.75}, ${width * 0.18} ${height * 0.35}, 0 0 Z`}
          fill={color}
        />
      </svg>
      {logoSrc && (
        <div className="absolute inset-0 z-10 flex items-center justify-end pr-3 sm:pr-2.5">
          <Image
            src={logoSrc}
            alt="Urban Cruise"
            width={logoWidth}
            height={logoHeight}
            className="h-auto w-[65px] object-contain sm:w-[75px]"
            priority
          />
        </div>
      )}
    </div>
  );
}

// ============================================================
// GALLERY
// ============================================================
function CurvedGallery({
  images,
  alts,
  vehicleName,
}: {
  images: string[];
  alts?: string[];
  vehicleName?: string;
}) {
  const safeImages =
    Array.isArray(images) && images.length > 0
      ? images
      : ["/images/vehicleforeverygroupsize/7.jpeg"];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (safeImages.length <= 1) return;
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % safeImages.length);
    }, 3000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [safeImages.length]);

  const total = safeImages.length;
  const positions = [
    (currentIndex - 1 + total) % total,
    currentIndex,
    (currentIndex + 1) % total,
  ];
  const displayImages = positions.map((p) => safeImages[p]);
  const displayAlts = positions.map(
    (p, i) =>
      alts?.[p] ||
      `${vehicleName || "Vehicle"} - ${["previous", "main", "next"][i]} image`
  );

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const tile =
    "absolute top-0 h-[75px] w-[34%] overflow-hidden rounded-2xl border-[3px] border-white md:h-[85px] xl:h-[95px]";
  const layout = [
    { pos: "left-0 z-10", clip: "polygon(0% 0%, 100% 0%, 100% 90%, 0% 100%)" },
    { pos: "left-1/2 z-20 -translate-x-1/2", clip: "polygon(0% 0%, 100% 0%, 100% 90%, 0% 90%)" },
    { pos: "right-0 z-10", clip: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 90%)" },
  ];
  const arrow = `absolute top-10 z-30 -translate-y-1/2 rounded-full bg-[#F7941E] p-1 text-white transition-all duration-300 hover:bg-[#E8840A] hover:scale-110 hover:shadow-lg sm:p-1.5 md:p-1 ${
    isHovered ? "opacity-100" : "opacity-0"
  }`;

  return (
    <div
      className="relative w-full px-3 sm:px-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-[75px] w-full md:h-[85px] xl:h-[95px]">
        {layout.map((item, i) => (
          <div
            key={item.pos}
            className={`${tile} ${item.pos}`}
            onClick={i === 1 ? nextSlide : undefined}
            style={{ clipPath: item.clip }}
          >
            <Image
              src={displayImages[i]}
              alt={displayAlts[i]}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              className={`${arrow} left-[-8px] sm:left-[-4px] md:left-0`}
              aria-label="Previous image"
            >
              <IoIosArrowBack className="h-3 w-3 sm:h-4 sm:w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className={`${arrow} right-[-8px] sm:right-[-4px] md:right-0`}
              aria-label="Next image"
            >
              <IoIosArrowForward className="h-3 w-3 sm:h-4 sm:w-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ============================================================
// CUSTOM ICONS (screenshot jaise)
// ============================================================
function SeatIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 3.5 16.4 5" strokeWidth="4.2" />
      <path d="M15 9.5 12.5 15.5H5" strokeWidth="4" />
      <path d="M4.5 20.5h11" strokeWidth="2.6" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M5 4v16M12 4v16M19 4v16M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" />
      {[5, 12, 19].map((x) => (
        <g key={x}>
          <circle cx={x} cy="4" r="2.4" />
          <circle cx={x} cy="20" r="2.4" />
        </g>
      ))}
    </svg>
  );
}

// ============================================================
// FEATURE ICON MAPPER
// ============================================================
function getFeatureIcon(label: string) {
  const l = (label || "").toLowerCase();
  if (l.includes("well")) return <MdVerifiedUser />;
  if (l.includes("seat") || l.includes("passenger"))
    return <SeatIcon />;
  if (l.includes("gps") || l.includes("location") || l.includes("map"))
    return <FaMapMarkerAlt />;
  if (l.includes("luggage") || l.includes("bag")) return <FaSuitcase />;
  if (l.includes("manual") || l.includes("auto")) return <GearIcon />;
  if (l === "ac" || l.includes("air") || l.includes("cool"))
    return <TbSnowflake strokeWidth={1.9} />;
  return <FaSuitcase />;
}

// ============================================================
// VEHICLE CARD
// Sizes "cqw" (card width ka %) mein hain, isliye har width par
// screenshot jaisa proportion rehta hai. 430px se chhote card par
// dono columns upar-neeche ho jate hain.
// ============================================================
const CARD_CITY = "Pune";
// Car photo ke chaaron taraf white space ko kaatne ke liye zoom.
// Photo pehle se tight cropped ho to 1 rakhein.
const MAIN_IMAGE_ZOOM = 1.3;

function VehicleCard({
  vehicle,
  index,
}: {
  vehicle: VehicleGroupSizeItem;
  index: number;
}) {
  const [isQuickCallOpen, setIsQuickCallOpen] = useState(false);
  const features = Array.isArray(vehicle.features) ? vehicle.features : [];
  const gallery = Array.isArray(vehicle.gallery) ? vehicle.gallery : [];
  const amenities = [...features.slice(0, 5), { label: "Well-Maintained" }];
  const callPhone = getLocationConfig("pune").phone.replace(/\s/g, "");

  const bookClass =
    "h-[max(36px,6cqw)] items-center justify-center gap-[1cqw] whitespace-nowrap rounded-full bg-[#FF8A0D] text-[length:max(10px,1.95cqw)] font-extrabold text-white shadow-[0_4px_12px_rgba(247,148,30,0.35)] transition-colors hover:bg-[#E8840A]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-[#E8E8E8] bg-white shadow-[0_8px_35px_rgba(0,0,0,0.08)] transition-shadow duration-300 [container-type:inline-size] hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
    >
      <div className="absolute right-0 top-0 z-30 h-[45px] w-[120px] sm:h-[50px]">
        <CurvedShapeLogo width={120} height={50} className="h-full w-full" />
      </div>

      {/* Main image */}
      <div className="relative mt-[0.5cqw] aspect-[2/1] w-full overflow-hidden">
        <Image
          src={vehicle.mainImage || "/images/vehicleforeverygroupsize/7.jpeg"}
          alt={vehicle.mainImageAlt || vehicle.name}
          fill
          className="object-contain"
          style={{ transform: `scale(${MAIN_IMAGE_ZOOM})` }}
          sizes="(max-width: 639px) 100vw, 50vw"
          priority={index < 2}
        />
      </div>

      {gallery.length > 0 && (
        <div className="relative z-20 pt-3">
          <CurvedGallery
            images={gallery}
            alts={vehicle.galleryAlts}
            vehicleName={vehicle.name}
          />
        </div>
      )}

      {/* Title + tagline */}
      <div className="px-3 pt-4 text-center sm:px-4">
          <h3 className="text-[17px] font-extrabold leading-tight tracking-[-0.03em] text-[#142236] sm:text-[19px] xl:text-[24px]">
            {/on rent|rental/i.test(vehicle.name)
              ? vehicle.name
              : `${vehicle.name} on Rent in ${CARD_CITY}`}
          </h3>
          <div className="mt-1.5 flex items-center justify-center gap-3">
            <span className="h-[1.5px] w-[7cqw] shrink-0 bg-[#4C9A5F]" />
            <p className="min-w-0 text-[10px] font-medium text-[#263449] sm:text-xs xl:text-sm">
              {vehicle.tagline}
            </p>
            <span className="h-[1.5px] w-[7cqw] shrink-0 bg-[#4C9A5F]" />
          </div>
      </div>

      {/* Price + description (left), amenities + buttons (right) */}
      <div className="grid flex-1 grid-cols-[60%_minmax(0,1fr)] px-[1.8cqw] pb-[2.5cqw] pt-[3cqw] [@container(max-width:429px)]:grid-cols-1 [@container(max-width:429px)]:gap-3">
        <div className="flex min-w-0 flex-col">
          {/* Price badge */}
          <div className="flex items-center self-start pl-[0.8cqw]">
            <span className="relative isolate flex h-[max(24px,5.3cqw)] items-center pl-[1.2cqw] pr-[3.6cqw] text-[length:max(10px,2.4cqw)] font-bold text-white">
              <span className="absolute inset-0 -z-10 -skew-x-[18deg] rounded-[1.4cqw] bg-[#0B6B1D]" />
              Starting from
            </span>
            <span className="relative isolate z-10 -ml-[1.6cqw] flex h-[max(32px,6.9cqw)] items-center pl-[2.6cqw] pr-[2.2cqw] text-[#111111] [text-shadow:0_2px_2px_rgba(0,0,0,0.3)]">
              <span className="absolute inset-0 -z-10 -skew-x-[18deg] rounded-[1.2cqw] bg-[#FF8A0D]" />
              <span className="flex items-baseline">
                <span className="text-[length:max(19px,4.5cqw)] font-extrabold leading-none">
                  ₹{vehicle.price}
                </span>
                <span className="text-[length:max(12px,2.9cqw)] font-bold">/km</span>
              </span>
            </span>
          </div>

          <div className="mt-2.5 flex-1 border-r-2 border-[#078B3A]/25 pr-2 text-justify text-[10px] font-medium leading-[1.6] text-[#344054] sm:text-[11px] xl:text-[13px] [@container(max-width:429px)]:border-r-0 [@container(max-width:429px)]:pr-0">
            <AboutParagraphs paragraphs={[vehicle.description]} wordLimit={40} />
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between gap-[3cqw] pl-[1.8cqw] pt-[4.5cqw] [@container(max-width:429px)]:pl-0">
          <div className="relative pt-[3cqw]">
            <div className="absolute left-1/2 top-0 isolate z-10 flex h-[max(24px,4.6cqw)] -translate-x-1/2 items-center justify-center whitespace-nowrap px-[3.6cqw] text-[length:max(11px,2.5cqw)] font-extrabold text-white">
              <span className="absolute inset-0 -z-10 -skew-x-[18deg] rounded-[1.4cqw] bg-[#0B6B1D]" />
              <span className="">Amenities</span>
            </div>
            <ul className="grid grid-cols-3 gap-x-[0.8cqw] gap-y-[1.2cqw] rounded-[2.4cqw] border border-[#D5F0D8] bg-[#E8F8E9] px-[0.9cqw] pb-[1.2cqw] pt-[2.8cqw] shadow-[0_2px_6px_rgba(0,0,0,0.06)]">
              {amenities.map((feature, i) => (
                <li
                  key={`${feature.label}-${i}`}
                  className="flex min-h-[9.4cqw] min-w-0 flex-col items-center justify-center gap-[0.8cqw] rounded-[2cqw] bg-white py-[0.8cqw] text-center shadow-[0_2px_5px_rgba(0,0,0,0.12)]"
                >
                  <span className="flex text-[length:max(16px,3.8cqw)] text-[#0B6B1D]">
                    {getFeatureIcon(feature.label)}
                  </span>
                  <span className="text-[length:max(8px,1.5cqw)] font-bold leading-tight text-[#222222]">
                    {feature.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-[1cqw]">
            <Link
              href={getVehicleDetailsUrl(vehicle)}
              className="flex h-[max(36px,6cqw)] items-center justify-center gap-[0.5cqw] whitespace-nowrap rounded-full border-2 border-[#08701F] bg-white text-[length:max(10px,1.9cqw)] font-extrabold text-[#08701F] transition-colors hover:bg-[#F3F4F6]"
            >
              <span className="">View Details</span>
              <IoIosArrowForward />
            </Link>
            <button
              type="button"
              onClick={() => setIsQuickCallOpen(true)}
              className={`hidden lg:flex ${bookClass}`}
            >
              <FaCalendarAlt />
              <span className="">Book Now</span>
            </button>
            <a href={`tel:${callPhone}`} className={`flex lg:hidden ${bookClass}`}>
              <FaCalendarAlt />
              <span className="">Book Now</span>
            </a>
          </div>
        </div>
      </div>

      {isQuickCallOpen && (
        <QuickCallDialog onClose={() => setIsQuickCallOpen(false)} />
      )}
    </motion.div>
  );
}

// ============================================================
// MAIN
// ============================================================
export default function PuneVehicleForEveryGroupSize({
  content,
  showCategoryTabs,
}: VehicleForEveryGroupSizeProps) {
  const cms: VehicleGroupSizeContent = content || {};

  const eyebrow = cms.eyebrow?.trim() || "Perfect For Every Group";
  const title = cms.title?.trim() || "VEHICLES FOR";
  const titleHighlight = cms.titleHighlight?.trim() || " ";
  const subtitle =
    cms.subtitle?.trim() || "The Right Vehicle For Every Group Size";
  const description =
    cms.description?.trim() ||
    "Whether you're traveling solo, with family, or in a large group, Urban Cruise has the perfect vehicle to accommodate your party size with comfort and style.";

  const vehicles: VehicleGroupSizeItem[] =
    Array.isArray(cms.vehicles) && cms.vehicles.length > 0
      ? cms.vehicles.map((v, i) => normalizeVehicle(v, i))
      : FALLBACK_VEHICLES;
  const vehicleCategories = groupVehiclesByCategory(vehicles);
  const renderCategory = (category: (typeof vehicleCategories)[number]) => (
    <VehicleGroupSizeCategorySlider
      key={category.label}
      label={category.label}
    >
      {category.vehicles.map((vehicle, index) => (
        <div
          key={`${vehicle.name}-${index}`}
          className="flex w-full shrink-0 snap-start self-stretch bg-white sm:w-[calc(50%_-_0.75rem)] xl:w-[calc(50%_-_1.125rem)]"
        >
          <div className="flex min-h-full w-full bg-white">
            <VehicleCard vehicle={vehicle} index={index} />
          </div>
        </div>
      ))}
    </VehicleGroupSizeCategorySlider>
  );

  return (
    <section className="relative w-full overflow-hidden bg-white px-0 py-8 sm:py-12 md:py-14 lg:py-16">
      <div className="pointer-events-none absolute left-[8%] top-[20%] h-[250px] w-[250px] rounded-full bg-[#03C35E]/5 blur-3xl sm:h-[400px] sm:w-[400px] lg:h-[550px] lg:w-[550px]" />
      <div className="pointer-events-none absolute bottom-[10%] right-[5%] h-[250px] w-[250px] rounded-full bg-[#03C35E]/5 blur-3xl sm:h-[350px] sm:w-[350px] lg:h-[500px] lg:w-[500px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-9 grid w-full items-center gap-7 min-[375px]:mb-10 min-[375px]:gap-8 min-[430px]:mb-10 min-[430px]:gap-8 sm:mb-12 sm:gap-9 md:mb-14 md:gap-10 lg:mb-16 lg:grid-cols-[1fr_1fr] lg:gap-6 xl:mb-[72px] xl:gap-8 2xl:mb-20 2xl:gap-10"
        >
          <div className="w-full max-w-[720px] text-left">
            <div className="mb-3 flex w-full items-center justify-start gap-2 min-[430px]:mb-3.5 min-[430px]:gap-2.5 sm:mb-4 md:gap-3 lg:gap-3.5 xl:gap-4">
              <span className="block h-px w-5 shrink-0 bg-gray-400/60 sm:w-7 md:w-9 lg:w-11 xl:w-12 2xl:w-14" />
              <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.15em] text-[#03C35E] xs:text-[10px] sm:text-[10px] sm:tracking-[0.2em] md:text-[11px] lg:text-[12px] lg:tracking-[0.25em] xl:text-[13px]">
                {eyebrow}
              </span>
              <span className="block h-px w-5 shrink-0 bg-gray-400/60 sm:w-7 md:w-9 lg:w-11 xl:w-12 2xl:w-14" />
            </div>

            <h2 className="text-[21px] font-extrabold leading-[1] tracking-[-0.04em] text-[#142236] sm:text-[27px] md:text-[29px]">
              {title} <span className="text-[#188A31]">{titleHighlight}</span>
            </h2>

            <p className="mt-2 font-serif text-[21px] italic leading-tight text-[#03C35E] xs:text-[23px] sm:text-[27px] md:text-[29px]">
              {subtitle}
            </p>

            <div className="mt-4 max-w-[620px] space-y-3 text-[10px] leading-[1.7] text-[#303944] min-[375px]:text-[10.5px] min-[430px]:text-[11px] sm:mt-5 sm:text-[11px] md:text-xs lg:text-sm xl:text-base">
              <AboutParagraphs paragraphs={[description]} wordLimit={40} />
            </div>
          </div>

          <div className="relative hidden w-full items-center justify-center lg:flex lg:justify-end" />
        </motion.div>

        <div className="space-y-7 sm:space-y-8 lg:space-y-10">
          {showCategoryTabs ? (
            <VehicleGroupSizeCategoryTabs
              categories={vehicleCategories}
              renderCategory={renderCategory}
            />
          ) : (
            vehicleCategories.map(renderCategory)
          )}
        </div>
      </div>
    </section>
  );
}
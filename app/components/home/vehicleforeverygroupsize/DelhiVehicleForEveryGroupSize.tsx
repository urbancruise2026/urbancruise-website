
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  FaSnowflake,
  FaMapMarkerAlt,
  FaSuitcase,
  FaCalendarAlt,
  FaUser,
  FaTimes,
} from "react-icons/fa";
import { MdSettings, MdLuggage } from "react-icons/md";
import { motion } from "framer-motion";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useLocation } from "@/app/context/LocationContext";
import { getLocationConfig, locationConfigs } from "@/app/lib/locationConfig";
import { usePathname } from "next/navigation";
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
const MotionLink = motion.create(Link);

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

  return getVehicleUrl("delhi", vehicleType);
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

  const getDisplayImages = () => {
    const total = safeImages.length;
    return [
      safeImages[(currentIndex - 1 + total) % total],
      safeImages[currentIndex],
      safeImages[(currentIndex + 1) % total],
    ];
  };

  const getDisplayAlts = () => {
    if (!alts || alts.length === 0) {
      return [
        `${vehicleName || "Vehicle"} - previous image`,
        `${vehicleName || "Vehicle"} - main image`,
        `${vehicleName || "Vehicle"} - next image`,
      ];
    }
    const total = alts.length;
    return [
      alts[(currentIndex - 1 + total) % total] || `${vehicleName} - previous`,
      alts[currentIndex] || `${vehicleName} - main`,
      alts[(currentIndex + 1) % total] || `${vehicleName} - next`,
    ];
  };

  const displayImages = getDisplayImages();
  const displayAlts = getDisplayAlts();

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % safeImages.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  };

  return (
    <div
      className="relative w-full px-3 pt-5 pb-0 sm:px-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative flex h-[65px] w-full items-end justify-center sm:h-[72px] md:h-[82px] xl:h-[105px]">
        <div
          className="absolute left-0 top-[-8%] z-10 h-[75px] w-[34%] overflow-hidden rounded-2xl border-[3px] border-white sm:h-[75px] sm:w-[31%] md:h-[85px] md:w-[32%] xl:h-[95px] xl:w-[34%]"
          style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 90%, 0% 100%)" }}
        >
          <Image
            src={displayImages[0]}
            alt={displayAlts[0]}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div
          className="absolute left-1/2 top-[-8%] z-20 h-[75px] w-[34%] -translate-x-1/2 overflow-hidden rounded-2xl border-[3px] border-white sm:h-[75px] sm:w-[31%] md:h-[85px] md:w-[32%] xl:h-[95px] xl:w-[34%]"
          onClick={nextSlide}
          style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 90%, 0% 90%)" }}
        >
          <Image
            src={displayImages[1]}
            alt={displayAlts[1]}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div
          className="absolute right-0 top-[-8%] z-10 h-[75px] w-[34%] overflow-hidden rounded-2xl border-[3px] border-white sm:h-[75px] sm:w-[31%] md:h-[85px] md:w-[32%] xl:h-[95px] xl:w-[34%]"
          style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 90%)" }}
        >
          <Image
            src={displayImages[2]}
            alt={displayAlts[2]}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {safeImages.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className={`absolute left-[-8px] top-10 z-30 -translate-y-1/2 rounded-full bg-[#F7941E] p-1 text-white transition-all duration-300 hover:bg-[#E8840A] hover:scale-110 hover:shadow-lg sm:left-[-4px] sm:p-1.5 md:left-0 md:p-1 ${
                isHovered ? "opacity-100" : "opacity-0"
              }`}
              aria-label="Previous image"
            >
              <IoIosArrowBack className="h-3 w-3 sm:h-4 sm:w-4" />
            </button>

            <button
              onClick={nextSlide}
              className={`absolute right-[-8px] top-10 z-30 -translate-y-1/2 rounded-full bg-[#F7941E] p-1 text-white transition-all duration-300 hover:bg-[#E8840A] hover:scale-110 hover:shadow-lg sm:right-[-4px] sm:p-1.5 md:right-0 md:p-1 ${
                isHovered ? "opacity-100" : "opacity-0"
              }`}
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
// FEATURE ICON MAPPER
// ============================================================
function getFeatureIcon(label: string) {
  const l = (label || "").toLowerCase();
  if (l.includes("seat") || l.includes("passenger")) return <FaUser />;
  if (l.includes("ac") || l.includes("air") || l.includes("cool"))
    return <FaSnowflake />;
  if (l.includes("gps") || l.includes("location") || l.includes("map"))
    return <FaMapMarkerAlt />;
  if (l.includes("luggage") || l.includes("bag")) return <MdLuggage />;
  if (l.includes("manual") || l.includes("auto")) return <MdSettings />;
  return <FaSuitcase />;
}

// ============================================================
// VEHICLE CARD
// ============================================================
function VehicleCard({
  vehicle,
  index,
}: {
  vehicle: VehicleGroupSizeItem;
  index: number;
}) {
  const [isQuickCallOpen, setIsQuickCallOpen] = useState(false);
  const { selectedLocation } = useLocation();
  const pathname = usePathname();
  const features = Array.isArray(vehicle.features) ? vehicle.features : [];
  const gallery = Array.isArray(vehicle.gallery) ? vehicle.gallery : [];
  const pathLocation = pathname?.split("/").filter(Boolean)[0];
  const location =
    pathLocation && locationConfigs[pathLocation]
      ? pathLocation
      : selectedLocation || "delhi";
  const callPhone = getLocationConfig(location).phone.replace(/\s/g, "");

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{
        boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[22px] p-1.5 border border-[#E8E8E8] bg-white shadow-[0_8px_35px_rgba(0,0,0,0.08)] transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
    >
      <div className="relative w-full aspect-[16/10] overflow-hidden rounded-t-3xl bg-white">
        <motion.div
          className="relative h-full w-full"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        >
          <Image
            src={vehicle.mainImage || "/images/vehicleforeverygroupsize/7.jpeg"}
            alt={vehicle.mainImageAlt || vehicle.name}
            fill
            className="object-cover"
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1535px) 50vw, 33vw"
            priority={index < 2}
          />
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 z-20 h-[12%] bg-gradient-to-t from-white via-white/70 to-transparent" />

        <motion.div
          className="absolute right-0 top-0 z-30 h-[45px] sm:h-[50px] w-[120px]"
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <CurvedShapeLogo
            width={120}
            height={50}
            color="#ffffff"
            logoSrc="/images/logo.webp"
            logoWidth={80}
            logoHeight={42}
            className="h-full w-full"
          />
        </motion.div>
      </div>

      {gallery.length > 0 && (
        <div className="relative z-20 -mt-5 px-0 pb-3">
          <CurvedGallery
            images={gallery}
            alts={vehicle.galleryAlts}
            vehicleName={vehicle.name}
          />
        </div>
      )}

      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 px-2.5 pt-4 sm:px-2.5 sm:pt-3 md:px-2.5 md:pt-3 lg:-mt-6 xl:px-2.5 xl:pt-4 2xl:px-2.5 2xl:pt-4">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-[20px] font-extrabold leading-tight tracking-[-0.04em] text-[#142236] min-[375px]:text-[21px] sm:text-[18px] lg:text-[22px]">
            {vehicle.name}
          </h3>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="h-px w-4 shrink-0 bg-gray-400" />
            <p className="truncate text-[10px] font-medium text-[#263449] sm:text-[11px] md:text-xs">
              {vehicle.tagline}
            </p>
            <span className="h-px w-4 shrink-0 bg-gray-400" />
          </div>
        </div>

        <div className="shrink-0 text-right">
          <div className="text-[10px] font-medium text-[#1D2939] sm:text-[11px] md:text-xs">
            Starting from
          </div>
          <div className="mt-2.5 flex items-baseline justify-end gap-1">
            <span className="text-[24px] font-black leading-none text-[#078B5A] sm:text-[24px] lg:text-[28px] xl:text-[32px]">
              ₹{vehicle.price}
            </span>
            <span className="text-[10px] font-bold text-[#1D2939] sm:text-xs">
              /km
            </span>
          </div>
        </div>
      </div>

      {features.length > 0 && (
        <div className="mx-4 mt-3 grid grid-cols-5 overflow-hidden rounded-[17px] border border-[#E8E8E8] bg-white shadow-[0_5px_20px_rgba(0,0,0,0.06)] sm:mx-5 sm:mt-4">
          {features.map((feature, featureIndex) => {
            const color = feature.color || GREEN;
            return (
              <motion.div
                key={`${feature.label}-${featureIndex}`}
                whileHover={{
                  y: -4,
                  backgroundColor: `${color}15`,
                  transition: { duration: 0.2 },
                }}
                className={`flex min-w-0 flex-col items-center justify-center gap-1 px-1 py-2.5 sm:gap-0.5 sm:py-1.5 ${
                  featureIndex !== features.length - 1
                    ? "border-r border-[#E5E5E5]"
                    : ""
                }`}
              >
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 sm:h-5 sm:w-5"
                  style={{ backgroundColor: `${color}18`, color }}
                >
                  <span className="text-[14px] sm:text-[12px]">
                    {getFeatureIcon(feature.label)}
                  </span>
                </div>
                <span className="min-w-0 max-w-full truncate whitespace-nowrap text-center text-[7px] font-semibold text-[#111827] min-[375px]:text-[8px] sm:text-[9px] md:text-[9px]">
                  {feature.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      )}

      {vehicle.description && (
        <div className="px-4 pt-3 sm:px-5 sm:pt-3 xl:pt-4">
          <div className="text-justify text-[10px] font-medium leading-[1.6] text-[#344054] min-[375px]:text-[10.5px] sm:text-[11px] md:text-xs lg:text-[13px]">
            <AboutParagraphs paragraphs={[vehicle.description]} wordLimit={40} />
          </div>
        </div>
      )}

      <div className="mt-auto grid grid-cols-2 gap-3 px-4 pb-2 pt-4 sm:gap-4 sm:px-5 sm:pb-2 sm:pt-3 xl:pt-5">
        <MotionLink
          whileHover={{
            scale: 1.03,
            backgroundColor: "#F3F4F6",
            borderColor: "#9CA3AF",
            boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
          }}
          whileTap={{ scale: 0.97 }}
          href={getVehicleDetailsUrl(vehicle)}
          className="flex min-h-[36px] items-center justify-center gap-2 rounded-[13px] border border-[#078B5A] bg-white px-3 text-[11px] font-bold text-[#078B5A] shadow-[0_4px_14px_rgba(0,0,0,0.04)] transition-all duration-200 sm:min-h-[40px] sm:text-xs"
        >
          <span>View Details</span>
          <span className="text-[16px] leading-none transition-transform duration-300 group-hover:translate-x-1 sm:text-[18px]">
            <IoIosArrowForward />
          </span>
        </MotionLink>

        <motion.button
          whileHover={{
            scale: 1.03,
            backgroundColor: "#E8840A",
            boxShadow: "0 10px 30px rgba(247,148,30,0.4)",
          }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => setIsQuickCallOpen(true)}
          className="hidden min-h-[36px] items-center justify-center gap-2 rounded-[13px] bg-[#F7941E] px-3 text-[11px] font-bold text-white shadow-[0_7px_20px_rgba(247,148,30,0.28)] transition-all duration-200 sm:min-h-[40px] sm:text-xs lg:flex"
        >
          <FaCalendarAlt className="text-[13px] transition-transform duration-300 group-hover:rotate-12 sm:text-[15px]" />
          <span>Book Now</span>
        </motion.button>

        <motion.a
          whileHover={{
            scale: 1.03,
            backgroundColor: "#E8840A",
            boxShadow: "0 10px 30px rgba(247,148,30,0.4)",
          }}
          whileTap={{ scale: 0.97 }}
          href={`tel:${callPhone}`}
          className="flex min-h-[36px] items-center justify-center gap-2 rounded-[13px] bg-[#F7941E] px-3 text-[11px] font-bold text-white shadow-[0_7px_20px_rgba(247,148,30,0.28)] transition-all duration-200 sm:min-h-[40px] sm:text-xs lg:hidden"
        >
          <FaCalendarAlt className="text-[13px] transition-transform duration-300 group-hover:rotate-12 sm:text-[15px]" />
          <span>Book Now</span>
        </motion.a>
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
export default function DelhiVehicleForEveryGroupSize({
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
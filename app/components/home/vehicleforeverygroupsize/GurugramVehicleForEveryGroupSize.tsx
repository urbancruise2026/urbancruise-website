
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
  FaTimes,
} from "react-icons/fa";
import { MdAirlineSeatReclineNormal, MdVerifiedUser } from "react-icons/md";
import { TbManualGearbox } from "react-icons/tb";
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

  return getVehicleUrl("gurugram", vehicleType);
}

// ============================================================
// FALLBACK DATA
// ============================================================
const IMG = "/images/vehicleforeverygroupsize";

function makeFallback(
  type: string,
  name: string,
  tagline: string,
  price: string,
  seats: string,
  gearbox: string,
  description: string
): VehicleGroupSizeItem {
  return {
    type,
    name,
    tagline,
    price,
    description,
    mainImage: `${IMG}/7.jpeg`,
    mainImageAlt: `${name} available for rent`,
    gallery: [8, 9, 10, 8, 9].map((n) => `${IMG}/${n}.jpeg`),
    galleryAlts: ["exterior", "interior seating", "rear view", "side profile", "front view"].map(
      (view) => `${name} ${view}`
    ),
    features: [
      { label: seats, color: ORANGE },
      { label: "AC", color: "#2F80ED" },
      { label: "GPS", color: "#F26B5B" },
      { label: gearbox, color: GREEN },
      { label: "Luggage", color: "#1E293B" },
    ],
  };
}

const FALLBACK_VEHICLES: VehicleGroupSizeItem[] = [
  makeFallback("Sedan", "Maruti Suzuki Dzire", "Perfect Sedan for City & Outstation", "1999", "4 Seats", "Manual",
    "Experience comfortable and reliable travel with Urban Cruise's Maruti Suzuki Dzire. Perfect for city travel, airport transfers, family trips, corporate travel, and outstation journeys with excellent comfort and luggage space."),
  makeFallback("SUV", "Toyota Innova Crysta", "Premium SUV for Family & Outstation", "2999", "7 Seats", "Automatic",
    "Travel in comfort and style with the Toyota Innova Crysta. Perfect for family holidays, corporate travel, airport transfers, weddings, and long-distance journeys with spacious interiors and premium comfort."),
  makeFallback("Tempo Traveller", "12 Seater Tempo Traveller", "Spacious Group Travel with Premium Comfort", "4999", "12 Seats", "Manual",
    "Experience premium group travel with Urban Cruise's 12 Seater Tempo Traveller. Ideal for families, friends, corporate teams, pilgrimage tours, weddings, and outstation trips with spacious seating and ample luggage capacity."),
  makeFallback("Luxury", "Luxury Urbania", "Luxury Group Travel with VIP Comfort", "6999", "16 Seats", "Automatic",
    "Travel in luxury with Urban Cruise's premium Urbania. Designed for VIP guests, corporate teams, family tours, weddings, and long-distance journeys with luxurious interiors, comfortable seats, AC, luggage space, and premium amenities."),
];

// ============================================================
// NORMALIZE CMS VEHICLE
// ============================================================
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

function normalizeVehicle(raw: CmsVehicleInput, index: number): VehicleGroupSizeItem {
  const fallback = FALLBACK_VEHICLES[index % FALLBACK_VEHICLES.length];
  const name = raw?.name?.trim() || fallback.name;

  const source = raw?.gallery?.length
    ? raw.gallery
    : raw?.images?.length
      ? raw.images
      : fallback.gallery || [];

  const images = source
    .map((g) =>
      typeof g === "string"
        ? { url: g, alt: "" }
        : { url: g?.url || "", alt: g?.alt || "" }
    )
    .filter((g) => g.url);

  let features = (raw?.features || [])
    .filter((f): f is CmsVehicleFeature => Boolean(f && (f.label || f.name)))
    .map((f) => ({
      label: String(f.label || f.name || "").trim(),
      color: f.color || GREEN,
    }))
    .filter((f) => f.label.length > 0);

  if (features.length === 0) {
    features = (fallback.features || []).map((f) => ({ ...f, color: f.color || GREEN }));
    if (raw?.seats?.trim()) {
      features[0] = { ...features[0], label: raw.seats.trim() };
    }
  }

  return {
    type: raw?.type ?? fallback.type,
    name,
    detailsUrl: raw?.detailsUrl?.trim() || undefined,
    tagline: raw?.tagline?.trim() || fallback.tagline,
    price: raw?.price != null ? String(raw.price) : fallback.price,
    description: raw?.description?.trim() || fallback.description,
    mainImage: raw?.mainImage || images[0]?.url || fallback.mainImage,
    mainImageAlt: raw?.mainImageAlt?.trim() || fallback.mainImageAlt || name,
    gallery: images.length ? images.map((g) => g.url) : fallback.gallery,
    galleryAlts: images.length
      ? images.map((g, i) => g.alt || `${name} - image ${i + 1}`)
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
// FEATURE ICON MAPPER
// ============================================================
function getFeatureIcon(label: string) {
  const l = (label || "").toLowerCase();
  if (l.includes("seat") || l.includes("passenger"))
    return <MdAirlineSeatReclineNormal />;
  if (l.includes("gps") || l.includes("location") || l.includes("map"))
    return <FaMapMarkerAlt />;
  if (l.includes("luggage") || l.includes("bag")) return <FaSuitcase />;
  if (l.includes("manual") || l.includes("auto")) return <TbManualGearbox />;
  if (l === "ac" || l.includes("air") || l.includes("cool"))
    return <FaSnowflake />;
  return <FaSuitcase />;
}

// ============================================================
// VEHICLE CARD
// ============================================================
const CARD_CITY = "Gurugram";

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
  const callPhone = getLocationConfig("gurugram").phone.replace(/\s/g, "");

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-[#E8E8E8] bg-white shadow-[0_8px_35px_rgba(0,0,0,0.08)] transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
    >
      <div className="absolute right-0 top-0 z-30 h-[45px] w-[120px] sm:h-[50px]">
        <CurvedShapeLogo width={120} height={50} className="h-full w-full" />
      </div>

      {/* Main image */}
      <div className="relative mt-5 -mb-3 aspect-[16/9] w-full">
        <Image
          src={vehicle.mainImage || "/images/vehicleforeverygroupsize/7.jpeg"}
          alt={vehicle.mainImageAlt || vehicle.name}
          fill
          className="scale-110 object-contain px-3"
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

      {/* Title, tagline, price (left) + Amenities (right) */}
      <div className="px-3 pt-2 sm:px-4">
        <div className="grid grid-cols-[minmax(0,1fr)_42%] items-stretch gap-3">
          <div className="flex min-w-0 flex-col">
        <h3 className="text-[19px] font-extrabold leading-tight tracking-[-0.03em] text-[#142236] sm:text-[20px] xl:text-[26px]">
          {/on rent/i.test(vehicle.name)
            ? vehicle.name
            : `${vehicle.name} on Rent in ${CARD_CITY}`}
        </h3>
            <p className="mt-1.5 text-[11px] font-medium text-[#263449] sm:text-xs xl:text-sm">
              {vehicle.tagline}
            </p>
            <span className="mt-2 block h-[3px] w-16 rounded-full bg-[#F7941E]" />
            <div className="mt-2.5 flex w-full flex-1 flex-col justify-center rounded-md rounded-br-[36px] rounded-tl-[36px] bg-[#078B5A] px-5 py-2 text-white">
              <p className="text-[11px] font-semibold text-white/80">Starting from</p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[28px] font-black leading-tight xl:text-[38px]">
                  ₹{vehicle.price}
                </p>
                <span className="rounded-sm rounded-br-2xl rounded-tl-2xl bg-[#F7941E] px-3 py-1.5 text-[11px] font-bold sm:text-xs">
                  per km
                </span>
              </div>
            </div>
          </div>

          <div className="relative mt-3 flex flex-col">
            <div
              className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-br-xl rounded-tl-xl bg-[#078B5A] px-6 py-1 text-xs font-bold text-white sm:text-sm"
            >
              Amenities
            </div>
            <ul className="grid flex-1 grid-cols-3 gap-1.5 rounded-md rounded-br-[30px] rounded-tl-[30px] bg-[#03C35E]/10 p-1.5 pt-5">
              {amenities.map((feature, i) => (
                <li
                  key={`${feature.label}-${i}`}
                  className="flex min-w-0 flex-col items-center justify-center gap-1 rounded-sm rounded-br-2xl rounded-tl-2xl bg-white px-0.5 py-2 text-center shadow-sm"
                >
                  <span className="text-xl text-[#078B5A] xl:text-2xl">
                    {feature.label === "Well-Maintained" ? (
                      <MdVerifiedUser />
                    ) : (
                      getFeatureIcon(feature.label)
                    )}
                  </span>
                  <span className="max-w-full text-[8px] font-bold leading-tight text-[#111827] xl:text-[10px]">
                    {feature.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-3 text-justify text-[11px] font-medium leading-[1.7] text-[#344054] xl:text-[13px]">
          <AboutParagraphs paragraphs={[vehicle.description]} wordLimit={40} />
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-auto grid grid-cols-2 gap-3 px-3 pb-3 pt-4 sm:px-4 sm:pb-4">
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
export default function GurugramVehicleForEveryGroupSize({
  content,
  showCategoryTabs,
}: VehicleForEveryGroupSizeProps) {
  const cms: VehicleGroupSizeContent = content || {};

  const eyebrow = cms.eyebrow?.trim() || "Perfect For Every Group";
  const title = cms.title?.trim() || "VEHICLES FOR";
  const titleHighlight = cms.titleHighlight?.trim() || " ";
  const subtitle = cms.subtitle?.trim() || "The Right Vehicle For Every Group Size";
  const description =
    cms.description?.trim() ||
    "Whether you're traveling solo, with family, or in a large group, Urban Cruise has the perfect vehicle to accommodate your party size with comfort and style.";

  const vehicles: VehicleGroupSizeItem[] =
    Array.isArray(cms.vehicles) && cms.vehicles.length > 0
      ? cms.vehicles.map((v, i) => normalizeVehicle(v, i))
      : FALLBACK_VEHICLES;
  const vehicleCategories = groupVehiclesByCategory(vehicles);
  const renderCategory = (category: (typeof vehicleCategories)[number]) => (
    <VehicleGroupSizeCategorySlider key={category.label} label={category.label}>
      {category.vehicles.map((vehicle, index) => (
        <div
          key={`${vehicle.name}-${index}`}
          className="flex w-full shrink-0 snap-start self-stretch bg-white sm:w-[calc(50%_-_0.75rem)] xl:w-[calc(50%_-_1.125rem)]"
        >
          <VehicleCard vehicle={vehicle} index={index} />
        </div>
      ))}
    </VehicleGroupSizeCategorySlider>
  );

  return (
    <section className="relative w-full overflow-hidden bg-white py-8 sm:py-12 md:py-14 lg:py-16">
      <div className="pointer-events-none absolute left-[8%] top-[20%] h-[250px] w-[250px] rounded-full bg-[#03C35E]/5 blur-3xl sm:h-[400px] sm:w-[400px] lg:h-[550px] lg:w-[550px]" />
      <div className="pointer-events-none absolute bottom-[10%] right-[5%] h-[250px] w-[250px] rounded-full bg-[#03C35E]/5 blur-3xl sm:h-[350px] sm:w-[350px] lg:h-[500px] lg:w-[500px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-9 w-full max-w-[720px] text-left sm:mb-12 md:mb-14 lg:mb-16"
        >
          <div className="mb-3 flex items-center gap-2 sm:mb-4 md:gap-3">
            <span className="block h-px w-5 bg-gray-400/60 sm:w-9 xl:w-12" />
            <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.15em] text-[#03C35E] sm:text-[10px] md:text-[11px] lg:text-[12px] lg:tracking-[0.25em]">
              {eyebrow}
            </span>
            <span className="block h-px w-5 bg-gray-400/60 sm:w-9 xl:w-12" />
          </div>

          <h2 className="text-[21px] font-extrabold leading-none tracking-[-0.04em] text-[#142236] sm:text-[27px] md:text-[29px]">
            {title} <span className="text-[#188A31]">{titleHighlight}</span>
          </h2>

          <p className="mt-2 font-serif text-[21px] italic leading-tight text-[#03C35E] sm:text-[27px] md:text-[29px]">
            {subtitle}
          </p>

          <div className="mt-4 max-w-[620px] space-y-3 text-[11px] leading-[1.7] text-[#303944] md:text-xs lg:text-sm xl:text-base">
            <AboutParagraphs paragraphs={[description]} wordLimit={40} />
          </div>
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
"use client";

import CmsRichText from "@/app/components/shared/CmsRichText";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  FaBriefcase,
  FaCheck,
  FaMapMarkerAlt,
  FaTimes,
  FaUsers,
} from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { MdOutlineBeachAccess } from "react-icons/md";
import { GiPrayer } from "react-icons/gi";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "@/app/context/LocationContext";
import { getLocationConfig, locationConfigs } from "@/app/lib/locationConfig";
import { getServiceUrl } from "@/app/lib/serviceUrlMappings";
import { getVehicleUrl } from "@/app/lib/vehicleUrlMappings";
import { usePathname } from "next/navigation";
import type {
  OccasionCard,
  OccasionTab,
  VehicleEveryOccasionContent,
  VehicleForEveryOccasionProps,
} from "@/app/components/VehicleForEveryOccasionSelector";
import QuickCallForm from "../../shared/QuickCallForm";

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

function getReadMoreUrl(tabId: string, card: OccasionCard): string {
  if (card.readMoreLink?.trim()) return card.readMoreLink.trim();

  const serviceTypeByTab: Record<string, string> = {
    wedding: "wedding",
    corporate: "corporate",
    vacation: "vacations",
    vacations: "vacations",
    local: "local-travel",
    "local-travel": "local-travel",
    pilgrimage: "pilgrimage",
  };
  const serviceType = serviceTypeByTab[tabId.toLowerCase()];

  if (serviceType) return getServiceUrl("delhi", serviceType);

  const title = card.title.toLowerCase();
  const vehicleType = title.includes("tempo")
    ? "tempo-traveller"
    : title.includes("mini bus")
      ? "mini-bus"
      : title.includes("coach") || title.includes("bus")
        ? "luxury-bus"
        : "car-suvs";

  return getVehicleUrl("delhi", vehicleType);
}

function resolveIcon(key?: string): React.ReactNode {
  switch (key) {
    case "wedding":
      return <FaUsers />;
    case "corporate":
      return <FaBriefcase />;
    case "vacation":
      return <MdOutlineBeachAccess />;
    case "local":
      return <FaMapMarkerAlt />;
    case "pilgrimage":
      return <GiPrayer />;
    default:
      return <FaMapMarkerAlt />;
  }
}

const FALLBACK_TABS: OccasionTab[] = [
  {
    id: "wedding",
    label: "WEDDING TRAVEL",
    iconKey: "wedding",
    cards: [
      {
        title: "Tempo Traveller",
        highlight: "For Wedding",
        description:
          "A Tempo Traveller for weddings in Delhi, such as our Standard and Premium variants, is a multi-utility vehicle that comfortably accommodates 17–26 wedding guests, family members, and bridal party members. These spacious vans provide cost-effective group transportation for wedding ceremonies, functions, and celebrations. With comfortable seating, ample luggage space, air conditioning, and convenient interiors, Tempo Travellers make travelling between venues smooth and hassle-free.",
        seats: "17 to 26 Seater",
        price: "₹21/km",
        location: "Delhi NCR",
        image: "/images/vehicleforeverygroupsize/7.jpeg",
        imageAlt: "Tempo Traveller for wedding in Delhi NCR",
        features: ["AC", "Music System", "Luggage Space", "Pushback Seats"],
      },
      {
        title: "Luxury Coach",
        highlight: "For Wedding",
        description: "Premium wedding transport with luxury interiors and more space.",
        seats: "30 to 40 Seater",
        price: "₹35/km",
        location: "Delhi NCR",
        image: "/images/vehicleforeverygroupsize/8.jpeg",
        imageAlt: "Luxury coach for wedding in Delhi NCR",
        features: ["AC", "Pushback Seats", "LED TV", "Music System"],
      },
    ],
  },
  {
    id: "corporate",
    label: "CORPORATE TRAVEL",
    iconKey: "corporate",
    cards: [
      {
        title: "Tempo Traveller",
        highlight: "For Corporate",
        description: "Comfortable and professional group transportation for corporate meetings.",
        seats: "12 to 26 Seater",
        price: "₹21/km",
        location: "Delhi NCR",
        image: "/images/vehicleforeverygroupsize/8.jpeg",
        imageAlt: "Tempo Traveller for corporate travel in Delhi NCR",
        features: ["AC", "Comfort Seats", "Luggage Space", "Music System"],
      },
      {
        title: "Mini Bus",
        highlight: "For Corporate",
        description: "Perfect for larger corporate groups and offsite events.",
        seats: "30 to 40 Seater",
        price: "₹28/km",
        location: "Delhi NCR",
        image: "/images/vehicleforeverygroupsize/9.jpeg",
        imageAlt: "Mini bus for corporate events in Delhi NCR",
        features: ["AC", "Recliner Seats", "WiFi", "Charging Points"],
      },
    ],
  },
  {
    id: "vacation",
    label: "VACATIONS",
    iconKey: "vacation",
    cards: [
      {
        title: "Tempo Traveller",
        highlight: "For Vacation",
        description: "Plan comfortable family vacations and group tours.",
        seats: "12 to 26 Seater",
        price: "₹21/km",
        location: "Delhi NCR",
        image: "/images/vehicleforeverygroupsize/9.jpeg",
        imageAlt: "Tempo Traveller for vacation travel in Delhi NCR",
        features: ["AC", "Pushback Seats", "Luggage Space", "Experienced Driver"],
      },
      {
        title: "SUV",
        highlight: "For Vacation",
        description: "Ideal for small families and off-road adventures.",
        seats: "7 Seater",
        price: "₹15/km",
        location: "Delhi NCR",
        image: "/images/vehicleforeverygroupsize/10.jpeg",
        imageAlt: "SUV for vacation travel in Delhi NCR",
        features: ["AC", "GPS", "Roof Carrier", "Comfort Seats"],
      },
    ],
  },
  {
    id: "local",
    label: "LOCAL TRAVEL",
    iconKey: "local",
    cards: [
      {
        title: "Tempo Traveller",
        highlight: "For Local Travel",
        description: "Book a Tempo Traveller for comfortable local transportation.",
        seats: "12 to 26 Seater",
        price: "₹21/km",
        location: "Delhi NCR",
        image: "/images/vehicleforeverygroupsize/10.jpeg",
        imageAlt: "Tempo Traveller for local travel in Delhi NCR",
        features: ["AC", "Spacious Seating", "Luggage Space", "GPS"],
      },
    ],
  },
  {
    id: "pilgrimage",
    label: "PILGRIMAGE TOUR",
    iconKey: "pilgrimage",
    cards: [
      {
        title: "Tempo Traveller",
        highlight: "For Pilgrimage",
        description: "Comfortable travel for religious tours and group pilgrimages.",
        seats: "12 to 26 Seater",
        price: "₹21/km",
        location: "Delhi NCR",
        image: "/images/vehicleforeverygroupsize/7.jpeg",
        imageAlt: "Tempo Traveller for pilgrimage tours in Delhi NCR",
        features: ["AC", "Pushback Seats", "Luggage Space", "Experienced Driver"],
      },
      {
        title: "Mini Bus",
        highlight: "For Pilgrimage",
        description: "Ideal for large pilgrimage groups with luggage.",
        seats: "30 to 40 Seater",
        price: "₹28/km",
        location: "Delhi NCR",
        image: "/images/vehicleforeverygroupsize/8.jpeg",
        imageAlt: "Mini bus for pilgrimage tours in Delhi NCR",
        features: ["AC", "Recliner Seats", "Luggage Space", "Music System"],
      },
    ],
  },
];

function sanitizeTabs(source: OccasionTab[]): OccasionTab[] {
  const seen = new Set<string>();
  return source.map((tab, i) => {
    const fallbackLabel =
      tab.label && tab.label.trim().length > 0
        ? tab.label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
        : `tab-${i}`;
    const base =
      tab.id && tab.id.trim().length > 0 ? tab.id : fallbackLabel || `tab-${i}`;

    let id = base;
    let n = 1;
    while (seen.has(id)) {
      id = `${base}-${n++}`;
    }
    seen.add(id);

    return { ...tab, id };
  });
}

type CurvedShapeLogoProps = {
  width?: number;
  height?: number;
  color?: string;
  logoSrc?: string;
  logoWidth?: number;
  logoHeight?: number;
  className?: string;
};

function CurvedShapeLogo({
  width = 140,
  height = 60,
  color = "#ffffff",
  logoSrc = "/images/logo.webp",
  logoWidth = 80,
  logoHeight = 42,
  className = "",
}: CurvedShapeLogoProps) {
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
          d={`M 0 0 L 0 ${height} L ${width * 0.78} ${height} C ${width * 0.95} ${height * 0.75}, ${width * 0.82} ${height * 0.35}, ${width} 0 Z`}
          fill={color}
        />
      </svg>

      {logoSrc && (
        <div className="absolute inset-0 z-10 flex items-center justify-start pl-3 sm:pl-2.5">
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

function OccasionTabs({
  tabs,
  activeIndex,
  onChange,
}: {
  tabs: OccasionTab[];
  activeIndex: number;
  onChange: (index: number) => void;
}) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const hasLeftScroll = container.scrollLeft > 5;
      const hasRightScroll =
        container.scrollLeft <
        container.scrollWidth - container.clientWidth - 5;
      setShowLeftArrow(hasLeftScroll);
      setShowRightArrow(hasRightScroll);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    const container = scrollContainerRef.current;
    if (container) container.addEventListener("scroll", checkScroll);
    return () => {
      window.removeEventListener("resize", checkScroll);
      if (container) container.removeEventListener("scroll", checkScroll);
    };
  }, [tabs.length]);

  const handleMouseDown = (e: React.MouseEvent) => {
    const container = scrollContainerRef.current;
    if (container) {
      setIsDragging(true);
      setStartX(e.pageX - container.offsetLeft);
      setScrollLeft(container.scrollLeft);
      container.style.cursor = "grabbing";
      container.style.userSelect = "none";
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const container = scrollContainerRef.current;
    if (container) {
      const x = e.pageX - container.offsetLeft;
      const walk = (x - startX) * 1.5;
      container.scrollLeft = scrollLeft - walk;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    const container = scrollContainerRef.current;
    if (container) {
      container.style.cursor = "grab";
      container.style.userSelect = "auto";
    }
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      const container = scrollContainerRef.current;
      if (container) {
        container.style.cursor = "grab";
        container.style.userSelect = "auto";
      }
    }
  };

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollBy({
        left: direction === "left" ? -250 : 250,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative flex w-full items-center justify-center">
      {showLeftArrow && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl focus:outline-none md:h-9 md:w-9"
          aria-label="Scroll left"
        >
          <IoIosArrowBack className="text-sm text-[#344054] md:text-base" />
        </button>
      )}

      {showLeftArrow && (
        <div className="pointer-events-none absolute left-0 z-10 h-full w-12 bg-gradient-to-r from-white via-white/80 to-transparent" />
      )}

      <div
        ref={scrollContainerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        className="flex max-w-full items-center gap-2 overflow-x-auto px-1 -pb-1 scrollbar-hide sm:gap-3 md:gap-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none", cursor: "grab" }}
      >
        {tabs.map((tab, index) => {
          const active = activeIndex === index;
          return (
            <button
              key={`${tab.id}-${index}`}
              type="button"
              onClick={() => onChange(index)}
              className={`group flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[9px] font-bold transition-all duration-300 sm:px-5 sm:py-3 sm:text-[10px] md:px-6 md:text-[11px] ${
                active
                  ? "border-[#F7941E] bg-[#F7941E] text-white shadow-[0_8px_25px_rgba(247,148,30,0.28)]"
                  : "border-[#E8E8E8] bg-white text-[#344054] shadow-[0_4px_15px_rgba(0,0,0,0.06)] hover:border-[#03C35E] hover:text-[#03C35E]"
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] transition-all duration-300 sm:h-6 sm:w-6 ${
                  active ? "bg-white/20 text-white" : "bg-[#03C35E]/10 text-[#03C35E]"
                }`}
              >
                {resolveIcon(tab.iconKey)}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {showRightArrow && (
        <div className="pointer-events-none absolute right-0 z-10 h-full w-12 bg-gradient-to-l from-white via-white/80 to-transparent" />
      )}

      {showRightArrow && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl focus:outline-none md:h-9 md:w-9"
          aria-label="Scroll right"
        >
          <IoIosArrowForward className="text-sm text-[#344054] md:text-base" />
        </button>
      )}
    </div>
  );
}

function SmallBadge({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex min-w-0 items-center gap-1.5 rounded-full bg-[#F6F8F7] px-2.5 py-1.5 text-[8px] font-semibold text-[#344054] sm:px-3 sm:text-[9px] md:text-[10px]">
      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[#03C35E]">
        {icon}
      </span>
      <span className="truncate">{children}</span>
    </div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-full border border-[#B9DEBF] bg-white px-2.5 py-1.5 text-[8px] font-semibold text-[#344054] sm:px-3 sm:py-2 sm:text-[9px] md:text-[10px]">
      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#03C35E]/10 text-[#03C35E]">
        <FaCheck className="text-[8px]" />
      </span>
      <span className="whitespace-nowrap">{text}</span>
    </div>
  );
}

function FeaturedOccasionCard({
  card,
  direction,
  readMoreHref,
  callPhone,
  onBookNow,
}: {
  card: OccasionCard;
  direction: number;
  readMoreHref: string;
  callPhone: string;
  onBookNow: () => void;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={card.title + card.highlight}
        initial={{ opacity: 0, x: direction > 0 ? 35 : -35 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: direction > 0 ? -35 : 35 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="w-full"
      >
        <div className="relative overflow-hidden rounded-[18px] bg-white shadow-[0_12px_45px_rgba(0,0,0,0.10)] sm:rounded-[20px] md:rounded-[22px]">
          <div className="absolute left-0 top-0 z-20">
            <CurvedShapeLogo
              width={120}
              height={50}
              color="#FFFFFF"
              logoSrc="/images/logo.webp"
              logoWidth={70}
              logoHeight={36}
            />
          </div>

          <div className="grid w-full grid-cols-1 md:grid-cols-[46%_54%] lg:grid-cols-[47%_53%]">
            <div className="relative min-h-[260px] overflow-hidden sm:min-h-[320px] md:min-h-[350px] lg:min-h-[390px] xl:min-h-[410px]">
              <Image
                src={
                  card.image?.trim() ||
                  "/images/vehicleforeverygroupsize/7.jpeg"
                }
                alt={card.imageAlt || card.title}
                fill
                priority
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 46vw, 47vw"
              />
              <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
            </div>

            <div className="flex flex-col justify-center px-5 py-6 sm:px-7 sm:py-7 md:px-7 md:py-8 lg:px-8 xl:px-10">
              <h3 className="text-[22px] font-extrabold leading-tight tracking-[-0.04em] text-[#142236] sm:text-[25px] md:text-[27px] lg:text-[29px] xl:text-[30px]">
                <span className="text-[#188A31]">{card.title}</span> {card.highlight}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
                <SmallBadge icon={<FaUsers />}>{card.seats}</SmallBadge>
                <SmallBadge icon={<span className="font-bold">₹</span>}>
                  Starts from {card.price}
                </SmallBadge>
                <SmallBadge icon={<FaMapMarkerAlt />}>{card.location}</SmallBadge>
              </div>

              <p
                className="mt-4 text-[10px] font-medium leading-[1.7] text-[#4B5563] sm:mt-5 sm:text-[11px] md:text-[12px] lg:text-[12px] xl:text-[13px] overflow-hidden"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 4,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {card.description}
              </p>

              <div className="mt-4 sm:mt-5">
                <p className="mb-2.5 text-[10px] font-bold text-[#263449] sm:text-[11px]">
                  Key Features:
                </p>
                <div className="flex flex-wrap gap-2">
                  {card.features.map((feature) => (
                    <FeatureItem key={feature} text={feature} />
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap justify-between gap-3 sm:mt-6">
                <motion.button
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0 10px 25px rgba(247,148,30,0.30)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={onBookNow}
                  className="hidden min-h-[39px] items-center justify-center gap-2 rounded-full bg-[#F7941E] px-5 text-[9px] font-bold text-white shadow-[0_6px_18px_rgba(247,148,30,0.22)] sm:min-h-[42px] sm:px-6 sm:text-[10px] lg:flex"
                >
                  BOOK NOW
                  <IoIosArrowForward className="text-[15px]" />
                </motion.button>

                <motion.a
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0 10px 25px rgba(247,148,30,0.30)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  href={`tel:${callPhone}`}
                  className="flex min-h-[39px] items-center justify-center gap-2 rounded-full bg-[#F7941E] px-5 text-[9px] font-bold text-white shadow-[0_6px_18px_rgba(247,148,30,0.22)] sm:min-h-[42px] sm:px-6 sm:text-[10px] lg:hidden"
                >
                  BOOK NOW
                  <IoIosArrowForward className="text-[15px]" />
                </motion.a>

                <MotionLink
                  whileHover={{ scale: 1.03, backgroundColor: "#F5FFF8" }}
                  whileTap={{ scale: 0.97 }}
                  href={readMoreHref}
                  className="flex min-h-[39px] items-center justify-center gap-2 rounded-full border border-[#03C35E] bg-white px-5 text-[9px] font-bold text-[#188A31] transition-all sm:min-h-[42px] sm:px-6 sm:text-[10px]"
                >
                  READ MORE
                  <IoIosArrowForward className="text-[15px]" />
                </MotionLink>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function DelhiVehicleForEveryOccasion({
  content,
}: VehicleForEveryOccasionProps) {
  const cms: VehicleEveryOccasionContent = content || {};

  const eyebrow = cms.eyebrow || "Tempo Traveller For Every Occasion";
  const title = cms.title || "FOR EVERY";
  const titleHighlight = cms.titleHighlight || "";
  const subtitle = cms.subtitle || "The Right Tempo Traveller For Every Occasion";
  const description =
    cms.description ||
    "Hire Tempo Traveller rent in Delhi for every occasion—weddings, pilgrimages, trips, corporate events, tours, and Delhi Darshan. Comfortable, affordable travel for groups of all sizes.";

  const tabs: OccasionTab[] = useMemo(() => {
    const source = cms.tabs && cms.tabs.length > 0 ? cms.tabs : FALLBACK_TABS;
    return sanitizeTabs(source);
  }, [cms.tabs]);

  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isQuickCallOpen, setIsQuickCallOpen] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { selectedLocation } = useLocation();
  const pathname = usePathname();
  const pathLocation = pathname?.split("/").filter(Boolean)[0];
  const location =
    pathLocation && locationConfigs[pathLocation]
      ? pathLocation
      : selectedLocation || "delhi";
  const callPhone = getLocationConfig(location).phone.replace(/\s/g, "");

  const safeActiveIndex = Math.min(activeTabIndex, tabs.length - 1);
  const currentCards = tabs[safeActiveIndex]?.cards || [];
  const safeSlideIndex =
    currentCards.length > 0 ? slideIndex % currentCards.length : 0;
  const currentCard = currentCards[safeSlideIndex];

  const changeTab = (index: number) => {
    setActiveTabIndex(index);
    setSlideIndex(0);
    setDirection(1);
  };

  const nextSlide = () => {
    if (currentCards.length === 0) return;
    setDirection(1);
    setSlideIndex((prev) => (prev + 1) % currentCards.length);
  };

  const prevSlide = () => {
    if (currentCards.length === 0) return;
    setDirection(-1);
    setSlideIndex(
      (prev) => (prev - 1 + currentCards.length) % currentCards.length
    );
  };

  const startAutoPlay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (currentCards.length <= 1) return;
    intervalRef.current = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % currentCards.length);
      setDirection(1);
    }, 5000);
  }, [currentCards.length]);

  useEffect(() => {
    startAutoPlay();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [safeActiveIndex, currentCards.length, startAutoPlay]);

  if (!currentCard) {
    return null;
  }

  return (
    <section className="relative w-full overflow-hidden bg-white py-10 sm:py-12 md:py-14 lg:py-16 xl:pt-20 xl:pb-10">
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
              <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.15em] text-[#03C35E] sm:text-[10px] md:text-[11px] lg:text-[12px] xl:text-[13px]">
                {eyebrow}
              </span>
              <span className="block h-px w-5 shrink-0 bg-gray-400/60 sm:w-7 md:w-9 lg:w-11 xl:w-12 2xl:w-14" />
            </div>

            <h2 className="text-[21px] font-extrabold leading-[1] tracking-[-0.04em] text-[#142236] sm:text-[27px] md:text-[29px]">
              {title} <span className="text-[#188A31]">{titleHighlight}</span>
            </h2>

            <p className="mt-2 font-serif text-[21px] italic leading-tight text-[#03C35E] sm:text-[27px] md:text-[29px]">
              {subtitle}
            </p>

            <div className="mt-4 max-w-[620px] space-y-3 text-[10px] leading-[1.7] text-[#303944] min-[375px]:text-[10.5px] min-[430px]:text-[11px] sm:mt-5 sm:text-[11px] md:text-xs lg:text-sm xl:text-base">
              <CmsRichText html={description} />
            </div>
          </div>

          <div className="relative hidden w-full items-center justify-center lg:flex lg:justify-end" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          viewport={{ once: true }}
          className="mt-5 sm:mt-6 md:mt-7"
        >
          <OccasionTabs tabs={tabs} activeIndex={safeActiveIndex} onChange={changeTab} />
        </motion.div>

        <div className="relative mt-5 sm:mt-6 md:mt-7">
          {currentCards.length > 1 && (
            <>
              <motion.button
                type="button"
                onClick={prevSlide}
                whileHover={{ scale: 1.12, boxShadow: "0 8px 20px rgba(3,195,94,0.3)" }}
                whileTap={{ scale: 0.9 }}
                aria-label="Previous occasion"
                className="absolute left-0 top-1/2 z-40 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#159A27] text-white shadow-[0_5px_15px_rgba(3,195,94,0.25)] transition sm:left-[-15px] sm:h-10 sm:w-10 md:left-[-20px] lg:left-[-27px]"
              >
                <IoIosArrowBack className="text-[17px]" />
              </motion.button>

              <motion.button
                type="button"
                onClick={nextSlide}
                whileHover={{ scale: 1.12, boxShadow: "0 8px 20px rgba(3,195,94,0.3)" }}
                whileTap={{ scale: 0.9 }}
                aria-label="Next occasion"
                className="absolute right-0 top-1/2 z-40 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#159A27] text-white shadow-[0_5px_15px_rgba(3,195,94,0.25)] transition sm:right-[-15px] sm:h-10 sm:w-10 md:right-[-20px] lg:right-[-27px]"
              >
                <IoIosArrowForward className="text-[17px]" />
              </motion.button>
            </>
          )}

          <div
            onMouseEnter={() => {
              if (intervalRef.current) clearInterval(intervalRef.current);
            }}
            onMouseLeave={startAutoPlay}
          >
            <FeaturedOccasionCard
              card={currentCard}
              direction={direction}
              readMoreHref={getReadMoreUrl(
                tabs[safeActiveIndex]?.id || "",
                currentCard
              )}
              callPhone={callPhone}
              onBookNow={() => setIsQuickCallOpen(true)}
            />
          </div>
        </div>
      </div>
      {isQuickCallOpen && (
        <QuickCallDialog onClose={() => setIsQuickCallOpen(false)} />
      )}
    </section>
  );
}
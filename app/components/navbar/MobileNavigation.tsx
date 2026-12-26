// "use client";

// import Link from "next/link";
// import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
// import { aboutLinks, infoLinks, serviceLinks, vehicleLinks } from "./constants";
// import type { NavbarState } from "./useNavbar";
// import { getFullServiceUrl } from "@/app/lib/serviceUrlHelper";
// import { formatLocationName } from "@/app/lib/location";

// export default function MobileNavigation({ state }: { state: NavbarState }) {
//   const { isOpen, mobileAboutOpen, mobileVehiclesOpen, mobileServicesOpen, mobileInfoOpen, expandedMobileCategory, setMobileAboutOpen, setMobileVehiclesOpen, setMobileServicesOpen, setMobileInfoOpen, setExpandedMobileCategory, getAboutLink, getLocationUrl, location, isGlobalNavigation, closeMobileMenu, setIsLocationModalOpen, locationConfig, selectedLocation } = state;
//   if (!isOpen) return null;
//   const toggle = (open: boolean) => open ? <FaChevronUp /> : <FaChevronDown />;
//   const links = (items: { href: string; label: string }[], href: (path: string) => string, close: () => void) => items.map((item) => <Link key={item.href} href={href(item.href)} className="block px-4 py-2.5 text-xs sm:text-sm text-[#3A3D33] hover:bg-white/60 hover:text-[#03C35E] rounded-xl" onClick={close}>{item.label}</Link>);
//   return <div className="relative z-30 xl:hidden mt-2 border-t border-white/60 px-2 pt-3 pb-5 max-h-[75vh] overflow-y-auto bg-white/25 backdrop-blur-xl rounded-b-2xl animate-in slide-in-from-top-4 duration-300">
//     <button onClick={() => setMobileAboutOpen(!mobileAboutOpen)} className={`w-full flex items-center justify-between px-4 py-3 text-xs sm:text-sm font-medium rounded-xl ${mobileAboutOpen ? "text-[#03C35E] bg-white/60" : "text-[#3A3D33] hover:bg-white/50"}`}><span>About Us</span>{toggle(mobileAboutOpen)}</button>
//     {mobileAboutOpen && <div className="pl-4 pb-2">{links(aboutLinks, getAboutLink, () => setMobileAboutOpen(false))}</div>}
//     <button onClick={() => setMobileVehiclesOpen(!mobileVehiclesOpen)} className={`w-full flex items-center justify-between px-4 py-3 text-xs sm:text-sm font-medium rounded-xl ${mobileVehiclesOpen ? "text-[#03C35E] bg-white/60" : "text-[#3A3D33] hover:bg-white/50"}`}><span>Our Vehicles</span>{toggle(mobileVehiclesOpen)}</button>
//     {mobileVehiclesOpen && <div className="pl-4 pb-2">{vehicleLinks.map((category) => <div key={category.category}><button onClick={() => setExpandedMobileCategory(expandedMobileCategory === category.category ? null : category.category)} className="w-full flex justify-between px-4 py-2.5 text-xs sm:text-sm rounded-xl">{category.category}<span>⌄</span></button>{expandedMobileCategory === category.category && <div className="pl-4">{links(category.items, getLocationUrl, closeMobileMenu)}</div>}</div>)}</div>}
//     <button onClick={() => setMobileServicesOpen(!mobileServicesOpen)} className={`w-full flex items-center justify-between px-4 py-3 text-xs sm:text-sm font-medium rounded-xl ${mobileServicesOpen ? "text-[#03C35E] bg-white/60" : "text-[#3A3D33] hover:bg-white/50"}`}><span>Our Services</span>{toggle(mobileServicesOpen)}</button>
//     {mobileServicesOpen && <div className="pl-4 pb-2">{links(serviceLinks, (href) => getFullServiceUrl(isGlobalNavigation ? "global" : location, href), closeMobileMenu)}</div>}
//     <button onClick={() => setMobileInfoOpen(!mobileInfoOpen)} className={`w-full flex items-center justify-between px-4 py-3 text-xs sm:text-sm font-medium rounded-xl ${mobileInfoOpen ? "text-[#03C35E] bg-white/60" : "text-[#3A3D33] hover:bg-white/50"}`}><span>Info</span>{toggle(mobileInfoOpen)}</button>
//     {mobileInfoOpen && <div className="pl-4 pb-2">{links(infoLinks, getLocationUrl, closeMobileMenu)}</div>}
//     <button onClick={() => { closeMobileMenu(); setIsLocationModalOpen(true); }} className="w-full flex justify-between px-4 py-3 mt-2 rounded-xl bg-[#03C35E]/90 text-white text-sm"><span>Change City</span><span>{selectedLocation ? formatLocationName(selectedLocation) : "Select City"}</span></button>
//     <Link href={getLocationUrl("/book")} onClick={closeMobileMenu} className="block mt-4 mx-4 text-center bg-[#2A2E22] text-white py-3 rounded-full text-sm">Get a Quote</Link>
//     <a href={`tel:${locationConfig.phone.replace(/\s/g, "")}`} onClick={closeMobileMenu} className="block mt-3 mx-4 text-center bg-[#03C35E]/90 text-white py-3 rounded-full text-sm">{locationConfig.phone}</a>
//     <a href={`tel:${locationConfig.phone.replace(/\s/g, "")}`} className="block px-4 py-3 text-[#6B6E62] underline text-center text-sm">Talk to our team</a>
//   </div>;
// }
"use client";

import Link from "next/link";
import {
  FaBriefcase,
  FaBuilding,
  FaBus,
  FaBusSimple,
  FaCar,
  FaCircleQuestion,
  FaEnvelope,
  FaFaceSmile,
  FaGem,
  FaHandshake,
  FaList,
  FaMountainSun,
  FaNewspaper,
  FaPlaceOfWorship,
  FaRing,
  FaRoute,
  FaTree,
  FaUmbrellaBeach,
  FaUserTie,
  FaVanShuttle,
  FaCarSide,
  FaChevronDown,
  FaChevronUp,
  FaCircleInfo,
  FaFileInvoice,
  FaHeadset,
  FaLocationDot,
  FaPhoneVolume,
  FaUsers,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import { aboutLinks, infoLinks, serviceLinks, vehicleLinks } from "./constants";
import type { NavbarState } from "./useNavbar";
import { getFullServiceUrl } from "@/app/lib/serviceUrlHelper";
import { formatLocationName } from "@/app/lib/location";

// Har link ka icon (href ke hisaab se)
const LINK_ICONS: Record<string, IconType> = {
  "/about-urban-cruise": FaBuilding,
  "/careers-at-urban-cruise": FaUserTie,
  "/testimonials": FaFaceSmile,
  "/partner-program": FaHandshake,
  "/contact-urban-cruise": FaEnvelope,
  "/services": FaList,
  "/delhi-to-jim-corbett-vehicle-rental": FaTree,
  "/do-dham-yatra-package": FaMountainSun,
  "/char-dham-yatra-package": FaMountainSun,
  "/pilgrimage-vehicle-rental": FaPlaceOfWorship,
  "/wedding-cars-and-bus-rental-delhi": FaRing,
  "/corporate-travel-rental-service": FaBriefcase,
  "/vacation-bus-and-car-rentals-in-delhi": FaUmbrellaBeach,
  "/bus-and-car-rental-for-local-travel": FaRoute,
  "/faqs": FaCircleQuestion,
  "/blog": FaNewspaper,
};

// Vehicle category ka icon; uske andar ke items bhi yahi use karte hain
const CATEGORY_ICONS: Record<string, IconType> = {
  "Car & SUVs": FaCar,
  "Luxury Cars, SUVs, Vans": FaGem,
  "Tempo Traveller": FaVanShuttle,
  Urbania: FaVanShuttle,
  "Mini Bus": FaBusSimple,
  "Luxury Buses": FaBus,
};

export default function MobileNavigation({ state }: { state: NavbarState }) {
  const { isOpen, mobileAboutOpen, mobileVehiclesOpen, mobileServicesOpen, mobileInfoOpen, expandedMobileCategory, setMobileAboutOpen, setMobileVehiclesOpen, setMobileServicesOpen, setMobileInfoOpen, setExpandedMobileCategory, getAboutLink, getLocationUrl, location, isGlobalNavigation, closeMobileMenu, setIsLocationModalOpen, locationConfig, selectedLocation } = state;

  if (!isOpen) return null;

  const toggle = (open: boolean) => (open ? <FaChevronUp /> : <FaChevronDown />);

  const sectionClass = (open: boolean) =>
    `w-full flex items-center justify-between px-4 py-3 text-xs sm:text-sm font-medium rounded-xl ${
      open ? "text-[#03C35E] bg-white/60" : "text-[#3A3D33] hover:bg-white/50"
    }`;

  const links = (items: { href: string; label: string }[], href: (path: string) => string, close: () => void, fallback: IconType = FaList) =>
    items.map((item) => {
      const Icon = LINK_ICONS[item.href] ?? fallback;
      return (
        <Link key={item.href} href={href(item.href)} className="flex items-center gap-3 px-4 py-2.5 text-xs sm:text-sm text-[#3A3D33] hover:bg-white/60 hover:text-[#03C35E] rounded-xl" onClick={close}>
          <Icon className="w-3.5 h-3.5 shrink-0 text-[#03C35E]" />
          {item.label}
        </Link>
      );
    });

  // Change City, Get a Quote aur phone number, teeno ka same size
  const buttonClass = "block w-full mt-2 px-4 py-3 rounded-xl text-white text-sm";
  const phoneHref = `tel:${locationConfig.phone.replace(/\s/g, "")}`;

  return (
    <div className="relative z-30 xl:hidden mt-2 border-t border-white/60 px-2 pt-3 pb-5 max-h-[75vh] overflow-y-auto bg-white/25 backdrop-blur-xl rounded-b-2xl animate-in slide-in-from-top-4 duration-300">
      <button onClick={() => setMobileAboutOpen(!mobileAboutOpen)} className={sectionClass(mobileAboutOpen)}>
        <span className="flex items-center gap-3"><FaUsers className="w-4 h-4 text-[#03C35E]" />About Us</span>
        {toggle(mobileAboutOpen)}
      </button>
      {mobileAboutOpen && <div className="pl-4 pb-2">{links(aboutLinks, getAboutLink, () => setMobileAboutOpen(false))}</div>}

      <button onClick={() => setMobileVehiclesOpen(!mobileVehiclesOpen)} className={sectionClass(mobileVehiclesOpen)}>
        <span className="flex items-center gap-3"><FaCarSide className="w-4 h-4 text-[#03C35E]" />Our Vehicles</span>
        {toggle(mobileVehiclesOpen)}
      </button>
      {mobileVehiclesOpen && (
        <div className="pl-4 pb-2">
          {vehicleLinks.map((category) => {
            const Icon = CATEGORY_ICONS[category.category] ?? FaCar;
            const expanded = expandedMobileCategory === category.category;
            return (
              <div key={category.category}>
                <button
                  onClick={() => setExpandedMobileCategory(expanded ? null : category.category)}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-xs sm:text-sm text-[#3A3D33] rounded-xl"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-3.5 h-3.5 shrink-0 text-[#03C35E]" />
                    {category.category}
                  </span>
                  <span className="text-[10px]">{toggle(expanded)}</span>
                </button>
                {expanded && <div className="pl-4">{links(category.items, getLocationUrl, closeMobileMenu, Icon)}</div>}
              </div>
            );
          })}
        </div>
      )}

      <button onClick={() => setMobileServicesOpen(!mobileServicesOpen)} className={sectionClass(mobileServicesOpen)}>
        <span className="flex items-center gap-3"><FaBriefcase className="w-4 h-4 text-[#03C35E]" />Our Services</span>
        {toggle(mobileServicesOpen)}
      </button>
      {mobileServicesOpen && (
        <div className="pl-4 pb-2">
          {links(serviceLinks, (href) => getFullServiceUrl(isGlobalNavigation ? "global" : location, href), closeMobileMenu)}
        </div>
      )}

      <button onClick={() => setMobileInfoOpen(!mobileInfoOpen)} className={sectionClass(mobileInfoOpen)}>
        <span className="flex items-center gap-3"><FaCircleInfo className="w-4 h-4 text-[#03C35E]" />Info</span>
        {toggle(mobileInfoOpen)}
      </button>
      {mobileInfoOpen && <div className="pl-4 pb-2">{links(infoLinks, getLocationUrl, closeMobileMenu)}</div>}

      <button
        onClick={() => {
          closeMobileMenu();
          setIsLocationModalOpen(true);
        }}
        className={`${buttonClass} !flex items-center justify-between bg-[#03C35E]/90`}
      >
        <span className="flex items-center gap-2"><FaLocationDot />Change City</span>
        <span>{selectedLocation ? formatLocationName(selectedLocation) : "Select City"}</span>
      </button>
      <Link href={getLocationUrl("/book")} onClick={closeMobileMenu} className={`${buttonClass} !flex items-center justify-center gap-2 bg-[#03C35E]/90`}>
        <FaFileInvoice />
        Get a Quote
      </Link>
      <a href={phoneHref} onClick={closeMobileMenu} className={`${buttonClass} !flex items-center justify-center gap-2 bg-[#03C35E]/90`}>
        <FaPhoneVolume />
        {locationConfig.phone}
      </a>
      <a href={phoneHref} className="flex items-center justify-center gap-2 px-4 py-3 text-[#6B6E62] text-sm">
        <FaHeadset />
        <span className="underline">Talk to our team</span>
      </a>
    </div>
  );
}
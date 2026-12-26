// "use client";

// import Link from "next/link";
// import { FaChevronDown, FaLocationDot, FaPhoneVolume } from "react-icons/fa6";
// import { formatLocationName } from "@/app/lib/location";
// import type { NavbarState } from "./useNavbar";

// export default function NavbarActions({ state }: { state: NavbarState }) {
//   const { selectedLocation, setIsLocationModalOpen, getLocationUrl, locationConfig, isOpen, setIsOpen } = state;
//   return <div className="flex items-center gap-1.5 sm:gap-2 md:gap-2.5 lg:gap-3 xl:gap-4">
//     <button onClick={() => setIsLocationModalOpen(true)} className="flex items-center gap-1 sm:gap-1.5 bg-[#03C35E]/90 text-white font-medium px-2 sm:px-3 md:px-4 py-1.5 md:py-2.5 rounded-full hover:bg-[#03C35E]"><FaLocationDot /><span className="text-[10px] sm:text-xs md:text-sm">{selectedLocation ? formatLocationName(selectedLocation) : "Select City"}</span><FaChevronDown /></button>
//     <Link href={getLocationUrl("/book")} className="hidden xl:flex items-center gap-1.5 bg-[#03C35E]/90 text-white px-4 xl:px-5 py-2.5 rounded-full hover:bg-[#03C35E]">Get a Quote</Link>
//     <a href={`tel:${locationConfig.phone.replace(/\s/g, "")}`} className="hidden xl:flex items-center gap-1.5 bg-[#03C35E]/90 text-white px-4 xl:px-5 py-2.5 rounded-full hover:bg-[#03C35E]"><FaPhoneVolume />{locationConfig.phone}</a>
//     <button onClick={() => setIsOpen(!isOpen)} className="xl:hidden flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#03C35E] bg-[#03C35E] text-white hover:border-[#02a84f] hover:bg-[#02a84f]" aria-label="Toggle menu" aria-expanded={isOpen}><span className="text-xl">{isOpen ? "×" : "☰"}</span></button>
//   </div>;
// }

"use client";

import Link from "next/link";
import { FaChevronDown, FaLocationDot, FaPhoneVolume } from "react-icons/fa6";
import { formatLocationName } from "@/app/lib/location";
import type { NavbarState } from "./useNavbar";

export default function NavbarActions({ state }: { state: NavbarState }) {
  const { selectedLocation, setIsLocationModalOpen, getLocationUrl, locationConfig, isOpen, setIsOpen } = state;

  return (
    <div className="flex items-center gap-1.5 sm:gap-2 md:gap-2.5 lg:gap-3 xl:gap-4">
      <button onClick={() => setIsLocationModalOpen(true)} className="flex h-8 md:h-10 items-center gap-1 sm:gap-1.5 bg-[#03C35E]/90 text-white font-medium px-2 sm:px-3 md:px-4 rounded-full hover:bg-[#03C35E]">
        <FaLocationDot />
        <span className="text-[10px] sm:text-xs md:text-sm">{selectedLocation ? formatLocationName(selectedLocation) : "Select City"}</span>
        <FaChevronDown />
      </button>
      <Link href={getLocationUrl("/book")} className="hidden xl:flex items-center gap-1.5 bg-[#03C35E]/90 text-white px-4 xl:px-5 py-2.5 rounded-full hover:bg-[#03C35E]">
        Get a Quote
      </Link>
      <a href={`tel:${locationConfig.phone.replace(/\s/g, "")}`} className="hidden xl:flex items-center gap-1.5 bg-[#03C35E]/90 text-white px-4 xl:px-5 py-2.5 rounded-full hover:bg-[#03C35E]">
        <FaPhoneVolume />
        {locationConfig.phone}
      </a>
      <button onClick={() => setIsOpen(!isOpen)} className="xl:hidden flex h-8 w-8 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-full bg-[#03C35E]/90 text-white hover:bg-[#03C35E]" aria-label="Toggle menu" aria-expanded={isOpen}>
        <span className="text-base md:text-xl leading-none">{isOpen ? "×" : "☰"}</span>
      </button>
    </div>
  );
}
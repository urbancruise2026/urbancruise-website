// app/components/vehicles/luxury-buses/delhi/ui/PricesCharges.tsx
"use client";
import CmsRichText from "@/app/components/shared/CmsRichText";

import type { VehicleSectionContent } from "@/app/components/vehicles/types";import { getCmsImageAlt } from "@/app/lib/cms-image-alt";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaBus,
  FaTag,
  FaCalendarAlt,
  FaArrowRight,
} from "react-icons/fa";

/* =========================================================
   COLORS
========================================================= */


/* =========================================================
   TYPES
========================================================= */

interface PriceRow {
  id: number;
  seater: string;
  model: string;
  type: string;
  price: string;
  image: string;
  imageAlt?: string;
}

interface PricesChargesProps {
  content?: VehicleSectionContent;
}

/* =========================================================
   FALLBACK DATA
========================================================= */

const FALLBACK_VEHICLES: PriceRow[] = [
  {
    id: 1,
    seater: "9 Seater",
    model: "Tempo Traveller",
    type: "Tempo Traveller",
    price: "21",
    image: "/images/downloadapp/forceurbania.png",
  },
  {
    id: 2,
    seater: "12 Seater",
    model: "Tempo Traveller",
    type: "Tempo Traveller",
    price: "22",
    image: "/images/downloadapp/forceurbania.png",
  },
  {
    id: 3,
    seater: "13 Seater",
    model: "Tempo Traveller",
    type: "Tempo Traveller",
    price: "18",
    image: "/images/downloadapp/forceurbania.png",
  },
  {
    id: 4,
    seater: "14 Seater",
    model: "Tempo Traveller",
    type: "Tempo Traveller",
    price: "22",
    image: "/images/downloadapp/forceurbania.png",
  },
  {
    id: 5,
    seater: "17 Seater",
    model: "Tempo Traveller",
    type: "Tempo Traveller",
    price: "22",
    image: "/images/downloadapp/forceurbania.png",
  },
  {
    id: 6,
    seater: "20 Seater",
    model: "Tempo Traveller",
    type: "Tempo Traveller",
    price: "22",
    image: "/images/downloadapp/forceurbania.png",
  },
  {
    id: 7,
    seater: "25 Seater",
    model: "Tempo Traveller",
    type: "Tempo Traveller",
    price: "27",
    image: "/images/downloadapp/forceurbania.png",
  },
  {
    id: 8,
    seater: "26 Seater",
    model: "Tempo Traveller",
    type: "Tempo Traveller",
    price: "27",
    image: "/images/downloadapp/forceurbania.png",
  },
];

/* =========================================================
   BOOK NOW BUTTON
========================================================= */

function BookNowButton({ label = "Book Now" }: { label?: string }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="
        group
        inline-flex
        h-[40px]
        min-w-[126px]
        items-center
        justify-between
        gap-2
        rounded-full
        bg-[#188A31]
        pl-5
        pr-1.5
        text-sm
        font-bold
        text-white
        shadow-sm
        transition-all
        duration-300
        hover:bg-[#116d25]
        hover:shadow-md
        sm:h-[42px]
        sm:min-w-[132px]
        sm:text-[13px]
        md:h-[44px]
        md:min-w-[138px]
      "
    >
      <span>{label}</span>
      <span
        className="
          flex
          h-[31px]
          w-[31px]
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-white
          text-[#188A31]
          transition-transform
          duration-300
          group-hover:translate-x-0.5
          sm:h-[33px]
          sm:w-[33px]
        "
      >
        <FaArrowRight className="text-sm" />
      </span>
    </motion.button>
  );
}

/* =========================================================
   DESKTOP / TABLET PRICING ROW
========================================================= */

function PricingRow({
  vehicle,
  index,
}: {
  vehicle: PriceRow;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="
        hidden
        min-h-[92px]
        grid-cols-[1.35fr_0.95fr_0.95fr]
        items-center
        border-b
        border-[#e5eadf]
        bg-white
        transition-colors
        duration-300
        last:border-b-0
        hover:bg-[#fbfdf8]
        sm:grid
      "
    >
      <div className="flex h-full items-center gap-4 border-r border-[#e5eadf] px-4 sm:px-5 md:px-6">
        <div
          className="
            relative
            flex
            h-[66px]
            w-[66px]
            shrink-0
            items-center
            justify-center
            overflow-hidden
            rounded-full
            border-2
            border-[#d8efb9]
            bg-[#f7fceb]
            sm:h-[70px]
            sm:w-[70px]
            md:h-[74px]
            md:w-[74px]
          "
        >
          {vehicle.image && (
            <Image
              src={vehicle.image}
              alt={vehicle.imageAlt || vehicle.seater}
              fill
              sizes="80px"
              className="object-contain p-1"
            />
          )}
        </div>

        <div className="min-w-0">
          <h3 className="text-[15px] font-extrabold leading-tight text-[#171d25] sm:text-[16px] md:text-[17px]">
            {vehicle.seater}
          </h3>
          <p className="mt-0.5 text-[11px] leading-tight text-[#24282e] sm:text-[12px]">
            {vehicle.type}
          </p>
        </div>
      </div>

      <div className="flex h-full items-center border-r border-[#e5eadf] px-4 sm:px-5 md:px-6">
        <div className="flex items-baseline">
          <span className="text-[28px] font-extrabold leading-none text-[#188A31] sm:text-[30px] md:text-[32px]">
            ₹{vehicle.price}
          </span>
          <span className="ml-1 text-[13px] font-semibold text-[#188A31] sm:text-sm">
            /KM
          </span>
        </div>
      </div>

      <div className="flex h-full items-center justify-center px-3 sm:px-4 md:px-5">
        <BookNowButton />
      </div>
    </motion.div>
  );
}

/* =========================================================
   MOBILE PRICING CARD
========================================================= */

function MobilePricingCard({
  vehicle,
  index,
}: {
  vehicle: PriceRow;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      viewport={{ once: true }}
      className="
        overflow-hidden
        rounded-2xl
        border
        border-[#e1e9d8]
        bg-white
        shadow-sm
      "
    >
      <div className="flex items-center gap-3 border-b border-[#edf1e9] p-3.5">
        <div className="relative h-[64px] w-[64px] shrink-0 overflow-hidden rounded-full border-2 border-[#d8efb9] bg-[#f7fceb]">
          {vehicle.image && (
            <Image
              src={vehicle.image}
              alt={vehicle.imageAlt || vehicle.seater}
              fill
              sizes="70px"
              className="object-contain p-1"
            />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-[16px] font-extrabold text-[#171d25]">
            {vehicle.seater}
          </h3>
          <p className="text-[11px] text-[#24282e]">{vehicle.type}</p>
        </div>

        <div className="text-right">
          <p className="text-[25px] font-extrabold leading-none text-[#188A31]">
            ₹{vehicle.price}
          </p>
          <span className="text-[11px] font-semibold text-[#188A31]">/KM</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 p-3.5">
        <BookNowButton />
      </div>
    </motion.div>
  );
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function PriceBookingCharges({ content }: PricesChargesProps) {
  /* ----------------------------------------------------------
     CMS data with fallbacks
  ---------------------------------------------------------- */
  const eyebrow = content?.eyebrow || "PRICES & CHARGES";
  const title = content?.title || "Prices &";
  const titleHighlight = content?.titleHighlight || "";
  const subtitle =
    content?.subtitle || "Tempo Traveller Price Details!";
  const description =
    content?.description ||
    "Hire Tempo Traveller in Delhi for every occasion – weddings, pilgrimage trips, corporate events, tours, and Delhi Darshan. Comfortable, affordable travel for groups of all sizes.";

  const illustration =
    content?.illustration || "/images/ourtrustedpartner/1.png";

  const col1Header = content?.col1Header || "TEMPO\nTRAVELLER";
  const col2Header = content?.col2Header || "START FROM\nPRICE/KM";
  const col3Header = content?.col3Header || "BOOK\nNOW";

  const vehicles: PriceRow[] =
    Array.isArray(content?.rows) && content.rows.length > 0
      ? content.rows.map((r, i: number) => ({
          id: i + 1,
          seater: r.seats || r.seater || "",
          model: r.subLabel || "Tempo Traveller",
          type: r.subLabel || "Tempo Traveller",
          price: String(r.price ?? "").replace(/^₹\s*/, ""),
          image: r.image || "/images/downloadapp/forceurbania.png",
          imageAlt: getCmsImageAlt(r, r.seats || r.seater || "Vehicle"),
        }))
      : FALLBACK_VEHICLES;

  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        bg-white
        py-8
        sm:py-10
        md:py-12
        lg:py-14
        xl:py-16
        2xl:py-20
      "
    >
      {/* GREEN BACKGROUND GLOWS */}
      <div className="pointer-events-none absolute left-[8%] top-[20%] h-[300px] w-[300px] rounded-full bg-[#03C35E]/5 blur-3xl sm:h-[400px] sm:w-[400px] lg:h-[550px] lg:w-[550px]" />
      <div className="pointer-events-none absolute bottom-[10%] right-[5%] h-[250px] w-[250px] rounded-full bg-[#03C35E]/5 blur-3xl sm:h-[350px] sm:w-[350px] lg:h-[500px] lg:w-[500px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 min-[430px]:px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-0">
        {/* =========================================================
            HEADER
        ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="
            relative
            grid
            min-h-[330px]
            grid-cols-1
            items-center
            overflow-hidden
            px-5
            pb-4
            pt-7
            sm:min-h-[350px]
            sm:px-8
            md:min-h-[365px]
            md:px-10
            lg:min-h-[390px]
            lg:grid-cols-[1.05fr_0.95fr]
            lg:px-12
            xl:min-h-[410px]
            xl:px-16
          "
        >
          {/* BACKGROUND IMAGE */}
          <div className="absolute inset-0 z-0">
            <Image
              src={illustration}
              alt={getCmsImageAlt(content, "Prices & Charges background")}
              fill
              sizes="100vw"
              className="object-contain object-right lg:object-right"
              priority
            />
          </div>

          {/* LEFT HEADER CONTENT */}
          <div
            className="
              relative
              z-10
              mx-auto
              flex
              w-full
              max-w-[650px]
              flex-col
              items-start
              text-left
              lg:mx-0
              lg:items-start
              lg:pr-4
            "
          >
            {/* EYEBROW */}
            <div
              className="
                mb-2.5
                flex
                w-full
                items-center
                justify-start
                gap-1.5
                min-[375px]:mb-3
                min-[375px]:gap-2
                min-[430px]:mb-3.5
                min-[430px]:gap-2.5
                sm:mb-4
                sm:gap-3
                md:gap-3.5
                lg:gap-4
              "
            >
              <span className="block h-px w-4 shrink-0 bg-gray-400/60 min-[375px]:w-5 min-[430px]:w-6 sm:w-7 md:w-9 lg:w-11 xl:w-12 2xl:w-14" />
              <span
                className="
                  whitespace-nowrap
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.15em]
                  text-[#03C35E]
                  xs:text-[10px]
                  sm:text-[10px]
                  sm:tracking-[0.2em]
                  md:text-[11px]
                  lg:text-[12px]
                  lg:tracking-[0.25em]
                  xl:text-[13px]
                "
              >
                {eyebrow}
              </span>
              <span className="block h-px w-4 shrink-0 bg-gray-400/60 min-[375px]:w-5 min-[430px]:w-6 sm:w-7 md:w-9 lg:w-11 xl:w-12 2xl:w-14" />
            </div>

            {/* MAIN HEADING */}
            <h1
              className="
                max-w-full
                text-[21px]
                xs:text-[23px]
                sm:text-[27px]
                md:text-[29px]
                font-extrabold
                leading-[1]
                tracking-[-0.04em]
                text-[#142236]
              "
            >
              {title}{" "}
              <span className="text-[#188A31]">{titleHighlight}</span>
            </h1>

            {/* SUB HEADING */}
            <p
              className="
                mt-3
                font-serif
                text-[21px]
                italic
                leading-tight
                text-[#03C35E]
                xs:text-[23px]
                sm:text-[27px]
                md:text-[29px]
              "
            >
              {subtitle}
            </p>

            {/* DESCRIPTION */}
            <div
              className="
                mt-5
                max-w-[590px]
                space-y-3
                text-[10px]
                leading-[1.75]
                text-[#303944]
                xs:space-y-4
                xs:text-[11px]
                sm:text-[11px]
                md:text-xs
                lg:text-sm
                xl:text-base
              "
            >
              <CmsRichText html={description} />
            </div>
          </div>

          {/* RIGHT SIDE — empty for grid alignment */}
          <div className="relative hidden w-full items-center justify-center lg:flex lg:justify-end" />
        </motion.div>

        {/* =========================================================
            PRICING TABLE
        ========================================================= */}
        <div
          className="
            relative
            z-20
            mx-3
            mb-6
            overflow-hidden
            rounded-[17px]
            border
            border-[#e1e8da]
            bg-white
            shadow-[0_3px_15px_rgba(0,0,0,0.06)]
            sm:mx-5
            sm:mb-7
            md:mx-6
            lg:mx-7
            xl:mx-10
          "
        >
          {/* TABLE HEADER */}
          <div
            className="
              hidden
              min-h-[70px]
              grid-cols-[1.35fr_0.95fr_0.95fr]
              items-stretch
              bg-[#F7941E]
              sm:grid
            "
          >
            {/* HEADER 1 */}
            <div className="flex items-center gap-3 border-r border-white/20 px-4 sm:px-5 md:px-6">
              <FaBus className="text-[24px] text-white md:text-[26px]" />
              <span className="whitespace-pre-line text-[11px] font-extrabold uppercase leading-[1.35] text-white sm:text-xs md:text-[13px]">
                {col1Header}
              </span>
            </div>

            {/* HEADER 2 */}
            <div className="flex items-center gap-3 border-r border-white/20 px-4 sm:px-5 md:px-6">
              <FaTag className="text-[23px] text-white md:text-[25px]" />
              <span className="whitespace-pre-line text-[11px] font-extrabold uppercase leading-[1.35] text-white sm:text-xs md:text-[13px]">
                {col2Header}
              </span>
            </div>

            {/* HEADER 3 */}
            <div className="flex items-center gap-3 px-4 sm:px-5 md:px-6">
              <FaCalendarAlt className="text-[23px] text-white md:text-[25px]" />
              <span className="whitespace-pre-line text-[11px] font-extrabold uppercase leading-[1.35] text-white sm:text-xs md:text-[13px]">
                {col3Header}
              </span>
            </div>
          </div>

          {/* DESKTOP/TABLET ROWS */}
          {vehicles.map((vehicle, index) => (
            <PricingRow key={vehicle.id} vehicle={vehicle} index={index} />
          ))}

          {/* MOBILE HEADER */}
          <div className="flex items-center justify-between bg-[#F7941E] px-4 py-3 sm:hidden">
            <div className="flex items-center gap-2">
              <FaBus className="text-xl text-white" />
              <span className="text-[12px] font-extrabold uppercase text-white">
                {col1Header.replace(/\n/g, " ")}
              </span>
            </div>
            <FaCalendarAlt className="text-lg text-white" />
          </div>

          {/* MOBILE CARDS */}
          <div className="space-y-3 bg-[#fafcf8] p-3 sm:hidden">
            {vehicles.map((vehicle, index) => (
              <MobilePricingCard
                key={vehicle.id}
                vehicle={vehicle}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
// // components/vehicles/cars-suvs/delhi/ui/VehicleRentalServiceInIndia.tsx

"use client";
import CmsRichText from "@/app/components/shared/CmsRichText";


import type { VehicleSectionContent } from "@/app/components/vehicles/types";import React from "react";
import { motion } from "framer-motion";
import IndiaMap from "./Map";
import ServiceCard from "./ServiceCard";

interface Props {
  content?: VehicleSectionContent;
}

export default function VehicleRentalServiceInIndia({ content }: Props) {
  const eyebrow = content?.eyebrow || "Our Network";
  const title = content?.title || "INDIA";
  const titleHighlight = content?.titleHighlight || "";
  const subtitle =
    content?.subtitle || "Explore our presence across India";
  const description =
    content?.description ||
    "We take pride in delivering comfortable rides, on-time service and memorable journeys for every customer.";

  return (
    <>
      <section className="relative w-full overflow-hidden bg-white py-10 sm:py-12 md:py-14 lg:py-16 xl:py-[70px]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[15%] bg-gradient-to-b from-transparent via-white/70 to-white sm:h-[12%] md:h-[10%] lg:h-[8%]" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-3 min-[375px]:px-4 min-[430px]:px-5 sm:px-6 md:px-8 lg:px-9 xl:px-10 2xl:px-12">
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
                {title}{" "}
                <span className="text-[#188A31]">
                  <br /> {titleHighlight}
                </span>
              </h2>

              <p className="mt-2 font-serif text-[21px] italic leading-tight text-[#03C35E] sm:text-[27px] md:text-[29px]">
                {subtitle}
              </p>

              <div className="mt-4 max-w-[620px] space-y-3 text-[10px] leading-[1.7] text-[#303944] min-[375px]:text-[10.5px] min-[430px]:text-[11px] sm:mt-5 sm:text-[11px] md:text-xs lg:text-sm xl:text-base">
                <CmsRichText html={description} />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 w-full">
          <div className="w-full">
            <div className="w-full">
              <motion.div
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65 }}
                viewport={{ once: true }}
                className="w-full"
              >
                <div className="w-full">
                  <div className="h-[300px] w-full sm:h-[340px] md:h-[380px] lg:h-[420px] xl:h-[450px] 2xl:h-[800px]">
                    <IndiaMap />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <ServiceCard content={content} />
    </>
  );
}

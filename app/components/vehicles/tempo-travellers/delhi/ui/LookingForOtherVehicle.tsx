// // components/vehicles/cars-suvs/delhi/ui/LookingForOtherVehicle.tsx
"use client";
import CmsRichText from "@/app/components/shared/CmsRichText";

import type { VehicleSectionContent } from "@/app/components/vehicles/types";import { getCmsImageAlt } from "@/app/lib/cms-image-alt";

import { motion } from "framer-motion";
import Image from "next/image";
import { ServicesInVariousCitiesPlacement } from "@/app/components/vehicles/ServicesInVariousCities";

const FALLBACK_VEHICLES = [
  { name: "Tempo Traveller", size: "9 to 26 Seater", image: "/images/vehiclerentalserviceinindia/IndiaGate.webp" },
  { name: "Maharaja Tempo Traveller", size: "9 to 20 Seater", image: "/images/vehiclerentalserviceinindia/Gurugram.webp" },
  { name: "Urbania", size: "9 to 17 Seater", image: "/images/vehiclerentalserviceinindia/GatewayOfIndia.webp" },
  { name: "Mini Bus", size: "19 to 35 Seater", image: "/images/vehiclerentalserviceinindia/Pune.webp" },
  { name: "Luxury Bus", size: "36 to 55 Seater", image: "/images/vehiclerentalserviceinindia/Pune.webp" },
  { name: "Semi / Sleeper Bus", size: "32 to 42 Seater", image: "/images/vehiclerentalserviceinindia/Pune.webp" },
  { name: "Volvo Bus", size: "41 to 55 Seater", image: "/images/vehiclerentalserviceinindia/Pune.webp" },
  { name: "Bus With Washroom", size: "23 to 47 Seater", image: "/images/vehiclerentalserviceinindia/Pune.webp" },
  { name: "Luxury Van", size: "07 to 10 Seater", image: "/images/vehiclerentalserviceinindia/Pune.webp" },
  { name: "Luxury Car/Suv", size: "07 Seater", image: "/images/vehiclerentalserviceinindia/Pune.webp" },
];

interface Props {
  content?: VehicleSectionContent;
}

export default function LookingForOtherVehicle({ content }: Props) {
  const eyebrow = content?.eyebrow || "Looking for other Vehicle?";
  const title = content?.title || "MEET OUR";
  const titleHighlight = content?.titleHighlight || "";
  const subtitle =
    content?.subtitle || "Widest & Finest Range of Vehicles";
  const description =
    content?.description || "in Delhi, Noida, Gurugram & Ghaziabad!";

  const vehicle =
    Array.isArray(content?.vehicles) && content.vehicles.length > 0
      ? content.vehicles.map((v, i: number) => ({
          name: v.title || v.name || "",
          size: v.seats || v.size || "",
          image:
            v.image ||
            FALLBACK_VEHICLES[i]?.image ||
            "/images/vehiclerentalserviceinindia/Pune.webp",
        }))
      : FALLBACK_VEHICLES;

  return (
    <section className="relative w-full overflow-hidden bg-white py-10 sm:py-12 md:py-14 lg:py-16 xl:py-20">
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

            <h2 className="text-[21px] xs:text-[23px] sm:text-[27px] md:text-[29px] font-extrabold leading-[1] tracking-[-0.04em] text-[#142236]">
              {title} <span className="text-[#188A31]">{titleHighlight}</span>
            </h2>

            <p className="mt-3 font-serif text-[21px] italic leading-tight text-[#03C35E] xs:text-[23px] sm:text-[27px] md:text-[29px]">
              {subtitle}
            </p>

            <div className="mt-5 max-w-[590px] space-y-3 text-[10px] leading-[1.75] text-[#303944] xs:space-y-4 xs:text-[11px] sm:text-[11px] md:text-xs lg:text-sm xl:text-base">
              <CmsRichText html={description} />
            </div>
          </div>

          <div className="relative hidden w-full items-center justify-center lg:flex lg:justify-end" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid w-full grid-cols-2 gap-x-3 gap-y-9 min-[375px]:gap-x-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-10 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-10 xl:grid-cols-5 xl:gap-x-9 xl:gap-y-12 2xl:gap-x-10 2xl:gap-y-14"
        >
          {vehicle.map((vehicleItem, index: number) => (
            <motion.div
              key={vehicleItem.name || index}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative mx-auto aspect-[4/3] w-full max-w-[330px] min-[375px]:max-w-[345px] min-[425px]:max-w-[360px] sm:max-w-[340px] md:max-w-full lg:max-w-[390px] xl:max-w-[420px] 2xl:max-w-[440px]"
            >
              <div className="absolute left-0 top-0 right-4 bottom-4 flex items-start rounded-2xl bg-white px-3 py-3 shadow-sm min-[375px]:right-5 min-[375px]:bottom-5 min-[375px]:px-4 min-[375px]:py-3.5 min-[425px]:right-5 min-[425px]:bottom-5 min-[425px]:px-4 sm:right-5 sm:bottom-5 sm:px-4 sm:py-3 md:right-4 md:bottom-4 md:px-3 md:py-2.5 lg:right-6 lg:bottom-6 xl:right-7 xl:bottom-7 xl:px-5 xl:py-4">
                <p className="min-w-0 truncate text-left text-[9px] font-bold text-[#142236] min-[375px]:text-[9.5px] min-[425px]:text-[10px] sm:text-[10.5px] md:text-[9px] lg:text-[11px] xl:text-xs 2xl:text-sm">
                  {vehicleItem.name}, <br /> {vehicleItem.size}
                </p>
              </div>

              <div className="absolute left-6 top-12 right-0 bottom-0 overflow-hidden rounded-2xl shadow-md transition-shadow duration-300 group-hover:shadow-xl min-[375px]:left-7 min-[375px]:top-13 min-[425px]:left-8 min-[425px]:top-14 sm:left-6 sm:top-12 md:left-5 md:top-11 lg:left-7 lg:top-13 xl:left-13 xl:top-14">
                <div className="relative h-full w-full overflow-hidden rounded-2xl bg-white">
                  <Image
                    src={vehicleItem.image}
                    alt={getCmsImageAlt(vehicleItem, `${vehicleItem.name}, ${vehicleItem.size}`)}
                    fill
                    sizes="(max-width: 639px) 85vw, (max-width: 767px) 42vw, (max-width: 1023px) 28vw, (max-width: 1279px) 20vw, (max-width: 1535px) 18vw, 16vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={index < 2}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
      <ServicesInVariousCitiesPlacement />
    </section>
  );
}

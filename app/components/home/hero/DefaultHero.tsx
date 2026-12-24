"use client";

import QuickCallForm from "../../shared/QuickCallForm";
import Image from "next/image";
import CmsRichText from "@/app/components/shared/CmsRichText";
import type { VehicleQuickCallContent } from "@/app/components/vehicles/types";

interface HeroContent {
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
  quickcall?: VehicleQuickCallContent;
}

export default function DefaultHero({ content }: { content?: HeroContent }) {
  const eyebrow = content?.eyebrow || "Urban Cruise bus & car rental";
  const title = content?.title || "No. 1 Vehicle Rental service";
  const titleHighlight = content?.titleHighlight || "";
  const description =
    content?.description ||
    "Urban Cruise offers reliable car, luxury, tempo traveller, and bus rentals with professional drivers, transparent pricing, and 24/7 support across India.";
  const backgroundImage =
    content?.backgroundImage || "/images/hero/herobg.webp";
  const vehiclesImage =
    content?.vehiclesImage || "/images/hero/3 images.webp";

  const bgImageAlt =
    content?.backgroundImageAlt?.trim() || `${title} - Urban Cruise`;
  const vehiclesImageAlt =
    content?.vehiclesImageAlt?.trim() ||
    "Premium cars and buses available for rental";

  return (
    <section className="relative w-full bg-white">
      <div className="relative w-full overflow-hidden aspect-[3/4] xs:aspect-[4/5] sm:aspect-[16/12] md:aspect-[16/10] lg:aspect-[16/9] xl:aspect-[21/10]">
        <Image
          src={backgroundImage}
          alt={bgImageAlt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[30%] bg-gradient-to-b from-transparent via-white/70 to-white sm:h-[28%] md:h-[26%] lg:h-[24%] xl:h-[22%]" />

        <div className="absolute left-1/2 -translate-x-1/2 z-20 w-full max-w-6xl mx-auto flex flex-col items-center text-center px-4 sm:px-6 lg:px-8 top-[18%] xs:top-[19%] sm:top-[21%] md:top-[20%] lg:top-[19%] xl:top-[20%]">
          <div className="flex items-center justify-center gap-1.5 xs:gap-2 sm:gap-2.5 md:gap-3 mb-1 xs:mb-1.5 sm:mb-2 md:mb-2.5">
            <span className="hidden sm:block w-6 md:w-8 lg:w-10 h-px bg-gray-400/60" />
            <span className="text-[8px] xs:text-[9px] sm:text-[9px] md:text-[10px] lg:text-[11px] xl:text-[15px] tracking-[0.15em] font-bold text-[#03C35E] uppercase whitespace-nowrap">
              {eyebrow}
            </span>
            <span className="hidden sm:block w-6 md:w-8 lg:w-10 h-px bg-gray-400/60" />
          </div>

          <h1 className="max-w-4xl sm:max-w-5xl md:max-w-5xl lg:max-w-6xl text-center text-[24px] xs:text-[26px] sm:text-[28px] md:text-[32px] lg:text-[42px] xl:text-[50px] 2xl:text-[58px] leading-[1.06] font-extrabold tracking-[-0.02em] text-[#142236] px-2">
            {title}
            <br />
            <span className="text-[#03C35E]">{titleHighlight}</span>
          </h1>

          <CmsRichText
            html={description}
            className="max-w-md sm:max-w-xl md:max-w-2xl mt-1.5 px-3 text-[10px] sm:text-[11px] md:text-xs lg:text-sm xl:text-base leading-relaxed font-medium text-gray-600"
          />
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 z-20 w-full flex items-center justify-center px-2 sm:px-4 top-[52%] xs:top-[51%] sm:top-[30%] md:top-[26%] lg:top-[36%] xl:top-[34%]">
          <div className="relative w-full mx-auto max-w-[400px] sm:max-w-[560px] md:max-w-[700px] lg:max-w-[820px] xl:max-w-[960px] 2xl:max-w-[1080px] aspect-[1080/520] scale-[1.15] sm:scale-[1.12] md:scale-[1.12] lg:scale-[1.1] xl:scale-[1.1] 2xl:scale-[1.08]">
            <Image
              src={vehiclesImage}
              alt={vehiclesImageAlt}
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1080px"
              className="object-contain"
            />
          </div>
        </div>
      </div>

      <div className="relative z-30 -mt-5 sm:-mt-6 md:-mt-10 lg:-mt-24 xl:-mt-18">
        <div className="w-full max-w-[700px] mx-auto px-3 sm:px-5 md:px-6">
          <QuickCallForm content={content?.quickcall} />
        </div>
      </div>

      <div className="h-6 sm:h-8 md:h-10 lg:h-12 xl:h-14 bg-white" />
    </section>
  );
}
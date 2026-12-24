
import Image from "next/image";
import CmsRichText from "@/app/components/shared/CmsRichText";

export interface HeroProps {
  content?: {
    eyebrow?: string;
    title?: string;
    titleHighlight?: string;
    description?: string;
    backgroundImage?: string;
    backgroundImageAlt?: string;
    vehiclesImage?: string;
    vehiclesImageAlt?: string;
  };
}

export default function Hero({ content }: HeroProps) {
  const eyebrow =
    content?.eyebrow?.trim() || "Urban Cruise bus & car rental";

  const title = content?.title?.trim() || "About Urban Cruise";

  const titleHighlight =
    content?.titleHighlight?.trim() || "Your trusted travel partner";

  const description =
    content?.description?.trim() ||
    "Urban Cruise provides premium car, tempo traveller, and bus rentals in Delhi NCR, with well-maintained vehicles, professional drivers, and transparent pricing for every journey.";

  const bgImage =
    content?.backgroundImage?.trim() || "/images/hero/herobg.webp";

  const vehiclesImage =
    content?.vehiclesImage?.trim() || "/images/hero/3 images.webp";

  const bgImageAlt =
    content?.backgroundImageAlt?.trim() || "About Urban Cruise";

  const vehiclesImageAlt =
    content?.vehiclesImageAlt?.trim() ||
    "Premium cars and buses available for rental in Delhi";

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Hero Background */}
      <div className="relative isolate w-full h-[620px] xs:h-[660px] sm:h-[680px] md:h-[700px] lg:h-[680px] xl:h-[720px]">

        <Image
          src={bgImage}
          alt={bgImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Background Overlay */}
        <div className="absolute inset-0 bg-white/10" />

        {/* Bottom Gradient */}
        <div className="absolute inset-x-0 bottom-0 z-10 h-[35%] bg-gradient-to-b from-transparent via-white/80 to-white" />

        {/* Hero Content */}
        <div className="absolute inset-x-0 top-[13%] sm:top-[14%] md:top-[13%] lg:top-[12%] z-20 mx-auto flex w-full max-w-6xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">

          {/* Eyebrow */}
          <div className="mb-3 flex items-center justify-center gap-3 sm:mb-4">
            <span className="hidden h-px w-8 bg-gray-400/60 sm:block" />

            <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#03C35E] sm:text-xs md:text-sm">
              {eyebrow}
            </span>

            <span className="hidden h-px w-8 bg-gray-400/60 sm:block" />
          </div>

          {/* Heading */}
          <h1 className="max-w-5xl px-2 text-[28px] font-extrabold leading-[1.08] tracking-tight text-[#142236] xs:text-[32px] sm:text-[38px] md:text-[46px] lg:text-[54px] xl:text-[62px]">
            {title}
            <br />
            <span className="text-[#03C35E]">
              {titleHighlight}
            </span>
          </h1>

          {/* Description */}
          <CmsRichText
            html={description}
            className="mt-4 max-w-2xl px-2 text-[12px] font-medium leading-relaxed text-gray-600 sm:mt-5 sm:text-sm md:text-base"
          />
        </div>

        {/* Vehicles Image */}
        <div className="absolute inset-x-0 top-[48%] z-20 flex justify-center px-3 sm:top-[43%] md:top-[40%] lg:top-[39%] xl:top-[38%]">

          <div className="relative mx-auto aspect-[1080/520] w-full max-w-[420px] xs:max-w-[480px] sm:max-w-[650px] md:max-w-[780px] lg:max-w-[920px] xl:max-w-[1050px]">

            <Image
              src={vehiclesImage}
              alt={vehiclesImageAlt}
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1050px"
              className="object-contain"
            />

          </div>
        </div>
      </div>

      {/* Bottom Spacing */}
      <div className="h-4 bg-white sm:h-6 md:h-8 lg:h-10" />
    </section>
  );
}

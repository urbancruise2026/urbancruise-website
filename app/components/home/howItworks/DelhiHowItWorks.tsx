"use client";

import Image from "next/image";
import type { HowItWorksSelectorProps } from "../../HowItWorksSelector";
import CmsRichText from "@/app/components/shared/CmsRichText";

const GREEN = "#03C35E";
const ORANGE = "#F7941E";

// ============================================================
// STATIC FALLBACK (used when CMS content is missing)
// ============================================================
const FALLBACK = {
  eyebrow: "How It Works",
  title: "HOW IT",
  titleHighlight: "",
  subtitle: "Simple Steps, Smooth Journey",
  description:
    "Booking your perfect ride with Urban Cruise is simple and hassle-free. Just follow three easy steps to get started.",
  steps: [
    {
      number: "01",
      title: "ENQUIRY",
      description:
        "Share your Travel Plan with us through Call, Email, WhatsApp, or Request a Quote",
      image: "/images/howitworks/1st.webp",
      color: GREEN,
    },
    {
      number: "02",
      title: "SELECT VEHICLE",
      description:
        "Our Team will provide Best Suitable Vehicle Options with Best Value Pricing.",
      image: "/images/howitworks/2nd.webp",
      color: ORANGE,
    },
    {
      number: "03",
      title: "BOOK VEHICLE",
      description:
        "Book our Economy to Royal Quality Vehicles on Rent & Enjoy a memorable journey.",
      image: "/images/howitworks/3rd.webp",
      color: GREEN,
    },
  ],
};

// ============================================================
// COMPONENT
// ============================================================
export default function DelhiHowItWorks({ content }: HowItWorksSelectorProps) {
  const merged = {
    eyebrow: content?.eyebrow ?? FALLBACK.eyebrow,
    title: content?.title ?? FALLBACK.title,
    subtitle: content?.subtitle ?? FALLBACK.subtitle,
    description: content?.description ?? FALLBACK.description,
    steps:
      Array.isArray(content?.steps) && content!.steps!.length > 0
        ? content!.steps!.map((s, i) => ({
            number: s.number || String(i + 1).padStart(2, "0"),
            title: s.title || "",
            description: s.description || "",
            image: s.image || FALLBACK.steps[i % FALLBACK.steps.length].image,
            color: s.color || (i % 2 === 0 ? GREEN : ORANGE),
          }))
        : FALLBACK.steps,
  };

  return (
    <section className="relative w-full overflow-hidden bg-white py-1 xs:py-1 sm:py-3 md:py-7 lg:py-11 xl:py-15">
      {/* TOP FADE */}
      <div
        className="
          pointer-events-none
          absolute
          inset-x-0
          top-0
          z-[1]
          h-10
          xs:h-12
          sm:h-14
          md:h-16
          lg:h-20
          bg-gradient-to-b
          from-white
          via-white/60
          to-transparent
        "
      />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 xs:px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
        {/* HEADER */}
        <div className="mb-14 w-full max-w-[650px] text-left sm:mb-16 md:mb-20">
          <div className="mb-2 flex w-full items-center justify-start gap-1.5 xs:gap-2 sm:gap-2.5 md:gap-3">
            <span className="block h-px w-6 bg-gray-400/60 sm:w-8 md:w-10 lg:w-12" />
            <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.15em] text-[#03C35E] xs:text-[10px] sm:text-[10px] sm:tracking-[0.2em] md:text-[11px] lg:text-[12px] lg:tracking-[0.25em] xl:text-[13px]">
              {merged.eyebrow}
            </span>
            <span className="block h-px w-6 bg-gray-400/60 sm:w-8 md:w-10 lg:w-12" />
          </div>

          <h2 className="text-[21px] xs:text-[23px] sm:text-[27px] md:text-[29px] font-extrabold leading-[1] tracking-[-0.04em] text-[#142236]">
            {merged.title}{" "}
            <span className="text-[#188A31]">
              {merged.subtitle && ""}
              {merged.title === "HOW IT" ? "WORKS" : ""}
            </span>
          </h2>

          {merged.subtitle && (
            <p className="mt-2 font-serif text-[21px] italic leading-tight text-[#03C35E] xs:text-[23px] sm:text-[27px] md:text-[29px]">
              {merged.subtitle}
            </p>
          )}

          {merged.description && (
            <div className="mt-5 max-w-[590px] space-y-3 text-[10px] leading-[1.75] text-[#303944] xs:space-y-4 xs:text-[11px] sm:text-[11px] md:text-xs lg:text-sm xl:text-base">
              <p>{merged.description}</p>
            </div>
          )}
        </div>

        {/* STEPS WRAPPER */}
        <div className="relative pt-10 md:pt-12 h-full md:h-[29.5rem]">
          {/* WAVE CONNECTOR */}
          <svg
            className="pointer-events-none absolute left-0 right-0 top-0 z-10 hidden h-[70px] w-full md:block"
            viewBox="0 0 1320 70"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="wavyConnectorGradient"
                x1="0"
                y1="0"
                x2="1320"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stopColor={GREEN} />
                <stop offset="27%" stopColor={GREEN} />
                <stop offset="31%" stopColor={GREEN} />
                <stop offset="36%" stopColor={ORANGE} />
                <stop offset="64%" stopColor={ORANGE} />
                <stop offset="69%" stopColor={GREEN} />
                <stop offset="73%" stopColor={GREEN} />
                <stop offset="100%" stopColor={GREEN} />
              </linearGradient>
            </defs>
            <path
              d="
                M 0 70
                C 75 50, 125 4, 220 4
                C 315 4, 350 44, 440 44
                C 530 44, 565 4, 660 4
                C 755 4, 790 44, 880 44
                C 970 44, 1005 4, 1100 4
                C 1195 4, 1245 50, 1320 70
              "
              fill="none"
              stroke="url(#wavyConnectorGradient)"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* CARDS */}
          <div className="relative z-0 bottom-18 grid grid-cols-1 gap-14 md:grid-cols-3 md:gap-8 lg:gap-9 xl:gap-10">
            {merged.steps.map((step, index) => (
              <div
                key={`${step.number}-${index}`}
                className="group relative flex flex-col items-center"
              >
                {/* NUMBER BADGE */}
                <div
                  className="relative z-30 mb-[-28px] flex h-[60px] w-[60px] items-center justify-center rounded-full border-[5px] border-white text-[20px] font-black text-white shadow-md transition-transform duration-300 group-hover:scale-105 sm:h-[80px] sm:w-[80px] sm:text-[22px]"
                  style={{
                    backgroundColor: step.color,
                    boxShadow: `0 6px 14px ${step.color}66`,
                  }}
                >
                  {step.number}
                </div>

                {/* CARD */}
                <div
                  className="relative flex w-full flex-col items-center overflow-visible rounded-[3rem] bg-white px-5 pb-7 pt-12 text-center shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] sm:px-6"
                  style={{ borderBottom: `4px solid ${step.color}` }}
                >
                  <h3
                    className="mb-4 text-[18px] font-black uppercase tracking-[-0.02em] sm:text-[20px] lg:text-[22px]"
                    style={{ color: step.color }}
                  >
                    {step.title}
                  </h3>

                  <div className="relative mx-auto mb-5 flex h-[190px] w-full items-center justify-center sm:h-[210px] md:h-[195px] lg:h-[215px]">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 768px) 80vw, (max-width: 1024px) 30vw, (max-width: 1280px) 25vw, 400px"
                      className="relative z-10 object-contain transition-transform duration-500 group-hover:scale-105"
                      priority={index === 0}
                    />
                  </div>

                  <CmsRichText
                    html={step.description}
                    className="mx-auto mt-auto max-w-[280px] text-[14px] font-medium leading-[1.55] text-[#4B5563] sm:text-[15px] lg:text-[16px]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
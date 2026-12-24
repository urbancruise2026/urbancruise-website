"use client";

import CmsRichText from "@/app/components/shared/CmsRichText";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaStar,
  FaMapMarkerAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import type {
  TestimonialsContent,
  TestimonialsProps,
  TestimonialItem,
} from "@/app/components/TestimonialSelector";


const FALLBACK_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: "Priya Mehta",
    location: "Gurugram",
    message:
      "Booked an SUV for a family trip. The comfort and space were excellent. Will definitely book again with Urban Cruise.",
    avatar: "/images/testimonials/1.jpg",
    avatarAlt: "Priya Mehta - Urban Cruise customer testimonial",
    videoId: "mOvg5tm_azM",
    rating: 5,
    accent: "green",
  },
  {
    id: 2,
    name: "Rohit Sharma",
    location: "New Delhi",
    message:
      "Urban Cruise made our trip super smooth! The car was clean, well-maintained and the driver was polite and professional. Highly recommended!",
    avatar: "/images/testimonials/2.jpg",
    avatarAlt: "Rohit Sharma - Urban Cruise customer testimonial",
    videoId: "mOvg5tm_azM",
    rating: 5,
    accent: "green",
  },
  {
    id: 3,
    name: "Ankit Verma",
    location: "Noida",
    message:
      "On-time pickup, transparent pricing and great customer support. Overall a hassle-free and wonderful experience.",
    avatar: "/images/testimonials/3.jpg",
    avatarAlt: "Ankit Verma - Urban Cruise customer testimonial",
    videoId: "mOvg5tm_azM",
    rating: 5,
    accent: "orange",
  },
  {
    id: 4,
    name: "Neha Kapoor",
    location: "Delhi",
    message:
      "The vehicle was extremely clean and comfortable. The driver was professional and arrived exactly on time.",
    avatar: "/images/testimonials/4.jpg",
    avatarAlt: "Neha Kapoor - Urban Cruise customer testimonial",
    videoId: "mOvg5tm_azM",
    rating: 5,
    accent: "green",
  },
  {
    id: 5,
    name: "Amit Singh",
    location: "Faridabad",
    message:
      "Excellent service from booking to drop-off. The entire family had a comfortable and enjoyable journey.",
    avatar: "/images/testimonials/5.jpg",
    avatarAlt: "Amit Singh - Urban Cruise customer testimonial",
    videoId: "mOvg5tm_azM",
    rating: 5,
    accent: "orange",
  },
];

function StarRating({ rating, size = 15 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center justify-center gap-[3px]">
      {Array.from({ length: 5 }).map((_, index) => (
        <FaStar
          key={index}
          style={{ fontSize: size }}
          className={index < rating ? "text-[#F7941E]" : "text-gray-300"}
        />
      ))}
    </div>
  );
}

function YouTubeVideo({
  videoId,
  className = "",
}: {
  videoId: string;
  className?: string;
}) {
  if (!videoId) return null;
  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1&fs=0`}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          minWidth: "100%",
          minHeight: "100%",
          width: "auto",
          height: "auto",
        }}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen={false}
      />
    </div>
  );
}

function Avatar({
  testimonial,
  large = false,
}: {
  testimonial: TestimonialItem;
  large?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-full border-[3px] border-white bg-[#edf3ed] shadow-[0_3px_12px_rgba(0,0,0,0.14)] ${
        large
          ? "h-[88px] w-[88px] sm:h-[94px] sm:w-[94px]"
          : "h-[65px] w-[65px] sm:h-[70px] sm:w-[70px]"
      }`}
    >
      {testimonial.videoId && (
        <YouTubeVideo videoId={testimonial.videoId} className="object-cover" />
      )}
      <div className="pointer-events-none absolute inset-0 z-10 bg-black/[0.08]" />
      {testimonial.avatar ? (
        <Image
          src={testimonial.avatar}
          alt={testimonial.avatarAlt || testimonial.name}
          fill
          sizes={large ? "94px" : "70px"}
          className="relative z-20 object-cover object-center"
        />
      ) : (
        <div className="relative z-20 flex h-full w-full items-center justify-center bg-gradient-to-br from-[#087F35] to-[#03C35E] text-xl font-bold text-white">
          {testimonial.name.charAt(0).toUpperCase()}
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[35%] bg-gradient-to-t from-black/[0.10] to-transparent" />
    </div>
  );
}

function SideTestimonialCard({
  testimonial,
  side,
  onClick,
}: {
  testimonial: TestimonialItem;
  side: "left" | "right";
  onClick: () => void;
}) {
  const isOrange = testimonial.accent === "orange";

  return (
    <motion.div
      initial={{ opacity: 0, x: side === "left" ? -30 : 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      onClick={onClick}
      className="group relative h-[265px] w-full cursor-pointer overflow-hidden rounded-[18px] border border-[#e7e7e7] bg-white/95 shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.12)] sm:h-[285px] lg:h-[270px] xl:h-[275px]"
    >
      <div
        className={`pointer-events-none absolute -bottom-16 -left-16 h-[150px] w-[150px] rounded-full blur-3xl ${
          isOrange ? "bg-[#F7941E]/[0.06]" : "bg-[#03C35E]/[0.06]"
        }`}
      />
      <div className="relative z-10 flex justify-center pt-4">
        <Avatar testimonial={testimonial} />
      </div>
      <div className="relative z-10 mt-2">
        <StarRating rating={testimonial.rating} size={14} />
      </div>
      <CmsRichText
        html={testimonial.message}
        className="relative z-10 mx-auto mt-3 line-clamp-5 max-w-[250px] break-words px-4 text-center text-[10.5px] font-medium leading-[1.55] text-[#303944] sm:text-[11px] sm:leading-[1.6] lg:text-[10.5px] xl:text-[11px]"
      />
      <div
        className={`mx-auto mt-2 h-[2px] w-[25px] ${
          isOrange ? "bg-[#F7941E]" : "bg-[#087F35]"
        }`}
      />
      <h4
        className={`relative z-10 mt-2 text-center text-[13px] font-extrabold ${
          isOrange ? "text-[#F7941E]" : "text-[#087F35]"
        }`}
      >
        {testimonial.name}
      </h4>
      <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-[#303944]">
        <FaMapMarkerAlt
          className={isOrange ? "text-[#F7941E]" : "text-[#087F35]"}
        />
        <span>{testimonial.location}</span>
      </div>
    </motion.div>
  );
}

function CenterTestimonialCard({
  testimonial,
}: {
  testimonial: TestimonialItem;
}) {
  const [isMessageExpanded, setIsMessageExpanded] = useState(false);

  return (
    <motion.div
      key={testimonial.id ?? testimonial.name}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45 }}
      className="relative z-30 mt-0 h-auto min-h-[285px] w-full overflow-visible rounded-[18px] border border-[#e7e7e7] bg-white shadow-[0_10px_35px_rgba(0,0,0,0.14)] sm:min-h-[305px] lg:min-h-[285px] xl:min-h-[290px]"
    >
      <div className="absolute inset-0 overflow-hidden rounded-[18px]">
        {testimonial.videoId && (
          <YouTubeVideo videoId={testimonial.videoId} className="object-cover" />
        )}
        <div className="absolute inset-0 bg-white/[0.55]" />
      </div>
      <div className="absolute right-0 top-0 z-20 flex h-[48px] w-[53%] items-center justify-center rounded-tr-[20px] rounded-bl-[20px] bg-gradient-to-r from-[#087F35] to-[#087F35]">
        <StarRating rating={testimonial.rating} size={20} />
      </div>
      <div className="absolute left-[20px] top-[18px] z-20">
        <span className="font-serif text-[65px] font-black leading-none text-[#087F35] opacity-95">
          &ldquo;
        </span>
      </div>
      <h3
        className="absolute left-[18px] top-[72px] z-20 w-[44%] break-words text-[11px] font-extrabold leading-tight text-[#087F35] sm:text-[12px] lg:left-[76px] lg:top-[28px] lg:w-auto lg:max-w-[calc(50%-123px)] lg:text-[14px]"
      >
        {testimonial.name}
      </h3>
      <div className="absolute left-1/2 top-0 z-50 -translate-x-1/2 -translate-y-1/2">
        <Avatar testimonial={testimonial} large />
      </div>
      <div className="relative z-20 flex min-h-[285px] flex-col items-center px-8 pt-[108px] sm:min-h-[305px] sm:pt-[108px] lg:min-h-[285px] lg:pt-[72px] xl:min-h-[290px]">
        <CmsRichText
          html={testimonial.message}
          className={`max-w-[315px] text-center text-[11px] font-medium leading-[1.55] text-[#303944] sm:text-[11.5px] sm:leading-[1.6] ${
            isMessageExpanded ? "" : "line-clamp-4"
          }`}
        />
        {(testimonial.link || testimonial.message.length > 120) && (
          testimonial.link ? (
            <a
              href={testimonial.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 text-[11px] font-bold text-[#087F35] underline underline-offset-2 hover:text-[#03C35E]"
            >
              Read more
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setIsMessageExpanded((expanded) => !expanded)}
              aria-expanded={isMessageExpanded}
              className="mt-1 text-[11px] font-bold text-[#087F35] underline underline-offset-2 hover:text-[#03C35E]"
            >
              {isMessageExpanded ? "Read less" : "Read more"}
            </button>
          )
        )}
        <div className="mt-3 h-[2px] w-[32px] bg-[#087F35]" />
        <div className="mt-2 flex items-center gap-1 text-[10px] text-[#303944] sm:text-[11px]">
          <FaMapMarkerAlt className="text-[#087F35]" />
          <span>{testimonial.location}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function GurugramTestimonials({ content }: TestimonialsProps) {
  const cms: TestimonialsContent = content || {};

  const eyebrow = cms.eyebrow || "What Our Customers Say";
  const title = cms.title || "REAL PEOPLE.";
  const titleLine2 = cms.titleLine2 || " ";
  const subtitle = cms.subtitle || "Hear from our happy customers";
  const description =
    cms.description ||
    "We take pride in delivering comfortable rides, on-time service and memorable journeys for every customer.";

  const testimonials: TestimonialItem[] =
    cms.items && cms.items.length > 0 ? cms.items : FALLBACK_TESTIMONIALS;

  const [activeIndex, setActiveIndex] = useState(testimonials.length > 1 ? 1 : 0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const total = testimonials.length;

  useEffect(() => {
    const resetId = window.setTimeout(
      () => setActiveIndex(total > 1 ? 1 : 0),
      0,
    );
    return () => window.clearTimeout(resetId);
  }, [total]);

  const previous = useCallback(() => {
    setIsAutoPlaying(false);
    setActiveIndex((current) => (current === 0 ? total - 1 : current - 1));
    setTimeout(() => setIsAutoPlaying(true), 5000);
  }, [total]);

  const next = useCallback(() => {
    setIsAutoPlaying(false);
    setActiveIndex((current) => (current === total - 1 ? 0 : current + 1));
    setTimeout(() => setIsAutoPlaying(true), 5000);
  }, [total]);

  const getPreviousIndex = useCallback(
    () => (activeIndex === 0 ? total - 1 : activeIndex - 1),
    [activeIndex, total]
  );
  const getNextIndex = useCallback(
    () => (activeIndex === total - 1 ? 0 : activeIndex + 1),
    [activeIndex, total]
  );

  useEffect(() => {
    if (!isAutoPlaying || total <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current === total - 1 ? 0 : current + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, total]);

  const handleMouseEnter = useCallback(() => setIsAutoPlaying(false), []);
  const handleMouseLeave = useCallback(() => setIsAutoPlaying(true), []);

  const goToSlide = useCallback((index: number) => {
    setIsAutoPlaying(false);
    setActiveIndex(index);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  }, []);

  if (total === 0) return null;

  const active = testimonials[activeIndex];
  const prevTestimonial = testimonials[getPreviousIndex()];
  const nextTestimonial = testimonials[getNextIndex()];

  return (
    <section className="relative w-full overflow-hidden bg-white py-10 sm:py-12 md:py-14 lg:py-16 xl:pt-20 xl:pb-10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[7%] top-[60px] select-none font-serif text-[170px] font-black leading-none text-[#087F35]/[0.055]">
          &ldquo;
        </div>
        <div className="absolute right-[7%] top-[55px] rotate-180 select-none font-serif text-[170px] font-black leading-none text-[#F7941E]/[0.055]">
          &ldquo;
        </div>
      </div>

      <div
        className="relative z-10 mx-auto w-full max-w-[1440px] px-3 min-[375px]:px-4 min-[430px]:px-5 sm:px-6 md:px-8 lg:px-9 xl:px-10 2xl:px-12"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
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
                <br /> {titleLine2}
              </span>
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

        {total >= 3 && (
          <div className="relative hidden items-center lg:flex">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous testimonial"
              className="absolute left-[-22px] z-50 flex h-[45px] w-[45px] items-center justify-center rounded-full border border-[#dce8d8] bg-[#E8F3DF] text-[17px] text-[#087F35] shadow-sm transition-all duration-300 hover:scale-105 hover:bg-[#087F35] hover:text-white xl:left-[-32px]"
            >
              <FaChevronLeft />
            </button>
            <div className="grid w-full grid-cols-[1fr_1.35fr_1fr] items-center gap-0">
              <div className="relative z-10 mr-[-18px] pt-[10px]">
                <SideTestimonialCard
                  testimonial={prevTestimonial}
                  side="left"
                  onClick={previous}
                />
              </div>
              <div className="relative z-30">
                <AnimatePresence mode="wait">
                  <CenterTestimonialCard
                    key={active.id ?? active.name}
                    testimonial={active}
                  />
                </AnimatePresence>
              </div>
              <div className="relative z-10 ml-[-18px] pt-[10px]">
                <SideTestimonialCard
                  testimonial={nextTestimonial}
                  side="right"
                  onClick={next}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="absolute right-[-22px] z-50 flex h-[45px] w-[45px] items-center justify-center rounded-full bg-[#F7941E] text-white shadow-[0_5px_15px_rgba(247,148,30,0.25)] transition-all duration-300 hover:scale-105 hover:bg-[#E66F00] xl:right-[-32px]"
            >
              <FaChevronRight />
            </button>
          </div>
        )}

        {total >= 3 && (
          <div className="relative hidden items-center md:flex lg:hidden">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous testimonial"
              className="absolute left-[-12px] z-50 flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#dce8d8] bg-[#E8F3DF] text-[16px] text-[#087F35] shadow-sm"
            >
              <FaChevronLeft />
            </button>
            <div className="grid w-full grid-cols-[1fr_1.25fr_1fr] items-center gap-0">
              <div className="relative z-10 mr-[-10px] pt-[10px]">
                <SideTestimonialCard
                  testimonial={prevTestimonial}
                  side="left"
                  onClick={previous}
                />
              </div>
              <div className="relative z-30">
                <AnimatePresence mode="wait">
                  <CenterTestimonialCard
                    key={active.id ?? active.name}
                    testimonial={active}
                  />
                </AnimatePresence>
              </div>
              <div className="relative z-10 ml-[-10px] pt-[10px]">
                <SideTestimonialCard
                  testimonial={nextTestimonial}
                  side="right"
                  onClick={next}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="absolute right-[-12px] z-50 flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#F7941E] text-white shadow-[0_5px_15px_rgba(247,148,30,0.25)]"
            >
              <FaChevronRight />
            </button>
          </div>
        )}

        {total === 2 && (
          <div className="mx-auto hidden w-full max-w-[900px] grid-cols-2 gap-6 md:grid">
            {testimonials.map((testimonial) => (
              <CenterTestimonialCard
                key={testimonial.id ?? testimonial.name}
                testimonial={testimonial}
              />
            ))}
          </div>
        )}

        <div
          className={
            total >= 2
              ? "relative md:hidden"
              : "relative mx-auto w-full md:max-w-[520px]"
          }
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id ?? active.name}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.35 }}
            >
              <CenterTestimonialCard testimonial={active} />
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous testimonial"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#E8F3DF] text-[#087F35] shadow-sm"
            >
              <FaChevronLeft />
            </button>
            <div className="flex items-center gap-1.5">
              {testimonials.map((item, index) => (
                <button
                  key={item.id ?? item.name}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  className={`h-[7px] rounded-full transition-all duration-300 ${
                    index === activeIndex ? "w-[22px] bg-[#087F35]" : "w-[7px] bg-[#cfd8cf]"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#F7941E] text-white shadow-sm"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
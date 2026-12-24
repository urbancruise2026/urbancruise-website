"use client";

import Image from "next/image";
import {
  FaCheckCircle,
  FaMapMarkerAlt,
  FaRegCalendarAlt,
} from "react-icons/fa";
import StarRating from "./StarRating";
import type { Testimonial } from "./TestimonialsData";
import CmsRichText from "@/app/components/shared/CmsRichText";

interface TestimonialCardProps {
  item: Testimonial;
}

export default function TestimonialCard({ item }: TestimonialCardProps) {
  return (
    <article className="relative flex h-full min-h-[285px] flex-col overflow-visible rounded-[18px] border border-[#e7e7e7] bg-white shadow-[0_10px_35px_rgba(0,0,0,0.1)] transition-shadow duration-300 hover:shadow-[0_14px_35px_rgba(0,0,0,0.14)]">
      <div className="absolute right-0 top-0 z-10 flex h-[48px] w-[53%] items-center justify-center rounded-tr-[18px] rounded-bl-[18px] bg-[#087F35]">
        <StarRating rating={item.rating} />
      </div>

      <div className="absolute left-[20px] top-[18px] z-10 font-serif text-[65px] font-black leading-none text-[#087F35] opacity-95">
        &ldquo;
      </div>

      <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2">
        <Image
          src={item.avatar}
          alt={`${item.name} profile`}
          width={88}
          height={88}
          unoptimized
          loading="lazy"
          className="h-[70px] w-[70px] rounded-full border-[3px] border-white bg-[#edf3ed] object-cover shadow-[0_3px_12px_rgba(0,0,0,0.14)] sm:h-[78px] sm:w-[78px]"
        />
      </div>

      <h3 className="absolute left-[18px] top-[72px] z-20 w-[44%] break-words text-[11px] font-extrabold leading-tight text-[#087F35] sm:text-[12px]">
        {item.name}
      </h3>

      <span className="absolute right-4 top-[62px] z-20 inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-[#087F35]">
        <FaCheckCircle />
        Verified
      </span>

      <div className="relative z-10 flex flex-1 flex-col items-center px-6 pb-5 pt-[108px] sm:px-8">
        <div className="max-w-[360px] text-center text-[11px] font-medium leading-[1.6] text-[#303944] sm:text-[12px]">
          &ldquo;
          <CmsRichText html={item.content} className="inline" />
          &rdquo;
        </div>

        <div className="mt-3 h-[2px] w-[32px] bg-[#087F35]" />

        <div className="mt-2 flex items-center gap-1 text-[10px] text-[#303944] sm:text-[11px]">
          <FaMapMarkerAlt className="text-[#087F35]" />
          <span>{item.location}</span>
        </div>

        <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4">
          <span className="inline-flex max-w-full items-center gap-1 text-[10px] font-semibold text-gray-500">
            <FaRegCalendarAlt className="shrink-0 text-[9px]" />
            {item.date}
          </span>
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-[#03C35E]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#087F35]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#03C35E]" />
            <span className="break-words">{item.service}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
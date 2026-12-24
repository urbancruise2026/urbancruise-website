"use client";

import { useMemo, useState } from "react";
import { FaStar } from "react-icons/fa";
import TestimonialCard from "./TestimonialCard";
import CategoryFilter from "./CategoryFilter";
import Pagination from "./Pagination";
import { testimonials } from "./TestimonialsData";
import type { Testimonial } from "./TestimonialsData";
import type { TestimonialsSectionContent } from "../types";
import CmsRichText from "@/app/components/shared/CmsRichText";

const TESTIMONIALS_PER_PAGE = 6;

export default function TestimonialsSection({
  content,
}: {
  content?: TestimonialsSectionContent;
}) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const eyebrow = content?.eyebrow || "Customer Testimonials";
  const title = content?.title || "Experiences That";
  const titleHighlight = content?.titleHighlight || "";
  const description =
    content?.description ||
    "Every journey has a story. Read what our customers have to say about their experience with Urban Cruise.";
  const reviewItems: Testimonial[] = (
    content?.items && content.items.length > 0 ? content.items : testimonials
  ).map((item, index) => ({
    ...item,
    id:
      typeof item.id === "string" && item.id.trim().length > 0
        ? item.id
        : typeof item.id === "number" && Number.isFinite(item.id)
          ? item.id
          : `cms-review-${index}`,
    category: typeof item.category === "string" ? item.category : "",
    rating:
      typeof item.rating === "number" && Number.isFinite(item.rating)
        ? item.rating
        : 0,
  }));
  const categoryOptions = useMemo(
    () => [
      { id: "all", label: "All Reviews" },
      ...Array.from(
        new Set(
          reviewItems
            .map((item) => item.category.trim())
            .filter((category) => category.length > 0)
        )
      ).map((category) => ({
        id: category,
        label: category
          .replace(/[-_]/g, " ")
          .replace(/\b\w/g, (letter) => letter.toUpperCase()),
      })),
    ],
    [reviewItems]
  );
  const ratingValue =
    typeof content?.ratingValue === "number" &&
    Number.isFinite(content.ratingValue)
      ? content.ratingValue
      : 4.9;
  const ratingLabel = content?.ratingLabel || "Customer satisfaction";

  const filteredTestimonials = useMemo(() => {
    return activeFilter === "all"
      ? reviewItems
      : reviewItems.filter((item) => item.category === activeFilter);
  }, [activeFilter, reviewItems]);

  const totalPages = Math.ceil(
    filteredTestimonials.length / TESTIMONIALS_PER_PAGE
  );

  const currentTestimonials = filteredTestimonials.slice(
    (currentPage - 1) * TESTIMONIALS_PER_PAGE,
    currentPage * TESTIMONIALS_PER_PAGE
  );

  const handleFilterChange = (id: string) => {
    setActiveFilter(id);
    setCurrentPage(1);
  };

  return (
    <section className="relative overflow-hidden bg-white py-10 sm:py-12 md:py-14 lg:py-16 xl:py-20">
      <div className="pointer-events-none absolute left-[7%] top-[60px] select-none font-serif text-[170px] font-black leading-none text-[#087F35]/[0.055]">
        &ldquo;
      </div>
      <div className="pointer-events-none absolute right-[7%] top-[55px] rotate-180 select-none font-serif text-[170px] font-black leading-none text-[#F7941E]/[0.055]">
        &ldquo;
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-3 min-[375px]:px-4 min-[430px]:px-5 sm:px-6 md:px-8 lg:px-9 xl:px-10 2xl:px-12">
        {/* SECTION HEADING */}
        <div className="mb-9 grid w-full items-center gap-7 sm:mb-12 md:mb-14 lg:mb-16 lg:grid-cols-[1fr_auto] lg:gap-6 xl:mb-[72px]">
          <div className="w-full max-w-[720px] text-left">
            <div className="mb-3 flex w-full items-center justify-start gap-2 sm:mb-4 sm:gap-3">
              <span className="block h-px w-5 shrink-0 bg-gray-400/60 sm:w-7 md:w-9" />
              <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.15em] text-[#03C35E] sm:text-[10px] md:text-[11px]">
                {eyebrow}
              </span>
              <span className="block h-px w-5 shrink-0 bg-gray-400/60 sm:w-7 md:w-9" />
            </div>

            <h2 className="text-[21px] font-extrabold leading-[1] tracking-[-0.04em] text-[#142236] sm:text-[27px] md:text-[29px]">
              {title}{" "}
              <span className="text-[#188A31]">
                <br /> {titleHighlight}
              </span>
            </h2>

            <CmsRichText
              html={description}
              className="mt-4 max-w-[620px] text-[10px] leading-[1.7] text-[#303944] min-[375px]:text-[10.5px] min-[430px]:text-[11px] sm:mt-5 sm:text-[11px] md:text-xs lg:text-sm"
            />
          </div>

          {/* REVIEW SUMMARY */}
          <div className="flex w-fit items-center gap-4 rounded-[18px] border border-[#e7e7e7] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:gap-5 sm:p-5 lg:min-w-[270px]">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F3DF] sm:h-14 sm:w-14">
              <FaStar className="text-2xl text-[#087F35]" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#142236] sm:text-3xl">
                {ratingValue.toFixed(1)}
                <span className="text-lg text-gray-400">/5</span>
              </div>
              <p className="mt-1 text-[10px] font-medium text-gray-500 sm:text-xs">
                {ratingLabel}
              </p>
            </div>
          </div>
        </div>

        {/* FILTERS */}
        <CategoryFilter
          activeFilter={activeFilter}
          onChange={handleFilterChange}
          totalReviews={filteredTestimonials.length}
          categories={categoryOptions}
        />

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-16 pt-10 md:grid-cols-2 lg:grid-cols-3">
          {currentTestimonials.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>

        {/* EMPTY STATE */}
        {currentTestimonials.length === 0 && (
          <div className="rounded-3xl bg-white px-5 py-16 text-center">
            <p className="text-lg font-bold text-[#142236]">No reviews found.</p>
            <p className="mt-2 text-sm text-gray-500">
              Try selecting another category.
            </p>
          </div>
        )}

        {/* PAGINATION */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </section>
  );
}
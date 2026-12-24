"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  FaChevronLeft,
  FaChevronRight,
  FaSearch,
} from "react-icons/fa";
import DeferredSection from "@/app/components/shared/DeferredSection";
import SectionSkeleton from "@/app/components/shared/SectionSkeleton";
import CmsRichText from "@/app/components/shared/CmsRichText";
import type { VehicleRentalServiceContent } from "@/app/components/VehicleRentalServiceInIndiaSelector";
import type { TrustedPartnerContent } from "../../ourtrustedpartner/OurTrustedPartner";
import type { HeroProps } from "./Hero";
import Hero from "./Hero";

const DelhiVehicleRentalServiceInIndia = dynamic(
  () => import("../../home/vehiclerentalserviceinindia/DelhiVehicleRentalServiceInIndia"),
  { loading: SectionSkeleton }
);
const OurTrustedPartner = dynamic(
  () => import("../../ourtrustedpartner/OurTrustedPartner"),
  { loading: SectionSkeleton }
);

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface FaqCategory {
  id: string;
  label: string;
}

export interface FaqsPageCmsContent {
  hero?: NonNullable<HeroProps["content"]>;
  faqs?: {
    categories: FaqCategory[];
    items: FaqItem[];
  };
  partners?: TrustedPartnerContent;
  network?: VehicleRentalServiceContent;
}

export interface FaqsPageContent {
  locationName: string;
  description: string;
  faqs: FaqItem[];
  categories: FaqCategory[];
  hero?: FaqsPageCmsContent["hero"];
  partners?: TrustedPartnerContent;
  network?: VehicleRentalServiceContent;
}

export default function FaqsPageLayout({
  locationName,
  description,
  faqs,
  categories,
  hero,
  partners,
  network,
}: FaqsPageContent) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedId, setSelectedId] = useState<string>(faqs[0]?.id ?? "");

  const filteredFaqs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return faqs.filter((faq) => {
      const matchesSearch =
        !query ||
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query);
      const matchesCategory =
        activeCategory === "all" || faq.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [faqs, searchTerm, activeCategory]);

  const foundSelectedIndex = filteredFaqs.findIndex(
    (faq) => faq.id === selectedId
  );
  const selectedIndex = Math.max(0, foundSelectedIndex);
  const selected = filteredFaqs[selectedIndex];

  const go = (delta: number) => {
    const next = filteredFaqs[selectedIndex + delta];
    if (next) setSelectedId(next.id);
  };

  const categoryLabel = (id: string) =>
    categories.find((category) => category.id === id)?.label ?? id;
  const heroContent = {
    eyebrow: `FAQs - ${locationName}`,
    title: "Frequently Asked",
    titleHighlight: "",
    description,
    backgroundImageAlt: `Frequently asked questions about Urban Cruise in ${locationName}`,
    vehiclesImageAlt: `Urban Cruise vehicles available for rent in ${locationName}`,
    ...hero,
  };

  return (
    <div className="min-h-screen bg-white">
      <Hero content={heroContent} />

      <section className="bg-white py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-4 border-b border-gray-200 md:flex-row md:items-end md:justify-between">
              <div
                role="tablist"
                aria-label="FAQ categories"
                className="flex flex-wrap gap-x-6 gap-y-2"
              >
                {categories.map((category) => {
                  const active = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setActiveCategory(category.id)}
                      className={`-mb-px shrink-0 border-b-2 pb-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03C35E] md:text-base ${
                        active
                          ? "border-[#03C35E] text-[#142236]"
                          : "border-transparent text-gray-500 hover:text-[#142236]"
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative mb-3 md:mb-2 md:w-72">
                <FaSearch
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-gray-400"
                />
                <input
                  type="search"
                  aria-label="Search questions"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm text-[#142236] placeholder:text-gray-400 focus:border-[#03C35E] focus:outline-none focus:ring-4 focus:ring-[#03C35E]/15"
                />
              </div>
            </div>

            {filteredFaqs.length === 0 || !selected ? (
              <div className="py-20 text-center">
                <p className="text-lg font-semibold text-[#142236]">
                  No questions match your search
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("all");
                  }}
                  className="mt-3 font-semibold text-[#03C35E] underline underline-offset-2"
                >
                  Show all questions
                </button>
              </div>
            ) : (
              <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
                <ul className="faq-question-list max-h-[34rem] space-y-1 overflow-y-auto overscroll-contain pr-2 lg:max-h-[540px]">
                  {filteredFaqs.map((faq) => {
                    const active = faq.id === selected.id;
                    return (
                      <li key={faq.id}>
                        <button
                          type="button"
                          aria-current={active ? "true" : undefined}
                          aria-controls="faq-answer-panel"
                          onClick={() => setSelectedId(faq.id)}
                          className={`flex w-full items-center justify-between gap-4 rounded-xl border-l-4 px-4 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#03C35E] lg:h-16 ${
                            active
                              ? "border-[#03C35E] bg-[#03C35E]/5 text-[#142236]"
                              : "border-transparent text-gray-600 hover:bg-gray-50 hover:text-[#142236]"
                          }`}
                        >
                          <span
                            className={`text-base leading-snug lg:line-clamp-2 ${
                              active ? "font-semibold" : "font-medium"
                            }`}
                          >
                            {faq.question}
                          </span>
                          <FaChevronRight
                            aria-hidden="true"
                            className={`shrink-0 text-xs ${
                              active ? "text-[#03C35E]" : "text-gray-300"
                            }`}
                          />
                        </button>

                        {active && (
                          <CmsRichText
                            html={faq.answer}
                            className="mx-4 mb-3 mt-1 rounded-xl bg-[#142236] p-5 leading-relaxed text-white/90 lg:hidden"
                          />
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="hidden lg:block">
                  <div
                    id="faq-answer-panel"
                    role="region"
                    aria-live="polite"
                    className="sticky top-28 rounded-3xl bg-[#142236] p-10 text-white"
                  >
                    <div
                      key={selected.id}
                      className="animate-[faqfade_250ms_ease-out] motion-reduce:animate-none"
                    >
                      <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                        {categoryLabel(selected.category)}
                      </span>
                      <h3 className="mt-5 text-3xl font-bold leading-tight">
                        {selected.question}
                      </h3>
                      <CmsRichText
                        html={selected.answer}
                        className="mt-5 max-w-xl text-lg leading-relaxed text-white/75"
                      />
                    </div>

                    <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
                      <span className="text-sm text-white/50">
                        {selectedIndex + 1} of {filteredFaqs.length}
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => go(-1)}
                          disabled={selectedIndex === 0}
                          aria-label="Previous question"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                        >
                          <FaChevronLeft />
                        </button>
                        <button
                          type="button"
                          onClick={() => go(1)}
                          disabled={selectedIndex === filteredFaqs.length - 1}
                          aria-label="Next question"
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#03C35E] text-sm transition-colors hover:bg-[#02a84f] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                        >
                          <FaChevronRight />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <DeferredSection>
        <OurTrustedPartner
          content={{
            eyebrow: "Our trusted partner",
            title: "Partnering with",
            titleHighlight: "",
            ...partners,
          }}
        />
      </DeferredSection>
      <DeferredSection>
        <DelhiVehicleRentalServiceInIndia
          content={{
            eyebrow: "Our Network",
            title: "INDIA",
            titleHighlight: "",
            subtitle: "",
            description:
              "We take pride in delivering comfortable rides, on-time service and memorable journeys for every customer.",
            ...network,
          }}
        />
      </DeferredSection>

      <style jsx global>{`
        .faq-question-list {
          scrollbar-color: #9ca3af transparent;
          scrollbar-width: thin;
        }

        .faq-question-list::-webkit-scrollbar {
          width: 5px;
        }

        .faq-question-list::-webkit-scrollbar-track {
          background: transparent;
        }

        .faq-question-list::-webkit-scrollbar-thumb {
          border-radius: 9999px;
          background: #9ca3af;
        }

        @keyframes faqfade {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

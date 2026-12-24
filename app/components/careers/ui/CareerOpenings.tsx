"use client";

import { useCallback, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

import { formatLocationName } from "@/app/lib/location";
import type { CareerOpening } from "./careerRoles";
import JobApplicationModal from "./JobApplicationModal";
import CmsRichText from "@/app/components/shared/CmsRichText";

interface CareerOpeningsProps {
  openings: readonly CareerOpening[];
  location: string;
  showLocation?: boolean;
  sectionContent?: {
    eyebrow?: string;
    title?: string;
    applyLabel?: string;
  };
}

export default function CareerOpenings({
  openings,
  location,
  showLocation = false,
  sectionContent,
}: CareerOpeningsProps) {
  const [selectedOpening, setSelectedOpening] =
    useState<CareerOpening | null>(null);
  const closeModal = useCallback(() => setSelectedOpening(null), []);
  const cityName = formatLocationName(location);

  return (
    <>
      <section
        aria-labelledby="current-job-openings-title"
        className="bg-white px-4 py-12 sm:px-6 md:py-16"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#03C35E]">
              {sectionContent?.eyebrow?.trim() || "Hiring Now"}
            </p>
            <h2
              id="current-job-openings-title"
              className="mt-3 text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              {sectionContent?.title?.trim() || "Current Job Openings"}
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {openings.map((opening) => (
              <article
                key={opening.title}
                className="flex h-full flex-col rounded-2xl border border-gray-200 border-l-4 border-l-[#03C35E] bg-white p-5 shadow-sm"
              >
                <h3
                  className={`text-lg font-bold text-[#142236] ${
                    showLocation
                      ? "border-b border-dashed border-slate-200 pb-3"
                      : ""
                  }`}
                >
                  {opening.title}
                </h3>

                {showLocation && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-[#142236]">
                    <span className="font-medium uppercase">Location:</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EAFBF1] px-2 py-1 font-semibold text-[#029A4A]">
                      <FaMapMarkerAlt aria-hidden />
                      {cityName}
                    </span>
                  </div>
                )}

                <div className="mt-4 flex items-center gap-2 text-xs text-[#142236]">
                  <span className="font-medium uppercase">
                    No. of positions:
                  </span>
                  <span className="rounded-md bg-[#EAFBF1] px-2.5 py-1 font-bold">
                    {opening.positions}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-medium uppercase text-[#142236]">
                    Skills
                  </p>
                  <p className="mt-1.5 text-sm font-semibold leading-6 text-slate-600">
                    {opening.skills.join(", ")}
                  </p>
                </div>

                <div className="mt-4 flex-1">
                  <p className="text-xs font-medium uppercase text-[#142236]">
                    Description
                  </p>
                  <CmsRichText
                    html={opening.description}
                    className="mt-1.5 text-sm leading-6 text-slate-600"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedOpening(opening)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#03C35E] px-4 py-3 text-sm font-semibold text-[#142236] transition-colors hover:bg-[#029A4A]"
                >
                  {sectionContent?.applyLabel?.trim() || "Apply Now"}{" "}
                  <span aria-hidden>→</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedOpening && (
        <JobApplicationModal
          opening={selectedOpening}
          location={location}
          onClose={closeModal}
        />
      )}
    </>
  );
}

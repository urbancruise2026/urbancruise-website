"use client";

import { useState } from "react";
import {
  FaBus,
  FaPaperPlane,
  FaPhoneAlt,
  FaUserTie,
  FaFileSignature,
  FaRocket,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import type {
  HiringProcessContent,
  HiringProcessIcon,
} from "../types";
import CmsRichText from "@/app/components/shared/CmsRichText";

interface HiringProcessProps {
  content?: HiringProcessContent;
}

const STEP_ICONS: Record<HiringProcessIcon, IconType> = {
  apply: FaPaperPlane,
  screening: FaPhoneAlt,
  interview: FaUserTie,
  offer: FaFileSignature,
  onboarding: FaRocket,
};

export default function HiringProcess({ content }: HiringProcessProps) {
  const [active, setActive] = useState(0);
  const steps = (content?.steps ?? []).flatMap((step) => {
    const title = step.title?.trim();
    const text = step.text?.trim();
    if (!title || !text) return [];

    return [{
      icon: step.icon ? STEP_ICONS[step.icon] : FaRocket,
      title,
      text,
    }];
  });
  if (steps.length === 0) return null;

  const current = steps[Math.min(active, steps.length - 1)];
  const CurrentIcon = current.icon;
  const isLast = active === steps.length - 1;
  const progress =
    steps.length < 2 ? 100 : (active / (steps.length - 1)) * 100;
  const eyebrow = content?.eyebrow || "";
  const title = content?.title || "";
  const titleHighlight = content?.titleHighlight || "";
  const description = content?.description || "";
  const stepLabel = content?.stepLabel?.trim() || "Step";
  const stepOfLabel = content?.stepOfLabel?.trim() || "of";
  const previousLabel = content?.previousLabel?.trim() || "Previous";
  const nextStepLabel = content?.nextStepLabel?.trim() || "Next step";
  const startOverLabel = content?.startOverLabel?.trim() || "Start over";

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#03C35E]/40 bg-white px-4 py-1.5 text-sm font-semibold text-[#03C35E]">
            <FaBus />
            {eyebrow}
          </span>
          <h2 className="mt-4 text-4xl font-extrabold text-[#142236] md:text-5xl">
            {title} <span className="text-[#03C35E]">{titleHighlight}</span>
          </h2>
          <CmsRichText html={description} className="mt-4 text-gray-600" />
        </div>

        {/* Stepper */}
        <div className="relative mt-14">
          {/* track */}
          <div
            aria-hidden
            className="absolute left-6 right-6 top-6 h-1 -translate-y-1/2 rounded-full bg-gray-200"
          >
            <div
              className="h-full rounded-full bg-[#03C35E] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <ol role="tablist" aria-label="Hiring steps" className="relative flex justify-between">
            {steps.map(({ title }, i) => {
              const done = i < active;
              const isActive = i === active;
              return (
                <li key={`${title}-${i}`} className="flex w-12 flex-col items-center sm:w-24">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${stepLabel} ${i + 1}: ${title}`}
                    onClick={() => setActive(i)}
                    className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold ring-8 ring-white transition-all duration-300 ${
                      isActive
                        ? "scale-110 bg-[#03C35E] text-white shadow-lg shadow-[#03C35E]/40"
                        : done
                        ? "bg-[#03C35E] text-white"
                        : "border-2 border-gray-300 bg-white text-gray-400 hover:border-[#03C35E] hover:text-[#03C35E]"
                    }`}
                  >
                    {done ? "✓" : i + 1}
                  </button>

                  {/* labels: hidden on very small screens */}
                  <span
                    className={`mt-3 hidden text-center text-sm font-semibold transition-colors sm:block ${
                      isActive ? "text-[#142236]" : "text-gray-400"
                    }`}
                  >
                    {title}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Detail panel */}
        <div
          role="tabpanel"
          className="relative mt-10 overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10"
        >
          {/* decorative */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#03C35E]/10 blur-3xl"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-8 right-6 select-none text-[9rem] font-black leading-none text-gray-100 sm:text-[11rem]"
          >
            {String(active + 1).padStart(2, "0")}
          </span>

          {/* key re-mounts the block so the fade animation replays */}
          <div
            key={active}
            className="relative z-10 flex animate-[fadeUp_0.4s_ease-out] flex-col gap-6 sm:flex-row sm:items-start sm:gap-8"
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#03C35E] text-white shadow-lg shadow-[#03C35E]/30">
              <CurrentIcon size={28} aria-hidden />
            </span>

            <div className="max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#03C35E]">
                {stepLabel} {String(active + 1).padStart(2, "0")} {stepOfLabel} {String(steps.length).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-3xl font-bold text-[#142236] sm:text-4xl">
                {current.title}
              </h3>
              <CmsRichText
                html={current.text}
                className="mt-3 leading-relaxed text-gray-600"
              />
            </div>
          </div>

          {/* controls */}
          <div className="relative z-10 mt-10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setActive((a) => Math.max(0, a - 1))}
              disabled={active === 0}
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold text-[#142236] transition hover:border-[#03C35E] hover:text-[#03C35E] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-300 disabled:hover:text-[#142236]"
            >
              <span aria-hidden>←</span> {previousLabel}
            </button>

            <button
              type="button"
              onClick={() => setActive(isLast ? 0 : active + 1)}
              className="group inline-flex items-center gap-3 rounded-full bg-[#03C35E] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white transition hover:bg-[#142236]"
            >
              {isLast ? startOverLabel : nextStepLabel}
              <span
                aria-hidden
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#03C35E] transition-all group-hover:rotate-45"
              >
                {isLast ? "↺" : "→"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
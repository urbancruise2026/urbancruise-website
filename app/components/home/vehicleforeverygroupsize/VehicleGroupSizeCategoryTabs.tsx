"use client";

import { useId, useState, type ReactNode } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import type { VehicleGroupSizeCategory } from "./VehicleGroupSizeCategorySlider";

export default function VehicleGroupSizeCategoryTabs({
  categories,
  renderCategory,
}: {
  categories: VehicleGroupSizeCategory[];
  renderCategory: (category: VehicleGroupSizeCategory) => ReactNode;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const id = useId();
  const selectedIndex = Math.min(activeIndex, categories.length - 1);
  const selectedCategory = categories[selectedIndex];

  if (!selectedCategory) return null;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Vehicle categories"
        className="mb-6 flex max-w-full items-center gap-3 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4"
      >
        {categories.map((category, index) => {
          const isActive = index === selectedIndex;

          return (
            <button
              key={category.label}
              id={`${id}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${id}-panel`}
              onClick={() => setActiveIndex(index)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition-all duration-300 sm:px-5 sm:py-3 ${
                isActive
                  ? "border-[#F7941E] bg-[#F7941E] text-white shadow-[0_8px_25px_rgba(247,148,30,0.28)]"
                  : "border-[#E8E8E8] bg-white text-[#344054] shadow-[0_4px_15px_rgba(0,0,0,0.06)] hover:border-[#03C35E] hover:text-[#03C35E]"
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-[#03C35E]/10 text-[#03C35E]"
                }`}
              >
                <FaMapMarkerAlt aria-hidden="true" />
              </span>
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${selectedIndex}`}
      >
        {renderCategory(selectedCategory)}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import type { VehicleGroupSizeItem } from "@/app/components/VehicleForEveryGroupSizeSelector";

export interface VehicleGroupSizeCategory {
  label: string;
  vehicles: VehicleGroupSizeItem[];
}

function normalizeCategoryValue(value?: string): string {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function groupVehiclesByCategory(
  vehicles: VehicleGroupSizeItem[]
): VehicleGroupSizeCategory[] {
  const categories = new Map<
    string,
    { label: string; vehicles: VehicleGroupSizeItem[] }
  >();

  vehicles.forEach((vehicle) => {
    const label = vehicle.type?.trim() || "Other Vehicles";

    const key = normalizeCategoryValue(label);
    if (!key) return;

    const category = categories.get(key);
    if (category) {
      category.vehicles.push(vehicle);
    } else {
      categories.set(key, { label, vehicles: [vehicle] });
    }
  });

  return [...categories.entries()]
    .map(([, category]) => category)
    .filter((category) => category.vehicles.length > 0);
}

export default function VehicleGroupSizeCategorySlider({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const updateScrollState = () => {
      const hasHorizontalOverflow =
        slider.scrollWidth > slider.clientWidth + 1;
      setCanScrollPrevious(hasHorizontalOverflow && slider.scrollLeft > 1);
      setCanScrollNext(
        hasHorizontalOverflow &&
          slider.scrollLeft < slider.scrollWidth - slider.clientWidth - 1
      );
    };

    updateScrollState();
    slider.addEventListener("scroll", updateScrollState, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateScrollState)
        : null;
    resizeObserver?.observe(slider);

    window.addEventListener("resize", updateScrollState);
    return () => {
      slider.removeEventListener("scroll", updateScrollState);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
  }, [children]);

  const scroll = (direction: -1 | 1) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const firstCard = slider.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard?.getBoundingClientRect().width ?? 320;
    const styles = window.getComputedStyle(slider);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;

    slider.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section aria-labelledby={`vehicle-category-${label.replace(/\s+/g, "-").toLowerCase()}`}>
      <div className="mb-5 flex items-end justify-between gap-4 sm:mb-6">
        <h3
          id={`vehicle-category-${label.replace(/\s+/g, "-").toLowerCase()}`}
          className="text-xl font-extrabold text-[#142236] sm:text-2xl"
        >
          {label}
        </h3>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            disabled={!canScrollPrevious}
            aria-label={`Previous ${label} vehicles`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8E3DD] bg-white text-[#142236] shadow-sm transition enabled:hover:border-[#03C35E] enabled:hover:text-[#03C35E] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <IoIosArrowBack aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            disabled={!canScrollNext}
            aria-label={`Next ${label} vehicles`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#03C35E] text-white shadow-[0_8px_20px_rgba(3,195,94,0.25)] transition enabled:hover:bg-[#029C4C] disabled:cursor-not-allowed disabled:bg-[#A8D9BC] disabled:shadow-none"
          >
            <IoIosArrowForward aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6 xl:gap-9"
      >
        {children}
      </div>
    </section>
  );
}

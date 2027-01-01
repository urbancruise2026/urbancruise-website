"use client";

import { useEffect, useState } from "react";
import { FaChevronUp } from "react-icons/fa6";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollState = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setIsVisible(window.scrollY > 300);
      setScrollProgress(
        scrollableHeight > 0
          ? Math.min(window.scrollY / scrollableHeight, 1)
          : 0,
      );
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      aria-hidden={!isVisible}
      disabled={!isVisible}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
      tabIndex={isVisible ? 0 : -1}
      className={`fixed bottom-[calc(68px+env(safe-area-inset-bottom,0px))] right-4 z-[60] flex h-12 w-12 items-center justify-center rounded-full border-2 border-gray-200 bg-white text-[#087F35] shadow-[0_4px_16px_rgba(0,0,0,0.16)] transition-all duration-300 ease-out motion-reduce:transition-none hover:border-[#03C35E] hover:text-[#03C35E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03C35E] lg:bottom-5 lg:right-6 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 48 48"
      >
        <circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="2"
        />
        <circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="#03C35E"
          strokeDasharray={2 * Math.PI * 21}
          strokeDashoffset={2 * Math.PI * 21 * (1 - scrollProgress)}
          strokeLinecap="round"
          strokeWidth="2"
          className="transition-[stroke-dashoffset] duration-150 ease-out motion-reduce:transition-none"
        />
      </svg>
      <FaChevronUp aria-hidden="true" className="relative text-xl" />
    </button>
  );
}

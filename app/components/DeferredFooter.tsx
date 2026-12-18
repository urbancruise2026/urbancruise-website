"use client";

import dynamic from "next/dynamic";
import DeferredSection from "./shared/DeferredSection";

const Footer = dynamic(() => import("./Footer"), {
  loading: () => (
    <footer
      aria-hidden="true"
      className="min-h-48 w-full bg-[#fefefe]"
    />
  ),
});

export default function DeferredFooter() {
  return (
    <DeferredSection
      rootMargin="1000px 0px"
      fallback={
        <div aria-hidden="true" className="min-h-48 w-full bg-[#fefefe]" />
      }
    >
      <Footer />
    </DeferredSection>
  );
}

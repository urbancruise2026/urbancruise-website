// app/components/GlobalFaqsSelector.tsx
"use client";

import React from "react";
import { useLocation } from "@/app/context/LocationContext";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import SectionSkeleton from "@/app/components/shared/SectionSkeleton";

const DelhiFaqs = dynamic(() => import("./home/faq's/DelhiFaq’s"), { loading: SectionSkeleton });
const GurugramFaqs = dynamic(() => import("./home/faq's/GurugramFaq’s"), { loading: SectionSkeleton });
const MumbaiFaqs = dynamic(() => import("./home/faq's/MumbaiFaq's"), { loading: SectionSkeleton });
const PuneFaqs = dynamic(() => import("./home/faq's/PuneFaq’s"), { loading: SectionSkeleton });
const DefaultFaqs = dynamic(() => import("./home/faq's/DefaultFaq's"), { loading: SectionSkeleton });

export interface FaqItem {
  number?: string;
  question: string;
  answer: string;
}

export interface FaqsContent {
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  titleAccent?: string;
  description?: string;
  items?: FaqItem[];
  image?: string;
  imagePublicId?: string;
  imageAlt?: string;
}

interface Props {
  content?: FaqsContent;
}

export default function GlobalFaqsSelector({ content }: Props) {
  const { selectedLocation } = useLocation();
  const pathname = usePathname();

  const pathSegments = pathname?.split("/").filter(Boolean) ?? [];
  const isGlobalRoute = pathSegments.length === 0;

  const map = {
    delhi: DelhiFaqs,
    gurugram: GurugramFaqs,
    mumbai: MumbaiFaqs,
    pune: PuneFaqs,
  };
  const selectedFaqs = Object.entries(map).find(
    ([location]) => location === selectedLocation
  )?.[1];

  const Component = isGlobalRoute
    ? DefaultFaqs
    : selectedFaqs || DefaultFaqs;

  return <Component content={content} />;
}
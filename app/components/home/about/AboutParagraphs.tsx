"use client";

import { useState } from "react";
import CmsRichText from "@/app/components/shared/CmsRichText";

interface AboutParagraphsProps {
  paragraphs: string[];
  wordLimit?: number;
}

export default function AboutParagraphs({
  paragraphs,
  wordLimit = 50,
}: AboutParagraphsProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const totalWords = paragraphs.reduce(
    (total, paragraph) =>
      total +
      paragraph
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;|&#160;/gi, " ")
        .trim()
        .split(/\s+/)
        .filter(Boolean).length,
    0,
  );

  return (
    <>
      <div className={!isExpanded && totalWords > wordLimit ? "line-clamp-12" : ""}>
        {paragraphs.map((paragraph, index) => (
          <CmsRichText key={index} html={paragraph} />
        ))}
      </div>
      {totalWords > wordLimit && (
        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((expanded) => !expanded)}
          className="font-semibold text-[#03C35E] underline underline-offset-2"
        >
          {isExpanded ? "Read Less" : "Read More"}
        </button>
      )}
    </>
  );
}

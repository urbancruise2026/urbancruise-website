// urban-cruise/app/components/home/faqs/DefaultFaq's.tsx
"use client";

import DelhiFaqs from "./DelhiFaq’s";
import type { FaqsContent } from "@/app/components/GlobalFaqsSelector";

export default function DefaultFaqs({ content }: { content?: FaqsContent }) {
  return <DelhiFaqs content={content} />;
}